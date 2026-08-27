const express = require("express");
const multer = require("multer");
const { PDFParse } = require("pdf-parse");

const router = express.Router();

// ===============================
// FILE UPLOAD CONFIGURATION
// ===============================
const upload = multer({
  storage: multer.memoryStorage(),

  limits: {
    fileSize: 5 * 1024 * 1024, // 5 MB
  },

  fileFilter: (req, file, cb) => {
    if (file.mimetype === "application/pdf") {
      cb(null, true);
    } else {
      cb(new Error("Only PDF files are allowed."));
    }
  },
});

// ===============================
// RESUME UPLOAD + PDF TEXT EXTRACTION
// ===============================
router.post(
  "/upload",
  upload.single("resume"),
  async (req, res) => {
    let parser = null;

    try {
      if (!req.file) {
        return res.status(400).json({
          success: false,
          message: "Please upload a PDF resume.",
        });
      }

      if (req.file.mimetype !== "application/pdf") {
        return res.status(400).json({
          success: false,
          message: "Only PDF files are allowed.",
        });
      }

      // Parse PDF
      parser = new PDFParse({
        data: req.file.buffer,
      });

      const data = await parser.getText();

      // Clean extracted text
      const extractedText = String(data.text || "").trim();

      if (!extractedText) {
        return res.status(400).json({
          success: false,
          message:
            "Could not extract text from this PDF. Please upload a text-based PDF resume.",
        });
      }

      res.json({
        success: true,
        message: "Resume uploaded successfully!",
        fileName: req.file.originalname,
        text: extractedText,
      });
    } catch (error) {
      console.error(
        "Resume processing error:",
        error
      );

      res.status(500).json({
        success: false,
        message: "Could not process the resume.",
      });
    } finally {
      // Always destroy parser
      if (parser) {
        try {
          await parser.destroy();
        } catch (destroyError) {
          console.error(
            "PDF parser cleanup error:",
            destroyError
          );
        }
      }
    }
  }
);

// ===============================
// AI RESUME GENERATION
// ===============================
router.post("/generate", async (req, res) => {
  try {
    const { role } = req.body;

    if (!role || !String(role).trim()) {
      return res.status(400).json({
        success: false,
        message: "Target role is required.",
      });
    }

    const targetRole = String(role).trim();

    const resume = {
      summary: `Motivated Computer Science Engineering student aspiring to become an ${targetRole}, with a strong foundation in software development, problem solving and modern technologies. Experienced in building practical projects and interested in developing scalable, user-focused solutions.`,

      skills:
        "Python, JavaScript, TypeScript, React, Node.js, Express.js, SQL, MongoDB, REST APIs, Git, GitHub",

      education:
        "B.E. Computer Science & Engineering\nUniversity Name — 2023–2027",

      experience:
        "Full Stack Development Intern — Technology Company — 2026\n• Developed responsive web application features using React and Node.js.\n• Built and integrated REST APIs.\n• Used Git and GitHub for version control and collaboration.",

      projects:
        "AI Career Intelligence Platform — React, Node.js, Express.js, Python\n• Built an AI-powered platform for resume analysis, ATS scoring and career recommendations.\n• Implemented skill-gap analysis and job-description matching.\n\nAI-Based Face Recognition Attendance System — Python, OpenCV\n• Developed an automated attendance system using face recognition.\n• Implemented image processing and attendance tracking.",

      certifications:
        "Full Stack Development Certification\nAI / Machine Learning Certification\nTechnical Project Participation",
    };

    res.json({
      success: true,
      resume,
    });
  } catch (error) {
    console.error(
      "Resume generation error:",
      error
    );

    res.status(500).json({
      success: false,
      message: "Could not generate resume.",
    });
  }
});

// ===============================
// MULTER ERROR HANDLER
// ===============================
router.use((error, req, res, next) => {
  if (error instanceof multer.MulterError) {
    if (error.code === "LIMIT_FILE_SIZE") {
      return res.status(400).json({
        success: false,
        message: "Resume file must be smaller than 5 MB.",
      });
    }

    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }

  if (error) {
    return res.status(400).json({
      success: false,
      message: error.message || "File upload failed.",
    });
  }

  next();
});

module.exports = router;