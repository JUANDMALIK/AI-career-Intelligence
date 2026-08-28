import { useEffect, useState } from "react";
import type { CSSProperties } from "react";
import "./App.css";

type ATSResult = {
  score: number;
  keywordScore: number;
  contactScore: number;
  skillsScore: number;
  contentScore: number;
  formattingScore: number;
  matchedKeywords: string[];
  missingKeywords: string[];
  suggestions: string[];
  targetRole: string;
};

type AnalysisResult = {
  success?: boolean;
  score?: number;
  skills?: string[];
  recommendedRoles?: string[];
  message?: string;
};

type ApplicationStatus =
  | "Saved"
  | "Applied"
  | "Interview"
  | "Offer"
  | "Rejected";

type JobApplication = {
  id: string;
  role: string;
  company: string;
  platform: string;
  match: number;
  status: ApplicationStatus;
  date: string;
};

function App() {
  const [activeTab, setActiveTab] =
    useState("Dashboard");

  const [sidebarOpen, setSidebarOpen] =
    useState(false);

  const [backendStatus, setBackendStatus] =
    useState("");

  const [resumeFile, setResumeFile] =
    useState<File | null>(null);

  const [uploadMessage, setUploadMessage] =
    useState("");

  const [resumeText, setResumeText] =
    useState("");

  const [uploading, setUploading] =
    useState(false);

  const [analysisResult, setAnalysisResult] =
    useState<AnalysisResult | null>(null);

  const [atsResult, setATSResult] =
    useState<ATSResult | null>(null);

  /* =====================================================
     RESUME BUILDER
  ===================================================== */

  const [builder, setBuilder] = useState({
    name: '',
    role: 'AI Full Stack Engineer',
    email: '',
    phone: '',
    location: '',
    linkedin: '',
    github: '',
    summary: '',
    skills: '',
    education: '',
    experience: '',
    projects: '',
    certifications: '',
  });

  const updateBuilder = (field: keyof typeof builder, value: string) => {
    setBuilder((prev) => ({ ...prev, [field]: value }));
  };
  const loadSampleResume = () => {
  setBuilder({
    name: "Alex Johnson",
    role: "AI Full Stack Engineer",
    email: "alex.johnson@example.com",
    phone: "+91 9876543210",
    location: "Bengaluru, India",
    linkedin: "linkedin.com/in/alexjohnson",
    github: "github.com/alexjohnson",

    summary:
      "Computer Science Engineering student and aspiring AI Full Stack Engineer with hands-on experience building web applications and AI-powered projects. Skilled in Python, JavaScript, React, Node.js and REST APIs, with a strong interest in machine learning and generative AI.",

    skills:
      "Python, JavaScript, TypeScript, React, Node.js, Express.js, SQL, MongoDB, REST APIs, Git, GitHub, Machine Learning, Artificial Intelligence, NumPy, Pandas, Scikit-learn",

    education:
      "B.E. Computer Science & Engineering\nUniversity Name — 2023–2027",

    experience:
      "Full Stack Development Intern — ABC Technologies — 2026\n• Developed responsive web application features using React and Node.js.\n• Built REST API integrations and worked with SQL databases.\n• Collaborated with the development team using Git and GitHub.",

    projects:
      "AI Career Intelligence Platform — React, Node.js, Express.js, Python\n• Built an AI-powered platform for resume analysis, ATS scoring and career recommendations.\n• Implemented resume skill-gap analysis and job-description matching.\n\nAI-Based Face Recognition Attendance System — Python, OpenCV\n• Developed an automated attendance system using face recognition.\n• Implemented image processing and attendance tracking features.",

    certifications:
      "Full Stack Development Certification\nAI / Machine Learning Certification\nHackathon / Technical Project Participation",
  });
};

 const generateAIResume = () => {
  const targetRole =
    builder.role.trim() || "AI Full Stack Engineer";

  const role = targetRole.toLowerCase();

  let skills =
    "Python, JavaScript, TypeScript, React, Node.js, Express.js, SQL, MongoDB, REST APIs, Git, GitHub";

  let summary =
    `Motivated Computer Science Engineering student and aspiring ${targetRole} with hands-on experience developing modern software applications and AI-powered solutions. Skilled in programming, full-stack development, APIs and problem solving, with a strong interest in building scalable and practical technology solutions.`;

  let projects =
    `AI Career Intelligence Platform — React, Node.js, Express.js, Python
• Built an AI-powered platform for resume analysis, ATS scoring and career recommendations.
• Implemented skill-gap analysis, career roadmap generation and job-description matching.

Full Stack Web Application — React, Node.js, Express.js, SQL
• Developed a responsive full-stack web application with REST APIs.
• Implemented database integration, authentication and dynamic user features.`;

  if (role.includes("data") || role.includes("analyst")) {
    skills =
      "Python, SQL, Excel, Pandas, NumPy, Matplotlib, Statistics, Data Analysis, Power BI, Git";

    summary =
      `Analytical Computer Science Engineering student aspiring to become a ${targetRole}. Skilled in Python, SQL, data analysis, statistics and visualization, with experience working on practical technology projects and extracting meaningful insights from data.`;

    projects =
      `Data Analysis Dashboard — Python, Pandas, SQL, Power BI
• Analyzed structured datasets to identify trends, patterns and business insights.
• Created visual dashboards and reports to communicate findings clearly.

AI Career Intelligence Platform — React, Node.js, Python
• Built an AI-powered platform for resume analysis and career recommendations.
• Implemented skill analysis and job-description matching features.`;
  }

  if (role.includes("machine learning") || role.includes("ai")) {
    skills =
      "Python, Machine Learning, Artificial Intelligence, NumPy, Pandas, Scikit-learn, TensorFlow, SQL, OpenCV, Git, GitHub";

    summary =
      `Aspiring ${targetRole} with a strong foundation in Python, machine learning and artificial intelligence. Experienced in developing practical AI applications, data-driven solutions and full-stack systems, with a focus on solving real-world problems using modern technologies.`;

    projects =
      `AI Career Intelligence Platform — React, Node.js, Python, AI
• Developed an AI-powered career platform for resume analysis and intelligent recommendations.
• Implemented ATS scoring, skill-gap analysis and job-description matching.

Face Recognition Attendance System — Python, OpenCV
• Developed an automated attendance system using face recognition.
• Implemented image processing and attendance tracking functionality.`;
  }

  if (role.includes("frontend") || role.includes("react")) {
    skills =
      "HTML, CSS, JavaScript, TypeScript, React, React Hooks, Responsive Design, REST APIs, Git, GitHub";

    summary =
      `Creative Computer Science Engineering student aspiring to become a ${targetRole}. Skilled in React, JavaScript, TypeScript and responsive web development, with experience building interactive and user-focused applications.`;

    projects =
      `AI Career Intelligence Platform — React, TypeScript, CSS
• Developed an interactive career intelligence dashboard using React.
• Built reusable components and responsive interfaces for multiple career features.

Modern Portfolio Website — React, TypeScript, CSS
• Designed and developed a responsive portfolio website.
• Implemented reusable UI components and interactive sections.`;
  }

  if (role.includes("backend") || role.includes("node")) {
    skills =
      "JavaScript, TypeScript, Node.js, Express.js, Python, REST APIs, SQL, MongoDB, Authentication, Git, GitHub";

    summary =
      `Computer Science Engineering student aspiring to become a ${targetRole}, with a strong foundation in backend development, REST APIs and databases. Interested in designing reliable server-side applications and scalable software systems.`;

    projects =
      `AI Career Intelligence Backend — Node.js, Express.js, SQL
• Developed REST APIs for resume processing and career analysis.
• Implemented backend routes, request handling and database integration.

Job Management API — Node.js, Express.js, MongoDB
• Built backend APIs for managing jobs and applications.
• Implemented CRUD operations and structured API responses.`;
  }

  setBuilder((prev) => ({
    ...prev,
    role: targetRole,
    summary,
    skills,
    projects,
    experience:
      `Full Stack Development Intern — Technology Company — 2026
• Developed web application features using modern development technologies.
• Built and integrated REST APIs and worked with version control using Git.
• Collaborated on practical software development tasks and debugging.`,
    education:
      `B.E. Computer Science & Engineering
University Name — 2023–2027`,
    certifications:
      "Full Stack Development Certification\nAI / Machine Learning Certification\nTechnical Project Participation",
  }));
};

const clearResumeBuilder = () => {
  setBuilder({
    name: "",
    role: "AI Full Stack Engineer",
    email: "",
    phone: "",
    location: "",
    linkedin: "",
    github: "",
    summary: "",
    skills: "",
    education: "",
    experience: "",
    projects: "",
    certifications: "",
  });
};



  /* =====================================================
     ALL-IN-ONE CAREER FEATURES
  ===================================================== */

  const [resumeImprovement, setResumeImprovement] = useState<string[]>([]);
  const [jobDescription, setJobDescription] = useState("");
  const [jdMatch, setJdMatch] = useState<{score:number; matched:string[]; missing:string[]; advice:string[]} | null>(null);
  const [mockIndex, setMockIndex] = useState(0);
  const [mockAnswer, setMockAnswer] = useState("");
  const [mockFeedback, setMockFeedback] = useState("");
  const [dsaIndex, setDsaIndex] = useState(0);
  const [dsaAnswer, setDsaAnswer] = useState("");
  const [dsaFeedback, setDsaFeedback] = useState("");
  const [jobAlertsEnabled, setJobAlertsEnabled] = useState<boolean>(() => localStorage.getItem("careerJobAlerts") === "true");

  const featureResumeText = resumeText || [
    builder.name, builder.summary, builder.skills, builder.education,
    builder.experience, builder.projects, builder.certifications
  ].filter(Boolean).join("\n");

  const featureSkillText = featureResumeText.toLowerCase().replace(/[|•·]/g, " ").replace(/\s+/g, " ").trim();

  const careerSkills = [
    "python", "javascript", "typescript", "react", "node.js", "express",
    "sql", "mongodb", "machine learning", "deep learning", "tensorflow",
    "pytorch", "scikit-learn", "numpy", "pandas", "statistics", "data analysis",
    "flask", "fastapi", "opencv", "nlp", "computer vision", "git", "github",
    "docker", "aws", "rest api", "llm", "generative ai"
  ];

  const runResumeImprovement = () => {
    const text = featureSkillText;
    const tips: string[] = [];
    if (!text) { tips.push("Add your resume content or build a resume first."); setResumeImprovement(tips); return; }
    if (!text.includes("summary") && !builder.summary) tips.push("Add a 3–5 line professional summary targeted to your desired role.");
    if (!text.includes("experience") && !text.includes("internship")) tips.push("Add internship, practical training or relevant experience where applicable.");
    if (!text.includes("projects")) tips.push("Add 2–3 strong projects with technologies, your contribution and measurable outcomes.");
    if (!text.includes("github")) tips.push("Add a GitHub profile and link your strongest repositories.");
    if (!text.includes("linkedin")) tips.push("Add a professional LinkedIn URL.");
    if (!/\b(developed|built|implemented|designed|created|improved|optimized|deployed)\b/.test(text)) tips.push("Rewrite bullets with strong action verbs such as Built, Implemented, Optimized and Deployed.");
    if (!/\b(\d+%|\d+|increased|reduced|improved|users|ms|seconds)\b/.test(text)) tips.push("Add measurable impact wherever truthful: %, users, latency, accuracy, time saved or other metrics.");
    if (text.split(/\s+/).length < 250) tips.push("Your resume looks short; add relevant project impact, coursework, experience and achievements without adding filler.");
    if (atsResult?.suggestions?.length) tips.push(...atsResult.suggestions.slice(0, 4));
    if (!tips.length) tips.push("Your resume is in good shape. Tailor keywords and achievements to each job description before applying.");
    setResumeImprovement([...new Set(tips)]);
  };

  const runJDMatcher = () => {
    const jd = normalizeText(jobDescription);
    if (!jd) { setJdMatch({ score: 0, matched: [], missing: careerSkills.slice(0, 12), advice: ["Paste a job description to compare it with your resume."] }); return; }
    const matched = careerSkills.filter(k => containsKeyword(featureSkillText, k) && containsKeyword(jd, k));
    const jdSkills = careerSkills.filter(k => containsKeyword(jd, k));
    const missing = jdSkills.filter(k => !containsKeyword(featureSkillText, k));
    const base = jdSkills.length ? Math.round((matched.length / jdSkills.length) * 100) : Math.min(100, 45 + matched.length * 5);
    const advice = missing.slice(0, 8).map(k => `Consider adding ${k} only if you genuinely have that skill or relevant experience.`);
    if (!jd.includes("remote") && !jd.includes("hybrid")) advice.push("Review location and work-mode requirements before applying.");
    if (!jd.includes("experience")) advice.push("Check the full posting for experience and eligibility requirements.");
    setJdMatch({ score: Math.min(100, base), matched, missing, advice });
  };

  const mockQuestions = [
    "Tell me about yourself and why you want an AI Full Stack Engineer role.",
    "Explain one AI project you built. What was your architecture and your contribution?",
    "How would you design a React + Node.js application that calls an AI model API?",
    "How do you improve the accuracy and reliability of an ML system in production?",
    "Tell me about a difficult bug you solved and how you debugged it."
  ];

  const evaluateMockAnswer = () => {
    const answer = mockAnswer.trim();
    if (!answer) { setMockFeedback("Write an answer first. Try: situation → action → technology → result."); return; }
    const words = answer.split(/\s+/).length;
    const signals = ["because", "built", "implemented", "result", "learned", "react", "node", "python", "ai", "project"].filter(x => answer.toLowerCase().includes(x)).length;
    const score = Math.min(100, 35 + Math.min(35, words) + signals * 3);
    setMockFeedback(`Practice score: ${score}/100. ${words < 60 ? "Add more specific technical details and measurable impact. " : "Good depth. "}${signals < 3 ? "Use a clear STAR structure and mention technologies/results." : "Keep the answer concise and finish with the result or lesson learned."}`);
  };

  const dsaQuestions = [
    { q: "Two Sum: Given an array and a target, return the indices of two numbers that add to the target. What is the optimal approach?", key: "hash" },
    { q: "What is the time complexity of binary search on a sorted array, and why?", key: "o(log" },
    { q: "How would you detect a cycle in a linked list using O(1) extra space?", key: "slow" },
    { q: "What is the difference between a stack and a queue, and give one real use case for each.", key: "stack" },
    { q: "What is the average time complexity of lookup in a hash table?", key: "o(1" }
  ];

  const evaluateDSA = () => {
    const answer = dsaAnswer.trim().toLowerCase();
    if (!answer) { setDsaFeedback("Write your approach first."); return; }
    const expected = dsaQuestions[dsaIndex].key;
    const correct = answer.includes(expected);
    setDsaFeedback(correct ? "✅ Good approach. Now explain the complexity and edge cases." : `❌ Not quite. Think about the key concept: ${expected === "hash" ? "hash map for O(n) lookup" : expected}.`);
  };

  const toggleJobAlerts = () => {
    const next = !jobAlertsEnabled;
    setJobAlertsEnabled(next);
    localStorage.setItem("careerJobAlerts", String(next));
  };

  /* =====================================================
     APPLICATION TRACKER
  ===================================================== */

  const [applications, setApplications] =
    useState<JobApplication[]>(() => {
      try {
        const saved = localStorage.getItem(
          "careerApplications"
        );

        return saved
          ? JSON.parse(saved)
          : [];
      } catch {
        return [];
      }
    });

  /* =====================================================
     SAVE APPLICATIONS
  ===================================================== */

  const saveApplications = (
    updated: JobApplication[]
  ) => {
    setApplications(updated);

    localStorage.setItem(
      "careerApplications",
      JSON.stringify(updated)
    );
  };

  /* =====================================================
     ADD APPLICATION
  ===================================================== */

  const addApplication = (
    role: string,
    match: number,
    platform: string
  ) => {
    const alreadyExists =
      applications.some(
        (application) =>
          application.role === role &&
          application.platform === platform
      );

    if (alreadyExists) {
      alert(
        `${role} from ${platform} is already in your tracker.`
      );
      return;
    }

    const newApplication: JobApplication = {
      id:
        Date.now().toString() +
        Math.random().toString(36),
      role,
      company: "Not specified",
      platform,
      match,
      status: "Applied",
      date: new Date().toLocaleDateString(),
    };

    saveApplications([
      ...applications,
      newApplication,
    ]);

    alert(
      `${role} has been added to your Application Tracker!`
    );
  };

  /* =====================================================
     UPDATE APPLICATION
  ===================================================== */

  const updateApplicationStatus = (
    id: string,
    status: ApplicationStatus
  ) => {
    const updated =
      applications.map((application) =>
        application.id === id
          ? {
              ...application,
              status,
            }
          : application
      );

    saveApplications(updated);
  };

  /* =====================================================
     DELETE APPLICATION
  ===================================================== */

  const deleteApplication = (
    id: string
  ) => {
    const updated =
      applications.filter(
        (application) =>
          application.id !== id
      );

    saveApplications(updated);
  };

  /* =====================================================
     CHECK BACKEND
  ===================================================== */

  useEffect(() => {
    fetch(
      "https://ai-career-intelligence-whp5.onrender.com/api/health"
    )
      .then((response) => {
        if (!response.ok) {
          throw new Error(
            "Backend unavailable"
          );
        }

        return response.json();
      })
      .then((data) => {
        setBackendStatus(
          data.message ||
            "Backend connected"
        );
      })
      .catch(() => {
        setBackendStatus(
          "Backend connection failed"
        );
      });
  }, []);

  /* =====================================================
     NORMALIZE TEXT
  ===================================================== */

  const normalizeText = (
    text: string
  ) => {
    return text
      .toLowerCase()
      .replace(/[|•·]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  };

  /* =====================================================
     KEYWORD CHECK
  ===================================================== */

  const containsKeyword = (
    resume: string,
    keyword: string
  ) => {
    const normalizedKeyword =
      keyword.toLowerCase();

    if (normalizedKeyword === "c++") {
      return (
        resume.includes("c++") ||
        resume.includes("cpp")
      );
    }

    if (normalizedKeyword === "ai") {
      return (
        /\bai\b/.test(resume) ||
        resume.includes(
          "artificial intelligence"
        )
      );
    }

    if (normalizedKeyword === "ml") {
      return (
        /\bml\b/.test(resume) ||
        resume.includes(
          "machine learning"
        )
      );
    }

    if (normalizedKeyword === "node.js") {
      return (
        resume.includes("node.js") ||
        resume.includes("nodejs") ||
        /\bnode\b/.test(resume)
      );
    }

    if (normalizedKeyword === "react") {
      return (
        /\breact\b/.test(resume) ||
        resume.includes("react.js")
      );
    }

    return resume.includes(
      normalizedKeyword
    );
  };

  /* =====================================================
     ATS ANALYZER
  ===================================================== */

  const calculateATSScore = (
    text: string,
    detectedSkills: string[] = [],
    targetRole = "AI/ML Engineer"
  ): ATSResult => {
    const resume =
      normalizeText(text);

    const keywords = [
      "python",
      "java",
      "c++",
      "machine learning",
      "deep learning",
      "artificial intelligence",
      "ai",
      "data science",
      "data analysis",
      "data structures",
      "algorithms",
      "numpy",
      "pandas",
      "scikit-learn",
      "tensorflow",
      "pytorch",
      "sql",
      "statistics",
      "git",
      "github",
      "flask",
      "django",
      "rest api",
      "api",
      "opencv",
      "nlp",
      "natural language processing",
      "computer vision",
      "neural networks",
      "llm",
      "generative ai",
      "langchain",
      "matplotlib",
      "seaborn",
      "jupyter",
      "mysql",
      "mongodb",
      "aws",
      "docker",
    ];

    const matchedKeywords =
      keywords.filter((keyword) =>
        containsKeyword(
          resume,
          keyword
        )
      );

    const missingKeywords =
      keywords.filter(
        (keyword) =>
          !containsKeyword(
            resume,
            keyword
          )
      );

    const keywordScore =
      Math.min(
        35,
        Math.round(
          (matchedKeywords.length /
            keywords.length) *
            35
        )
      );

    let contactScore = 0;

    const hasEmail =
      /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i.test(
        text
      );

    if (hasEmail) {
      contactScore += 6;
    }

    const hasPhone =
      /(\+91[\s-]?)?[6-9]\d{9}/.test(
        text
      );

    if (hasPhone) {
      contactScore += 6;
    }

    const hasLinkedIn =
      resume.includes(
        "linkedin.com"
      ) ||
      resume.includes(
        "linkedin"
      );

    if (hasLinkedIn) {
      contactScore += 4;
    }

    const hasGitHub =
      resume.includes(
        "github.com"
      ) ||
      resume.includes(
        "github"
      );

    if (hasGitHub) {
      contactScore += 4;
    }

    const normalizedDetectedSkills =
      detectedSkills.map(
        (skill) =>
          skill.toLowerCase()
      );

    const skillMatches = new Set([
      ...matchedKeywords,
      ...normalizedDetectedSkills,
    ]);

    const skillsScore =
      Math.min(
        20,
        Math.round(
          (skillMatches.size / 12) *
            20
        )
      );

    const sections = [
      "education",
      "experience",
      "work experience",
      "internship",
      "projects",
      "technical skills",
      "skills",
      "certifications",
      "summary",
      "objective",
      "achievements",
    ];

    const sectionCount =
      sections.filter((section) =>
        resume.includes(section)
      ).length;

    const contentScore =
      Math.min(
        15,
        Math.round(
          (sectionCount / 8) *
            15
        )
      );

    let formattingScore = 0;

    const wordCount = text
      .trim()
      .split(/\s+/)
      .filter(Boolean).length;

    if (wordCount >= 150) {
      formattingScore += 3;
    }

    if (wordCount >= 300) {
      formattingScore += 2;
    }

    if (wordCount >= 500) {
      formattingScore += 2;
    }

    if (wordCount <= 1200) {
      formattingScore += 2;
    }

    if (sectionCount >= 5) {
      formattingScore += 1;
    }

    formattingScore =
      Math.min(
        10,
        formattingScore
      );

    const totalScore =
      Math.min(
        100,
        keywordScore +
          contactScore +
          skillsScore +
          contentScore +
          formattingScore
      );

    const suggestions: string[] =
      [];

    if (keywordScore < 25) {
      suggestions.push(
        `Add more keywords relevant to ${targetRole}.`
      );
    }

    if (!hasPhone) {
      suggestions.push(
        "Add a clearly visible phone number."
      );
    }

    if (!hasLinkedIn) {
      suggestions.push(
        "Add your LinkedIn profile URL."
      );
    }

    if (!hasGitHub) {
      suggestions.push(
        "Add your GitHub profile if you have software projects."
      );
    }

    if (
      !resume.includes(
        "technical skills"
      )
    ) {
      suggestions.push(
        "Create a dedicated Technical Skills section."
      );
    }

    if (
      !resume.includes(
        "experience"
      ) &&
      !resume.includes(
        "internship"
      )
    ) {
      suggestions.push(
        "Add internship, work experience or relevant practical experience if available."
      );
    }

    if (
      !resume.includes(
        "projects"
      )
    ) {
      suggestions.push(
        "Add a Projects section with technologies and measurable results."
      );
    }

    if (
      !resume.includes(
        "machine learning"
      )
    ) {
      suggestions.push(
        "Add Machine Learning if you have relevant projects or coursework."
      );
    }

    if (
      !resume.includes(
        "data science"
      ) &&
      !resume.includes(
        "data analysis"
      )
    ) {
      suggestions.push(
        "Add Data Science or Data Analysis if relevant to your experience."
      );
    }

    if (
      suggestions.length === 0
    ) {
      suggestions.push(
        "Your resume has a strong ATS-friendly structure. Tailor keywords to each job description."
      );
    }

    return {
      score: totalScore,
      keywordScore,
      contactScore,
      skillsScore,
      contentScore,
      formattingScore,
      matchedKeywords,
      missingKeywords,
      suggestions,
      targetRole,
    };
  };

  /* =====================================================
     ATS COLORS
  ===================================================== */

  const getATSColor = (
    score: number
  ) => {
    if (score >= 80) {
      return "#22c55e";
    }

    if (score >= 60) {
      return "#f59e0b";
    }

    return "#ef4444";
  };

  const getATSLabel = (
    score: number
  ) => {
    if (score >= 80) {
      return "Excellent";
    }

    if (score >= 70) {
      return "Good";
    }

    if (score >= 60) {
      return "Average";
    }

    return "Needs Improvement";
  };

  /* =====================================================
     RESUME UPLOAD
  ===================================================== */

  const handleResumeUpload =
    async () => {
      if (!resumeFile) {
        setUploadMessage(
          "Please select a PDF resume first."
        );
        return;
      }

      setUploading(true);
      setUploadMessage("");
      setResumeText("");
      setAnalysisResult(null);
      setATSResult(null);

      const formData =
        new FormData();

      formData.append(
        "resume",
        resumeFile
      );

      try {
        const uploadResponse =
          await fetch(
            "https://ai-career-intelligence-whp5.onrender.com/api/resume/upload",
            {
              method: "POST",
              body: formData,
            }
          );

        const uploadData =
          await uploadResponse.json();

        if (
          !uploadResponse.ok ||
          !uploadData.success
        ) {
          setUploadMessage(
            uploadData.message ||
              "Resume upload failed."
          );
          return;
        }

        const extractedText =
          uploadData.text || "";

        setResumeText(
          extractedText
        );

        const initialATS =
          calculateATSScore(
            extractedText,
            []
          );

        setATSResult(
          initialATS
        );

        const analysisResponse =
          await fetch(
            "https://ai-career-intelligence-whp5.onrender.com/api/analysis/analyze",
            {
              method: "POST",
              headers: {
                "Content-Type":
                  "application/json",
              },
              body: JSON.stringify({
                text: extractedText,
              }),
            }
          );

        const analysisData =
          await analysisResponse.json();

        if (
          !analysisResponse.ok ||
          !analysisData.success
        ) {
          setUploadMessage(
            analysisData.message ||
              "AI analysis failed, but ATS analysis is available."
          );
          return;
        }

        const recommendedRoles =
          analysisData.recommendedRoles ||
          [];

        const targetRole =
          recommendedRoles.length >
          0
            ? recommendedRoles[0]
            : "AI/ML Engineer";

        const finalATS =
          calculateATSScore(
            extractedText,
            analysisData.skills ||
              [],
            targetRole
          );

        setATSResult(
          finalATS
        );

        setAnalysisResult(
          analysisData
        );

        setUploadMessage(
          "Resume uploaded and analyzed successfully!"
        );
      } catch (error) {
        console.error(
          "Error:",
          error
        );

        setUploadMessage(
          "Could not connect to the backend. Make sure the server is running on port 5000."
        );
      } finally {
        setUploading(false);
      }
    };

  /* =====================================================
     NAVIGATION
  ===================================================== */

  const menuItems = [
    "Dashboard",
    "Resume Analyzer",
    "Resume Builder",
    "AI Resume Improvement",
    "Job Description Matcher",
    "Advanced ATS Analyzer",
    "Skill Gap",
    "Career Roadmap",
    "Job Recommendations",
    "AI Mock Interview",
    "DSA Interview Practice",
    "Learning Recommendations",
    "Application Tracker",
    "Application Analytics",
    "Job Alerts",
  ];
  const goToResumeAnalyzer =
    () => {
      setActiveTab(
        "Resume Analyzer"
      );
    };

  /* =====================================================
     DASHBOARD
  ===================================================== */

  const renderDashboard = () => {
    const appliedCount =
      applications.filter(
        (app) =>
          app.status === "Applied"
      ).length;

    const interviewCount =
      applications.filter(
        (app) =>
          app.status ===
          "Interview"
      ).length;

    const offerCount =
      applications.filter(
        (app) =>
          app.status === "Offer"
      ).length;

    return (
      <>
        <div className="topbar">
          <div>
            <div className="welcome">
              WELCOME BACK
            </div>

            <h1>
              Your Career Dashboard
            </h1>
          </div>

          <div className="profile">
            <div className="avatar">
              U
            </div>

            <div>
              <strong>
                Career Explorer
              </strong>

              <small>
                Future AI Engineer
              </small>
            </div>
          </div>
        </div>

        <section className="hero">
          <div>
            <span className="badge">
              ✨ AI POWERED
            </span>

            {backendStatus && (
              <p
                style={{
                  color:
                    backendStatus.includes(
                      "failed"
                    )
                      ? "#ef4444"
                      : "#22c55e",
                }}
              >
                ● {backendStatus}
              </p>
            )}

            <h2>
              Build the career
              <br />
              you deserve.
            </h2>

            <p>
              Your AI-powered career
              companion for resume
              analysis, ATS scoring,
              skill development,
              career planning and
              job discovery.
            </p>

            <button
              type="button"
              className="primary-btn"
              onClick={
                goToResumeAnalyzer
              }
            >
              Analyze My Resume 🚀
            </button>
          </div>

          <div className="ai-circle">
            <div className="ai-core">
              AI
            </div>
          </div>
        </section>

        <div className="stats">
          <div className="stat-card">
            <span>
              RESUME SCORE
            </span>

            <strong>
              {analysisResult?.score !==
              undefined
                ? `${analysisResult.score}/100`
                : "--"}
            </strong>

            <small>
              {analysisResult
                ? "AI analysis"
                : "Analyze your resume"}
            </small>
          </div>

          <div className="stat-card">
            <span>
              ATS SCORE
            </span>

            <strong
              style={{
                color:
                  atsResult
                    ? getATSColor(
                        atsResult.score
                      )
                    : undefined,
              }}
            >
              {atsResult
                ? `${atsResult.score}/100`
                : "--"}
            </strong>

            <small>
              {atsResult
                ? getATSLabel(
                    atsResult.score
                  )
                : "Analyze your resume"}
            </small>
          </div>

          <div className="stat-card">
            <span>
              JOBS APPLIED
            </span>

            <strong>
              {appliedCount}
            </strong>

            <small>
              Application tracker
            </small>
          </div>

          <div className="stat-card">
            <span>
              INTERVIEWS
            </span>

            <strong>
              {interviewCount}
            </strong>

            <small>
              {offerCount} offer
              {offerCount !== 1
                ? "s"
                : ""}
            </small>
          </div>
        </div>

        <div className="grid">
          <div className="card">
            <div className="card-header">
              <div>
                <div className="card-label">
                  CAREER INSIGHT
                </div>

                <h3>
                  Career Profile
                </h3>
              </div>

              <div className="icon-box">
                🎯
              </div>
            </div>

            <p>
              {analysisResult
                ? "Your resume has been analyzed successfully."
                : "Upload your resume to let the AI understand your skills and career profile."}
            </p>

            <div className="progress">
              <div
                className="progress-fill"
                style={{
                  width:
                    analysisResult
                      ? "100%"
                      : "20%",
                }}
              />
            </div>

            <div className="progress-info">
              <span>
                Profile completion
              </span>

              <span>
                {analysisResult
                  ? "100%"
                  : "20%"}
              </span>
            </div>
          </div>

          <div className="card">
            <div className="card-header">
              <div>
                <div className="card-label">
                  AI RECOMMENDATION
                </div>

                <h3>
                  Career Paths
                </h3>
              </div>

              <div className="icon-box">
                🤖
              </div>
            </div>

            {analysisResult
              ?.recommendedRoles
              ?.length ? (
              analysisResult.recommendedRoles.map(
                (role) => (
                  <div
                    className="career-item"
                    key={role}
                  >
                    <div>
                      <strong>
                        {role}
                      </strong>

                      <small>
                        Recommended by AI
                      </small>
                    </div>

                    <span>
                      ✓
                    </span>
                  </div>
                )
              )
            ) : (
              <>
                <div className="career-item">
                  <div>
                    <strong>
                      AI/ML Engineer
                    </strong>

                    <small>
                      Target career
                    </small>
                  </div>

                  <span>
                    --
                  </span>
                </div>

                <div className="career-item">
                  <div>
                    <strong>
                      AI Full Stack Engineer
                    </strong>

                    <small>
                      Alternative path
                    </small>
                  </div>

                  <span>
                    --
                  </span>
                </div>
              </>
            )}
          </div>
        </div>
        {renderFeatureOverview()}

      </>
    );
  };

  /* =====================================================
     ATS DISPLAY
  ===================================================== */

  const renderATSAnalysis = () => {
    if (!atsResult) {
      return null;
    }

    return (
      <div
        style={{
          marginTop: "30px",
          padding: "25px",
          background: "#111827",
          borderRadius: "12px",
          width: "100%",
          maxWidth: "800px",
          textAlign: "left",
        }}
      >
        <h3>
          📊 ATS Resume Analysis
        </h3>

        <p
          style={{
            color: "#aeb7ca",
          }}
        >
          🎯 Target role:{" "}
          <strong>
            {atsResult.targetRole}
          </strong>
        </p>

        <div
          style={{
            textAlign: "center",
            padding: "20px",
          }}
        >
          <div
            style={{
              color: "#aeb7ca",
            }}
          >
            ATS COMPATIBILITY SCORE
          </div>

          <div
            style={{
              fontSize: "56px",
              fontWeight: "bold",
              color:
                getATSColor(
                  atsResult.score
                ),
            }}
          >
            {atsResult.score}
            <span
              style={{
                fontSize: "24px",
                color: "#aeb7ca",
              }}
            >
              /100
            </span>
          </div>

          <strong
            style={{
              color:
                getATSColor(
                  atsResult.score
                ),
            }}
          >
            {getATSLabel(
              atsResult.score
            )}
          </strong>
        </div>

        <h4>
          Score Breakdown
        </h4>

        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit,minmax(140px,1fr))",
            gap: "12px",
          }}
        >
          {[
            [
              atsResult.keywordScore,
              35,
              "Keywords",
            ],
            [
              atsResult.contactScore,
              20,
              "Contact Info",
            ],
            [
              atsResult.skillsScore,
              20,
              "Technical Skills",
            ],
            [
              atsResult.contentScore,
              15,
              "Content",
            ],
            [
              atsResult.formattingScore,
              10,
              "Formatting",
            ],
          ].map(
            ([score, max, label]) => (
              <div
                key={label}
                style={{
                  padding: "15px",
                  background:
                    "#1f2937",
                  borderRadius:
                    "8px",
                }}
              >
                <strong>
                  {score}/{max}
                </strong>

                <small
                  style={{
                    display: "block",
                    color:
                      "#aeb7ca",
                    marginTop:
                      "5px",
                  }}
                >
                  {label}
                </small>
              </div>
            )
          )}
        </div>

        <h4>
          ✅ Matched Keywords
        </h4>

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "8px",
          }}
        >
          {atsResult.matchedKeywords.map(
            (keyword) => (
              <span
                key={keyword}
                style={{
                  padding:
                    "6px 10px",
                  background:
                    "#064e3b",
                  color:
                    "#6ee7b7",
                  borderRadius:
                    "20px",
                  fontSize: "12px",
                }}
              >
                ✓ {keyword}
              </span>
            )
          )}
        </div>

        <h4>
          ⚠️ Keywords You Could Consider
        </h4>

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "8px",
          }}
        >
          {atsResult.missingKeywords
            .slice(0, 18)
            .map(
              (keyword) => (
                <span
                  key={keyword}
                  style={{
                    padding:
                      "6px 10px",
                    background:
                      "#3f1d1d",
                    color:
                      "#fca5a5",
                    borderRadius:
                      "20px",
                    fontSize:
                      "12px",
                  }}
                >
                  + {keyword}
                </span>
              )
            )}
        </div>

        <h4>
          💡 ATS Suggestions
        </h4>

        <ul>
          {atsResult.suggestions.map(
            (suggestion, index) => (
              <li
                key={index}
                style={{
                  marginBottom:
                    "10px",
                }}
              >
                {suggestion}
              </li>
            )
          )}
        </ul>
      </div>
    );
  };


  /* =====================================================
     FEATURE 2 — AI RESUME IMPROVEMENT
  ===================================================== */
  const renderResumeImprovement = () => (
    <section className="placeholder" style={{alignItems:"stretch", textAlign:"left"}}>
      <div className="placeholder-icon">🔥</div><h2>AI Resume Improvement</h2>
      <p>Get targeted improvements from your analyzed resume or Resume Builder data.</p>
      <button type="button" className="primary-btn" onClick={runResumeImprovement}>✨ Improve My Resume</button>
      <div className="card" style={{width:"100%", maxWidth:"850px", marginTop:20}}>
        <h3>AI Improvement Report</h3>
        {resumeImprovement.length ? resumeImprovement.map((x,i)=><div key={i} style={{padding:"12px 0",borderBottom:"1px solid #263244"}}>💡 {x}</div>) : <p style={{color:"#aeb7ca"}}>Click the button to generate your improvement report.</p>}
      </div>
    </section>
  );

  /* =====================================================
     FEATURE 3 — JOB DESCRIPTION MATCHER
  ===================================================== */
  const renderJDMatcher = () => (
    <section className="placeholder" style={{alignItems:"stretch", textAlign:"left"}}>
      <div className="placeholder-icon">🎯</div><h2>AI Job Description Matcher</h2>
      <p>Paste a job description and compare it with your current resume skills.</p>
      <textarea rows={12} value={jobDescription} onChange={e=>setJobDescription(e.target.value)} placeholder="Paste the complete job description here..." />
      <button type="button" className="primary-btn" style={{marginTop:15}} onClick={runJDMatcher}>🔎 Match My Resume</button>
      {jdMatch && <div className="card" style={{width:"100%", maxWidth:"850px", marginTop:20, textAlign:"left"}}>
        <h3>Match Score: <span style={{color:jdMatch.score>=70?"#22c55e":jdMatch.score>=40?"#f59e0b":"#ef4444"}}>{jdMatch.score}%</span></h3>
        <h4>✅ Matching Skills</h4><div style={{display:"flex",flexWrap:"wrap",gap:8}}>{jdMatch.matched.map(x=><span key={x} style={{padding:"7px 11px",background:"#064e3b",color:"#6ee7b7",borderRadius:20}}>{x}</span>)}</div>
        <h4>⚠️ Missing / Important Skills</h4><div style={{display:"flex",flexWrap:"wrap",gap:8}}>{jdMatch.missing.length?jdMatch.missing.map(x=><span key={x} style={{padding:"7px 11px",background:"#3f1d1d",color:"#fca5a5",borderRadius:20}}>{x}</span>):<span>None detected from the supported skill list.</span>}</div>
        <h4>📝 Advice</h4>{jdMatch.advice.map((x,i)=><p key={i}>• {x}</p>)}
      </div>}
    </section>
  );

  /* =====================================================
     FEATURE 4 — ADVANCED ATS ANALYZER
  ===================================================== */
  const renderAdvancedATS = () => (
    <section className="placeholder" style={{alignItems:"stretch", textAlign:"left"}}>
      <div className="placeholder-icon">📊</div><h2>Advanced ATS Analyzer</h2>
      <p>Detailed ATS compatibility, keyword coverage, contact information, sections and actionable fixes.</p>
      {!atsResult ? <button type="button" className="primary-btn" onClick={goToResumeAnalyzer}>Analyze Resume First 🚀</button> : <div style={{width:"100%",maxWidth:"900px"}}>
        <div className="card" style={{width:"100%",marginTop:20}}><h3>Overall ATS Score</h3><div style={{fontSize:52,fontWeight:800,color:getATSColor(atsResult.score)}}>{atsResult.score}/100</div><p>{getATSLabel(atsResult.score)} • Target role: {atsResult.targetRole}</p></div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(160px,1fr))",gap:12,marginTop:15}}>{[["Keywords",atsResult.keywordScore,35],["Contact",atsResult.contactScore,20],["Skills",atsResult.skillsScore,20],["Content",atsResult.contentScore,15],["Formatting",atsResult.formattingScore,10]].map(([n,v,m])=><div className="card" key={n}><small>{n}</small><h3>{v}/{m}</h3></div>)}</div>
        <div className="card" style={{width:"100%",marginTop:15}}><h3>Missing Keywords</h3><p>{atsResult.missingKeywords.join(" • ") || "No major missing keywords detected."}</p><h3>Recommended Fixes</h3>{atsResult.suggestions.map((x,i)=><p key={i}>• {x}</p>)}</div>
      </div>}
    </section>
  );

  /* =====================================================
     FEATURE 5 — AI MOCK INTERVIEW
  ===================================================== */
  const renderMockInterview = () => (
    <section className="placeholder" style={{alignItems:"stretch",textAlign:"left"}}>
      <div className="placeholder-icon">🎤</div><h2>AI Mock Interview</h2><p>Practice role-specific interview questions and receive instant structured feedback.</p>
      <div className="card" style={{width:"100%",maxWidth:"850px",marginTop:20}}><small>QUESTION {mockIndex+1} / {mockQuestions.length}</small><h3>{mockQuestions[mockIndex]}</h3><textarea rows={8} value={mockAnswer} onChange={e=>setMockAnswer(e.target.value)} placeholder="Type your interview answer..."/><button type="button" className="primary-btn" style={{marginTop:12}} onClick={evaluateMockAnswer}>Evaluate Answer</button>{mockFeedback&&<p style={{marginTop:15,color:"#8bd3ff"}}>{mockFeedback}</p>}<div style={{display:"flex",gap:10,marginTop:15}}><button type="button" className="primary-btn" disabled={mockIndex===0} onClick={()=>{setMockIndex(i=>i-1);setMockAnswer("");setMockFeedback("")}}>← Previous</button><button type="button" className="primary-btn" disabled={mockIndex===mockQuestions.length-1} onClick={()=>{setMockIndex(i=>i+1);setMockAnswer("");setMockFeedback("")}}>Next →</button></div></div>
    </section>
  );

  /* =====================================================
     FEATURE 6 — DSA INTERVIEW PRACTICE
  ===================================================== */
  const renderDSA = () => (
    <section className="placeholder" style={{alignItems:"stretch",textAlign:"left"}}>
      <div className="placeholder-icon">💻</div><h2>DSA Interview Practice</h2><p>Practice common fresher interview problems with complexity-focused feedback.</p>
      <div className="card" style={{width:"100%",maxWidth:"850px",marginTop:20}}><small>PROBLEM {dsaIndex+1} / {dsaQuestions.length}</small><h3>{dsaQuestions[dsaIndex].q}</h3><textarea rows={7} value={dsaAnswer} onChange={e=>setDsaAnswer(e.target.value)} placeholder="Explain your approach, complexity and edge cases..."/><button type="button" className="primary-btn" style={{marginTop:12}} onClick={evaluateDSA}>Check Approach</button>{dsaFeedback&&<p style={{marginTop:15,color:"#8bd3ff"}}>{dsaFeedback}</p>}<div style={{display:"flex",gap:10,marginTop:15}}><button type="button" className="primary-btn" disabled={dsaIndex===0} onClick={()=>{setDsaIndex(i=>i-1);setDsaAnswer("");setDsaFeedback("")}}>← Previous</button><button type="button" className="primary-btn" disabled={dsaIndex===dsaQuestions.length-1} onClick={()=>{setDsaIndex(i=>i+1);setDsaAnswer("");setDsaFeedback("")}}>Next →</button></div></div>
    </section>
  );

  /* =====================================================
     FEATURE 7 — PERSONALIZED LEARNING
  ===================================================== */
  const renderLearning = () => {
    const missing = careerSkills.filter(k=>!containsKeyword(featureSkillText,k));
    const courses = [
      ["Python + DSA","Strengthen Python, OOP, arrays, strings, trees and algorithms.","High"],
      ["SQL + Data","Practice joins, aggregation, subqueries and data analysis.","High"],
      ["Machine Learning","Regression, classification, evaluation and scikit-learn projects.","High"],
      ["Deep Learning","Neural networks, CNNs, transformers and model deployment.","Medium"],
      ["AI Full Stack","React, Node.js, APIs, authentication and AI integration.","Medium"]
    ];
    return <section className="placeholder" style={{alignItems:"stretch",textAlign:"left"}}><div className="placeholder-icon">🧠</div><h2>Personalized Learning Recommendations</h2><p>Recommendations are prioritized from the skills missing from your current resume.</p><div style={{width:"100%",maxWidth:"900px"}}>{courses.map(([title,desc,priority])=><div className="card" key={title} style={{width:"100%",marginTop:14}}><div style={{display:"flex",justifyContent:"space-between",gap:15}}><h3>{title}</h3><strong>{priority}</strong></div><p style={{color:"#aeb7ca"}}>{desc}</p></div>)}</div><div className="card" style={{width:"100%",maxWidth:"900px",marginTop:15}}><h3>Current Skill Gaps</h3><p>{missing.slice(0,15).join(" • ") || "No major gaps detected from the supported skills list."}</p></div></section>;
  };

  /* =====================================================
     FEATURE 8 — APPLICATION ANALYTICS
  ===================================================== */
  const renderApplicationAnalytics = () => {
    const total=applications.length; const interview=applications.filter(a=>a.status==="Interview").length; const offers=applications.filter(a=>a.status==="Offer").length; const rejected=applications.filter(a=>a.status==="Rejected").length; const applied=applications.filter(a=>a.status==="Applied").length; const interviewRate=total?Math.round((interview/total)*100):0; const offerRate=total?Math.round((offers/total)*100):0;
    return <section className="placeholder" style={{alignItems:"stretch",textAlign:"left"}}><div className="placeholder-icon">📈</div><h2>Application Tracker Analytics</h2><p>Understand your application pipeline and conversion rates.</p><div style={{width:"100%",maxWidth:"900px",display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(160px,1fr))",gap:12,marginTop:20}}>{[["Total",total,"📋"],["Applied",applied,"📤"],["Interviews",interview,"🎤"],["Offers",offers,"🎉"],["Rejected",rejected,"❌"]].map(([n,v,i])=><div className="card" key={n}><div>{i}</div><small>{n}</small><h2>{v}</h2></div>)}</div><div className="card" style={{width:"100%",maxWidth:"900px",marginTop:15}}><h3>Conversion</h3><p>Application → Interview: <strong>{interviewRate}%</strong></p><p>Application → Offer: <strong>{offerRate}%</strong></p><p>Tip: focus on tailoring your resume to the job description when your interview rate is low.</p></div></section>;
  };

  /* =====================================================
     FEATURE 9 — JOB ALERTS
  ===================================================== */
  const renderJobAlerts = () => {
    const roles=analysisResult?.recommendedRoles?.length?analysisResult.recommendedRoles:["AI Full Stack Engineer","AI/ML Engineer","Machine Learning Engineer","Software Engineer"];
    return <section className="placeholder" style={{alignItems:"stretch",textAlign:"left"}}><div className="placeholder-icon">🔔</div><h2>Job Alerts & Recommendations</h2><p>Keep your preferred roles ready for quick job searches.</p><div className="card" style={{width:"100%",maxWidth:"850px",marginTop:20}}><h3>Job Alert Status</h3><p>{jobAlertsEnabled?"🔔 Alerts are enabled on this device.":"Alerts are currently disabled."}</p><button type="button" className="primary-btn" onClick={toggleJobAlerts}>{jobAlertsEnabled?"Disable Alerts":"Enable Job Alerts"}</button></div><div style={{width:"100%",maxWidth:"850px",marginTop:15}}>{roles.map(role=><div className="card" key={role} style={{width:"100%",marginTop:12}}><div style={{display:"flex",justifyContent:"space-between",alignItems:"center",gap:12}}><h3>💼 {role}</h3><button type="button" className="primary-btn" onClick={()=>searchJobs("google",role)}>Search Jobs</button></div><p style={{color:"#aeb7ca"}}>Recommended from your current career direction and detected skills.</p></div>)}</div></section>;
  };

  /* =====================================================
     FEATURE 10 — FINAL DASHBOARD INTEGRATION
  ===================================================== */
  const renderFeatureOverview = () => <div style={{marginTop:25,width:"100%"}}><h3>🚀 Career Intelligence Suite</h3><div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(180px,1fr))",gap:12,marginTop:12}}>{[["🔥 Resume Improve","AI Resume Improvement"],["🎯 JD Matcher","Job Description Matcher"],["📊 ATS Analyzer","Advanced ATS Analyzer"],["🎤 Mock Interview","AI Mock Interview"],["💻 DSA Practice","DSA Interview Practice"],["🧠 Learn","Learning Recommendations"],["📈 Analytics","Application Analytics"],["🔔 Alerts","Job Alerts"]].map(([label,target])=><button type="button" key={target} onClick={()=>setActiveTab(target)} style={{padding:18,borderRadius:12,border:"1px solid #263244",background:"#111827",color:"white",cursor:"pointer",textAlign:"left"}}><strong>{label}</strong><div style={{fontSize:12,color:"#aeb7ca",marginTop:6}}>Open feature →</div></button>)}</div></div>;

  /* =====================================================
     RESUME ANALYZER
  ===================================================== */

  const renderResumeAnalyzer =
    () => {
      
      return (
        <section className="placeholder">
          <div className="placeholder-icon">
            📄
          </div>

          <h2>
            Resume Analyzer
          </h2>

          <p>
            Upload your resume PDF and
            our AI will analyze your
            skills, ATS compatibility
            and career direction.
          </p>

          <input
            type="file"
            accept=".pdf,application/pdf"
            onChange={(e) => {
              const file =
                e.target.files?.[0] ||
                null;

              setResumeFile(file);
              setUploadMessage("");
              setResumeText("");
              setAnalysisResult(null);
              setATSResult(null);
            }}
          />

          {resumeFile && (
            <p>
              Selected file:{" "}
              <strong>
                {resumeFile.name}
              </strong>
            </p>
          )}

          <button
            type="button"
            className="primary-btn"
            onClick={
              handleResumeUpload
            }
            disabled={uploading}
          >
            {uploading
              ? "Analyzing..."
              : "Analyze Resume 🚀"}
          </button>

          {uploadMessage && (
            <p
              style={{
                marginTop: "20px",
                color:
                  uploadMessage.includes(
                    "successfully"
                  )
                    ? "#22c55e"
                    : "#ef4444",
              }}
            >
              {uploadMessage}
            </p>
          )}

          {renderATSAnalysis()}

          {analysisResult && (
            <div
              style={{
                marginTop: "30px",
                padding: "25px",
                background:
                  "#111827",
                borderRadius:
                  "12px",
                width: "100%",
                maxWidth:
                  "800px",
                textAlign:
                  "left",
              }}
            >
              <h3>
                🤖 AI Career Analysis
              </h3>

              <h4>
                Resume Score
              </h4>

              <p
                style={{
                  fontSize:
                    "40px",
                  fontWeight:
                    "bold",
                }}
              >
                {analysisResult.score ??
                  "--"}
                /100
              </p>

              <h4>
                Skills Detected
              </h4>

              {analysisResult.skills
                ?.length ? (
                <ul>
                  {analysisResult.skills.map(
                    (skill) => (
                      <li key={skill}>
                        {skill}
                      </li>
                    )
                  )}
                </ul>
              ) : (
                <p>
                  No skills detected.
                </p>
              )}

              <h4>
                Recommended Career Paths
              </h4>

              {analysisResult
                .recommendedRoles
                ?.length ? (
                <ul>
                  {analysisResult.recommendedRoles.map(
                    (role) => (
                      <li key={role}>
                        {role}
                      </li>
                    )
                  )}
                </ul>
              ) : (
                <p>
                  No career
                  recommendations
                  available.
                </p>
              )}
            </div>
          )}

          {resumeText && (
            <div
              style={{
                marginTop: "25px",
                width: "100%",
                maxWidth:
                  "800px",
                textAlign:
                  "left",
              }}
            >
              <h3>
                Extracted Resume Text
              </h3>

              <div
                style={{
                  marginTop: "10px",
                  padding: "20px",
                  background:
                    "#111827",
                  borderRadius:
                    "10px",
                  maxHeight:
                    "300px",
                  overflowY:
                    "auto",
                  whiteSpace:
                    "pre-wrap",
                  color:
                    "#aeb7ca",
                  fontSize:
                    "12px",
                  lineHeight:
                    "1.6",
                }}
              >
                {resumeText}
              </div>
            </div>
          )}
        </section>
      );
    };

  /* =====================================================
     RESUME BUILDER DISPLAY
  ===================================================== */

  const renderResumeBuilder = () => {
    const inputStyle: CSSProperties = {
      width: '100%',
      padding: '11px 12px',
      borderRadius: '8px',
      border: '1px solid #374151',
      background: '#1f2937',
      color: 'white',
      outline: 'none',
      boxSizing: 'border-box',
    };

    const labelStyle: CSSProperties = {
      display: 'block',
      marginBottom: '6px',
      color: '#d1d5db',
      fontSize: '13px',
      fontWeight: 600,
    };

    const sectionStyle: CSSProperties = {
      marginTop: '18px',
      paddingTop: '14px',
      borderTop: '2px solid #111827',
    };

    return (
      <section className="placeholder" style={{ alignItems: 'stretch' }}>
        <div className="placeholder-icon" style={{ alignSelf: 'center' }}>📄</div>
        <h2 style={{ textAlign: 'center' }}>Resume Builder</h2>
        <p style={{ textAlign: 'center' }}>
          Create a clean, professional and ATS-friendly resume. Your preview updates instantly.
        </p>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'minmax(300px, 1fr) minmax(300px, 1fr)',
            gap: '20px',
            width: '100%',
            maxWidth: '1100px',
            margin: '20px auto 0',
            textAlign: 'left',
          }}
        >
          <div style={{ background: '#111827', padding: '22px', borderRadius: '14px' }}>
            <h3 style={{ marginTop: 0 }}>✍️ Resume Details</h3>
            
            <div
  style={{
    display: "flex",
    gap: "10px",
    flexWrap: "wrap",
    marginBottom: "18px",
  }}
>
  <button
    type="button"
    className="primary-btn"
    onClick={loadSampleResume}
>
  ✨ Load Sample Resume
</button>
<button
  type="button"
  className="primary-btn"
  onClick={generateAIResume}
>
  🤖 Generate AI Resume
</button>

<button
  type="button"
  onClick={clearResumeBuilder}
  style={{
    padding: "10px 16px",
    borderRadius: "10px",
    border: "1px solid #374151",
    background: "#1f2937",
    color: "#f3f4f6",
    cursor: "pointer",
    fontWeight: 600,
  }}
>
  🗑️ Clear All
</button>
</div>

            <div style={{ display: 'grid', gap: '12px' }}>
              {[
                ['name', 'Full Name', 'Your Name'],
                ['role', 'Target Role', 'AI Full Stack Engineer'],
                ['email', 'Email', 'you@example.com'],
                ['phone', 'Phone', '+91 9876543210'],
                ['location', 'Location', 'Bengaluru, India'],
                ['linkedin', 'LinkedIn', 'linkedin.com/in/yourname'],
                ['github', 'GitHub', 'github.com/yourname'],
              ].map(([field, label, placeholder]) => (
                <div key={field}>
                  <label style={labelStyle}>{label}</label>
                  <input
                    value={builder[field as keyof typeof builder]}
                    onChange={(e) => updateBuilder(field as keyof typeof builder, e.target.value)}
                    placeholder={placeholder}
                    style={inputStyle}
                  />
                </div>
              ))}
            </div>

            <div style={sectionStyle}>
              <label style={labelStyle}>Professional Summary</label>
              <textarea
                value={builder.summary}
                onChange={(e) => updateBuilder('summary', e.target.value)}
                placeholder="Write a 2–4 line summary focused on your target role, strengths and impact."
                rows={5}
                style={{ ...inputStyle, resize: 'vertical' }}
              />
            </div>

            <div style={sectionStyle}>
              <label style={labelStyle}>Technical Skills</label>
              <textarea
                value={builder.skills}
                onChange={(e) => updateBuilder('skills', e.target.value)}
                placeholder="Python, JavaScript, React, Node.js, SQL, Git, Machine Learning"
                rows={4}
                style={{ ...inputStyle, resize: 'vertical' }}
              />
            </div>

            <div style={sectionStyle}>
              <label style={labelStyle}>Education</label>
              <textarea
                value={builder.education}
                onChange={(e) => updateBuilder('education', e.target.value)}
                placeholder="B.E. Computer Science & Engineering — University — 2023–2027"
                rows={4}
                style={{ ...inputStyle, resize: 'vertical' }}
              />
            </div>

            <div style={sectionStyle}>
              <label style={labelStyle}>Experience / Internship</label>
              <textarea
                value={builder.experience}
                onChange={(e) => updateBuilder('experience', e.target.value)}
                placeholder="Company — Role — Dates\n• Achievement or responsibility\n• Technology used"
                rows={6}
                style={{ ...inputStyle, resize: 'vertical' }}
              />
            </div>

            <div style={sectionStyle}>
              <label style={labelStyle}>Projects</label>
              <textarea
                value={builder.projects}
                onChange={(e) => updateBuilder('projects', e.target.value)}
                placeholder="Project Name — Technologies\n• What you built\n• Result / impact"
                rows={6}
                style={{ ...inputStyle, resize: 'vertical' }}
              />
            </div>

            <div style={sectionStyle}>
              <label style={labelStyle}>Certifications / Achievements</label>
              <textarea
                value={builder.certifications}
                onChange={(e) => updateBuilder('certifications', e.target.value)}
                placeholder="Certification or achievement"
                rows={4}
                style={{ ...inputStyle, resize: 'vertical' }}
              />
            </div>

            <button
              type="button"
              className="primary-btn"
              style={{ marginTop: '18px' }}
              onClick={() => window.print()}
            >
              🖨️ Print / Save as PDF
            </button>
          </div>

          <div
            id="resume-preview"
            style={{
              background: 'white',
              color: '#111827',
              borderRadius: '4px',
              padding: '38px',
              minHeight: '900px',
              boxSizing: 'border-box',
              boxShadow: '0 10px 30px rgba(0,0,0,.25)',
              fontFamily: 'Arial, Helvetica, sans-serif',
            }}
          >
            <h1 style={{ margin: 0, fontSize: '30px', color: '#111827' }}>
              {builder.name || 'Your Name'}
            </h1>
            <h3 style={{ margin: '6px 0 10px', color: '#374151', fontWeight: 500 }}>
              {builder.role || 'AI Full Stack Engineer'}
            </h3>

            <div style={{ fontSize: '12px', color: '#4b5563', marginBottom: '18px', lineHeight: 1.7 }}>
              {[builder.email, builder.phone, builder.location, builder.linkedin, builder.github]
                .filter(Boolean)
                .join('  |  ') || 'Email | Phone | Location | LinkedIn | GitHub'}
            </div>

            {([
              ['SUMMARY', builder.summary],
              ['TECHNICAL SKILLS', builder.skills],
              ['EDUCATION', builder.education],
              ['EXPERIENCE', builder.experience],
              ['PROJECTS', builder.projects],
              ['CERTIFICATIONS & ACHIEVEMENTS', builder.certifications],
            ] as const).map(([title, value]) => (
              <div key={title} style={{ marginTop: '18px' }}>
                <h4 style={{ margin: '0 0 7px', paddingBottom: '4px', borderBottom: '1.5px solid #111827', fontSize: '13px', letterSpacing: '.5px' }}>
                  {title}
                </h4>
                <div style={{ fontSize: '12px', lineHeight: 1.65, whiteSpace: 'pre-wrap', color: '#374151' }}>
                  {value || 'Add your content here.'}
                </div>
              </div>
            ))}
          </div>
        </div>

        <p style={{ color: '#aeb7ca', fontSize: '12px', marginTop: '18px', textAlign: 'center' }}>
          Tip: only include skills and experience you genuinely have.
        </p>
      </section>
    );
  };

  /* =====================================================
     SKILL GAP
  ===================================================== */

  const renderSkillGap = () => {
    const requiredSkills = [
      "Machine Learning",
      "NumPy",
      "Pandas",
      "Scikit-learn",
      "SQL",
      "Statistics",
      "Deep Learning",
      "TensorFlow / PyTorch",
      "Data Science",
      "Data Analysis",
      "Flask",
      "Git & GitHub",
    ];

    const detectedSkills =
      (
        analysisResult?.skills ||
        []
      ).map((skill) =>
        skill.toLowerCase()
      );

    const skillsYouHave =
      requiredSkills.filter(
        (skill) => {
          const normalized =
            skill.toLowerCase();

          return detectedSkills.some(
            (detected) =>
              detected.includes(
                normalized
              ) ||
              normalized.includes(
                detected
              )
          );
        }
      );

    const skillGaps =
      requiredSkills.filter(
        (skill) =>
          !skillsYouHave.includes(
            skill
          )
      );

    const readiness =
      Math.round(
        (skillsYouHave.length /
          requiredSkills.length) *
          100
      );

    return (
      <section className="placeholder">
        <div className="placeholder-icon">
          🎯
        </div>

        <h2>
          Skill Gap Analysis
        </h2>

        {!analysisResult ? (
          <>
            <p>
              Analyze your resume first
              to identify your current
              skills and skill gaps.
            </p>

            <button
              type="button"
              className="primary-btn"
              onClick={
                goToResumeAnalyzer
              }
            >
              Analyze My Resume 🚀
            </button>
          </>
        ) : (
          <>
            <p>
              Based on your resume,
              we compared your skills
              with AI/ML Engineer
              requirements.
            </p>

            <div
              style={{
                width: "100%",
                maxWidth:
                  "700px",
                marginTop:
                  "25px",
                padding: "20px",
                background:
                  "#111827",
                borderRadius:
                  "12px",
                textAlign:
                  "left",
              }}
            >
              <h3>
                🎯 AI/ML Engineer Readiness
              </h3>

              <div
                style={{
                  fontSize:
                    "42px",
                  fontWeight:
                    "bold",
                }}
              >
                {readiness}%
              </div>

              <div
                style={{
                  width: "100%",
                  height: "10px",
                  background:
                    "#374151",
                  borderRadius:
                    "10px",
                  overflow:
                    "hidden",
                }}
              >
                <div
                  style={{
                    width:
                      `${readiness}%`,
                    height:
                      "100%",
                    background:
                      readiness >=
                      70
                        ? "#22c55e"
                        : readiness >=
                          40
                        ? "#f59e0b"
                        : "#ef4444",
                  }}
                />
              </div>

              <small
                style={{
                  color:
                    "#aeb7ca",
                }}
              >
                {skillsYouHave.length}{" "}
                of{" "}
                {
                  requiredSkills.length
                } core skills
                detected
              </small>
            </div>

            <div
              style={{
                width: "100%",
                maxWidth:
                  "700px",
                marginTop:
                  "20px",
                padding: "20px",
                background:
                  "#111827",
                borderRadius:
                  "12px",
                textAlign:
                  "left",
              }}
            >
              <h3>
                ✅ Skills You Have
              </h3>

              <div
                style={{
                  display:
                    "flex",
                  flexWrap:
                    "wrap",
                  gap: "8px",
                  marginTop:
                    "15px",
                }}
              >
                {analysisResult.skills?.map(
                  (skill) => (
                    <span
                      key={skill}
                      style={{
                        padding:
                          "8px 12px",
                        background:
                          "#064e3b",
                        color:
                          "#6ee7b7",
                        borderRadius:
                          "20px",
                        fontSize:
                          "13px",
                      }}
                    >
                      ✓ {skill}
                    </span>
                  )
                )}
              </div>
            </div>

            <div
              style={{
                width: "100%",
                maxWidth:
                  "700px",
                marginTop:
                  "20px",
                padding: "20px",
                background:
                  "#111827",
                borderRadius:
                  "12px",
                textAlign:
                  "left",
              }}
            >
              <h3>
                ⚠️ Skills You Need to Learn
              </h3>

              <div
                style={{
                  display:
                    "flex",
                  flexWrap:
                    "wrap",
                  gap: "8px",
                  marginTop:
                    "15px",
                }}
              >
                {skillGaps.map(
                  (skill) => (
                    <span
                      key={skill}
                      style={{
                        padding:
                          "8px 12px",
                        background:
                          "#3f1d1d",
                        color:
                          "#fca5a5",
                        borderRadius:
                          "20px",
                        fontSize:
                          "13px",
                      }}
                    >
                      + {skill}
                    </span>
                  )
                )}
              </div>
            </div>
          </>
        )}
      </section>
    );
  };

  /* =====================================================
     CAREER ROADMAP
  ===================================================== */

  const renderCareerRoadmap =
    () => {
      const detectedSkills =
        (
          analysisResult?.skills ||
          []
        ).map((skill) =>
          skill.toLowerCase()
        );

      const roadmap = [
        {
          title:
            "Python & Programming",
          skills: [
            "python",
            "java",
            "data structures",
            "algorithms",
          ],
          icon: "🐍",
          duration:
            "2–3 weeks",
          description:
            "Strengthen Python programming, OOP, data structures and algorithms.",
        },
        {
          title:
            "Data Analysis",
          skills: [
            "numpy",
            "pandas",
            "data analysis",
            "statistics",
          ],
          icon: "📊",
          duration:
            "2–3 weeks",
          description:
            "Learn NumPy, Pandas, statistics and practical data analysis.",
        },
        {
          title:
            "Machine Learning",
          skills: [
            "machine learning",
            "scikit-learn",
          ],
          icon: "🤖",
          duration:
            "4–6 weeks",
          description:
            "Learn regression, classification, clustering and model evaluation.",
        },
        {
          title:
            "Deep Learning & AI",
          skills: [
            "deep learning",
            "tensorflow",
            "pytorch",
            "artificial intelligence",
          ],
          icon: "🧠",
          duration:
            "4–6 weeks",
          description:
            "Learn neural networks, deep learning and modern AI techniques.",
        },
        {
          title:
            "AI Projects",
          skills: [
            "flask",
            "opencv",
            "nlp",
            "computer vision",
          ],
          icon: "🚀",
          duration:
            "3–5 weeks",
          description:
            "Build real-world AI projects and deploy models using APIs.",
        },
        {
          title:
            "Job Preparation",
          skills: [
            "git",
            "github",
            "sql",
          ],
          icon: "💼",
          duration:
            "2–3 weeks",
          description:
            "Prepare GitHub projects, SQL, DSA, interviews and your portfolio.",
        },
      ];

      const checkSkill = (
        skills: string[]
      ) =>
        skills.some(
          (required) =>
            detectedSkills.some(
              (detected) =>
                detected.includes(
                  required
                ) ||
                required.includes(
                  detected
                )
            )
        );

      const completedStages =
        roadmap.filter(
          (stage) =>
            checkSkill(
              stage.skills
            )
        ).length;

      const progress =
        Math.round(
          (completedStages /
            roadmap.length) *
            100
        );

      return (
        <section className="placeholder">
          <div className="placeholder-icon">
            🗺️
          </div>

          <h2>
            Career Roadmap
          </h2>

          {!analysisResult ? (
            <>
              <p>
                Analyze your resume first
                to generate your personalized
                AI/ML career roadmap.
              </p>

              <button
                type="button"
                className="primary-btn"
                onClick={
                  goToResumeAnalyzer
                }
              >
                Analyze My Resume 🚀
              </button>
            </>
          ) : (
            <>
              <p>
                Your personalized roadmap
                to become an AI/ML Engineer.
              </p>

              <div
                style={{
                  width: "100%",
                  maxWidth:
                    "750px",
                  marginTop:
                    "25px",
                  padding: "25px",
                  background:
                    "#111827",
                  borderRadius:
                    "12px",
                  textAlign:
                    "left",
                }}
              >
                <h3>
                  🎯 Career Progress
                </h3>

                <div
                  style={{
                    fontSize:
                      "42px",
                    fontWeight:
                      "bold",
                  }}
                >
                  {progress}%
                </div>

                <div
                  style={{
                    width: "100%",
                    height: "10px",
                    background:
                      "#374151",
                    borderRadius:
                      "10px",
                  }}
                >
                  <div
                    style={{
                      width:
                        `${progress}%`,
                      height:
                        "100%",
                      background:
                        progress >=
                        70
                          ? "#22c55e"
                          : progress >=
                            40
                          ? "#f59e0b"
                          : "#ef4444",
                      borderRadius:
                        "10px",
                    }}
                  />
                </div>
              </div>

              <div
                style={{
                  width: "100%",
                  maxWidth:
                    "750px",
                  marginTop:
                    "25px",
                  textAlign:
                    "left",
                }}
              >
                {roadmap.map(
                  (
                    stage,
                    index
                  ) => {
                    const completed =
                      checkSkill(
                        stage.skills
                      );

                    return (
                      <div
                        key={
                          stage.title
                        }
                        style={{
                          display:
                            "flex",
                          gap:
                            "15px",
                          marginBottom:
                            "18px",
                        }}
                      >
                        <div
                          style={{
                            minWidth:
                              "45px",
                            height:
                              "45px",
                            borderRadius:
                              "50%",
                            background:
                              completed
                                ? "#064e3b"
                                : "#1f2937",
                            display:
                              "flex",
                            alignItems:
                              "center",
                            justifyContent:
                              "center",
                            fontWeight:
                              "bold",
                          }}
                        >
                          {completed
                            ? "✓"
                            : index +
                              1}
                        </div>

                        <div
                          style={{
                            flex: 1,
                            padding:
                              "20px",
                            background:
                              "#111827",
                            borderRadius:
                              "12px",
                          }}
                        >
                          <h3
                            style={{
                              margin:
                                0,
                            }}
                          >
                            {
                              stage.icon
                            }{" "}
                            {
                              stage.title
                            }
                          </h3>

                          <p
                            style={{
                              color:
                                "#aeb7ca",
                              lineHeight:
                                "1.6",
                            }}
                          >
                            {
                              stage.description
                            }
                          </p>

                          <small>
                            ⏱️{" "}
                            {
                              stage.duration
                            }
                          </small>

                          <div
                            style={{
                              display:
                                "flex",
                              flexWrap:
                                "wrap",
                              gap:
                                "7px",
                              marginTop:
                                "12px",
                            }}
                          >
                            {stage.skills.map(
                              (
                                skill
                              ) => {
                                const has =
                                  detectedSkills.some(
                                    (
                                      detected
                                    ) =>
                                      detected.includes(
                                        skill
                                      ) ||
                                      skill.includes(
                                        detected
                                      )
                                  );

                                return (
                                  <span
                                    key={
                                      skill
                                    }
                                    style={{
                                      padding:
                                        "5px 9px",
                                      background:
                                        has
                                          ? "#064e3b"
                                          : "#3f1d1d",
                                      color:
                                        has
                                          ? "#6ee7b7"
                                          : "#fca5a5",
                                      borderRadius:
                                        "15px",
                                      fontSize:
                                        "12px",
                                    }}
                                  >
                                    {has
                                      ? "✓"
                                      : "+"}{" "}
                                    {
                                      skill
                                    }
                                  </span>
                                );
                              }
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  }
                )}
              </div>

              <button
                type="button"
                className="primary-btn"
                onClick={() =>
                  setActiveTab(
                    "Job Recommendations"
                  )
                }
              >
                Find Matching Jobs 💼
              </button>
            </>
          )}
        </section>
      );
    };

  /* =====================================================
     SEARCH JOBS
  ===================================================== */

  const searchJobs = (
    platform: string,
    role: string
  ) => {
    const query =
      encodeURIComponent(
        `${role} fresher India`
      );

    let url = "";

    if (
      platform === "linkedin"
    ) {
      url =
        `https://www.linkedin.com/jobs/search/?keywords=${query}`;
    }

    if (
      platform === "indeed"
    ) {
      url =
        `https://in.indeed.com/jobs?q=${query}`;
    }

    if (
      platform === "naukri"
    ) {
      url =
        `https://www.naukri.com/${encodeURIComponent(
          role
            .toLowerCase()
            .replace(/\s+/g, "-")
        )}-jobs`;
    }

    if (
      platform === "google"
    ) {
      url =
        `https://www.google.com/search?q=${query}+jobs`;
    }

    if (url) {
      window.open(
        url,
        "_blank"
      );
    }
  };

  /* =====================================================
     JOB RECOMMENDATIONS
  ===================================================== */

  const renderJobRecommendations =
    () => {
      const detectedSkills =
        (
          analysisResult?.skills ||
          []
        ).map((skill) =>
          skill.toLowerCase()
        );

      const jobs = [
        {
          title:
            "AI/ML Engineer",
          icon: "🤖",
          skills: [
            "python",
            "machine learning",
            "scikit-learn",
            "numpy",
            "pandas",
          ],
        },
        {
          title:
            "Machine Learning Engineer",
          icon: "🧠",
          skills: [
            "python",
            "machine learning",
            "deep learning",
            "tensorflow",
            "pytorch",
          ],
        },
        {
          title:
            "Data Scientist",
          icon: "📊",
          skills: [
            "python",
            "pandas",
            "numpy",
            "statistics",
            "data science",
            "sql",
          ],
        },
        {
          title:
            "AI Full Stack Engineer",
          icon: "💻",
          skills: [
            "python",
            "javascript",
            "react",
            "flask",
            "api",
            "git",
          ],
        },
        {
          title:
            "Computer Vision Engineer",
          icon: "👁️",
          skills: [
            "python",
            "opencv",
            "computer vision",
            "deep learning",
          ],
        },
        {
          title:
            "NLP Engineer",
          icon: "💬",
          skills: [
            "python",
            "nlp",
            "natural language processing",
            "machine learning",
            "deep learning",
          ],
        },
      ];

      const hasSkill = (
        skill: string
      ) =>
        detectedSkills.some(
          (detected) =>
            detected.includes(
              skill
            ) ||
            skill.includes(
              detected
            )
        );

      const calculateMatch = (
        skills: string[]
      ) => {
        const matched =
          skills.filter(
            hasSkill
          );

        return Math.round(
          (matched.length /
            skills.length) *
            100
        );
      };

      const sortedJobs =
        jobs
          .map((job) => ({
            ...job,
            match:
              calculateMatch(
                job.skills
              ),
          }))
          .sort(
            (a, b) =>
              b.match - a.match
          );

      return (
        <section className="placeholder">
          <div className="placeholder-icon">
            💼
          </div>

          <h2>
            Job Recommendations
          </h2>

          {!analysisResult ? (
            <>
              <p>
                Analyze your resume first
                to receive personalized job
                recommendations.
              </p>

              <button
                type="button"
                className="primary-btn"
                onClick={
                  goToResumeAnalyzer
                }
              >
                Analyze My Resume 🚀
              </button>
            </>
          ) : (
            <>
              <p>
                Jobs recommended based on
                your detected skills.
              </p>

              <div
                style={{
                  width: "100%",
                  maxWidth:
                    "800px",
                  marginTop:
                    "25px",
                }}
              >
                {sortedJobs.map(
                  (job) => {
                    const matchedSkills =
                      job.skills.filter(
                        hasSkill
                      );

                    const missingSkills =
                      job.skills.filter(
                        (skill) =>
                          !hasSkill(
                            skill
                          )
                      );

                    return (
                      <div
                        key={
                          job.title
                        }
                        style={{
                          background:
                            "#111827",
                          borderRadius:
                            "14px",
                          padding:
                            "22px",
                          marginBottom:
                            "18px",
                          textAlign:
                            "left",
                          border:
                            job.match >=
                            70
                              ? "1px solid #065f46"
                              : "1px solid #1f2937",
                        }}
                      >
                        <div
                          style={{
                            display:
                              "flex",
                            justifyContent:
                              "space-between",
                            alignItems:
                              "center",
                            gap:
                              "15px",
                          }}
                        >
                          <div>
                            <h3
                              style={{
                                margin:
                                  0,
                              }}
                            >
                              {
                                job.icon
                              }{" "}
                              {
                                job.title
                              }
                            </h3>

                            <small
                              style={{
                                color:
                                  "#aeb7ca",
                              }}
                            >
                              AI-powered
                              career
                              match
                            </small>
                          </div>

                          <strong
                            style={{
                              fontSize:
                                "26px",
                              color:
                                job.match >=
                                70
                                  ? "#22c55e"
                                  : job.match >=
                                    40
                                  ? "#f59e0b"
                                  : "#ef4444",
                            }}
                          >
                            {
                              job.match
                            }%
                          </strong>
                        </div>

                        <div
                          style={{
                            width:
                              "100%",
                            height:
                              "8px",
                            background:
                              "#374151",
                            borderRadius:
                              "10px",
                            marginTop:
                              "18px",
                          }}
                        >
                          <div
                            style={{
                              width:
                                `${job.match}%`,
                              height:
                                "100%",
                              background:
                                job.match >=
                                70
                                  ? "#22c55e"
                                  : job.match >=
                                    40
                                  ? "#f59e0b"
                                  : "#ef4444",
                              borderRadius:
                                "10px",
                            }}
                          />
                        </div>

                        <h4>
                          ✅ Matching Skills
                        </h4>

                        <div
                          style={{
                            display:
                              "flex",
                            flexWrap:
                              "wrap",
                            gap:
                              "7px",
                          }}
                        >
                          {matchedSkills.map(
                            (
                              skill
                            ) => (
                              <span
                                key={
                                  skill
                                }
                                style={{
                                  padding:
                                    "6px 10px",
                                  background:
                                    "#064e3b",
                                  color:
                                    "#6ee7b7",
                                  borderRadius:
                                    "20px",
                                  fontSize:
                                    "12px",
                                }}
                              >
                                ✓{" "}
                                {
                                  skill
                                }
                              </span>
                            )
                          )}
                        </div>

                        <h4>
                          📚 Skills to Improve
                        </h4>

                        <div
                          style={{
                            display:
                              "flex",
                            flexWrap:
                              "wrap",
                            gap:
                              "7px",
                          }}
                        >
                          {missingSkills.map(
                            (
                              skill
                            ) => (
                              <span
                                key={
                                  skill
                                }
                                style={{
                                  padding:
                                    "6px 10px",
                                  background:
                                    "#3f1d1d",
                                  color:
                                    "#fca5a5",
                                  borderRadius:
                                    "20px",
                                  fontSize:
                                    "12px",
                                }}
                              >
                                +{" "}
                                {
                                  skill
                                }
                              </span>
                            )
                          )}
                        </div>

                        {/* APPLICATION BUTTON */}

                        <button
                          type="button"
                          className="primary-btn"
                          style={{
                            marginTop:
                              "20px",
                          }}
                          onClick={() =>
                            addApplication(
                              job.title,
                              job.match,
                              "Career Intelligence"
                            )
                          }
                        >
                          ✅ Mark as Applied
                        </button>

                        {/* JOB SEARCH */}

                        <div
                          style={{
                            marginTop:
                              "20px",
                            paddingTop:
                              "18px",
                            borderTop:
                              "1px solid #1f2937",
                          }}
                        >
                          <h4>
                            🔎 Find{" "}
                            {
                              job.title
                            }{" "}
                            Jobs
                          </h4>

                          <div
                            style={{
                              display:
                                "flex",
                              flexWrap:
                                "wrap",
                              gap:
                                "10px",
                            }}
                          >
                            <button
                              type="button"
                              className="primary-btn"
                              onClick={() =>
                                searchJobs(
                                  "linkedin",
                                  job.title
                                )
                              }
                            >
                              💼 LinkedIn
                            </button>

                            <button
                              type="button"
                              className="primary-btn"
                              onClick={() =>
                                searchJobs(
                                  "indeed",
                                  job.title
                                )
                              }
                            >
                              🔎 Indeed
                            </button>

                            <button
                              type="button"
                              className="primary-btn"
                              onClick={() =>
                                searchJobs(
                                  "naukri",
                                  job.title
                                )
                              }
                            >
                              🇮🇳 Naukri
                            </button>

                            <button
                              type="button"
                              className="primary-btn"
                              onClick={() =>
                                searchJobs(
                                  "google",
                                  job.title
                                )
                              }
                            >
                              🌐 Google Jobs
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  }
                )}
              </div>

              <button
                type="button"
                className="primary-btn"
                onClick={() =>
                  setActiveTab(
                    "Application Tracker"
                  )
                }
              >
                📋 Open Application Tracker
              </button>
            </>
          )}
        </section>
      );
    };

  /* =====================================================
     APPLICATION TRACKER
  ===================================================== */

  const renderApplicationTracker =
    () => {
      const appliedCount =
        applications.filter(
          (app) =>
            app.status ===
            "Applied"
        ).length;

      const interviewCount =
        applications.filter(
          (app) =>
            app.status ===
            "Interview"
        ).length;

      const offerCount =
        applications.filter(
          (app) =>
            app.status ===
            "Offer"
        ).length;

      const rejectedCount =
        applications.filter(
          (app) =>
            app.status ===
            "Rejected"
        ).length;

      return (
        <section className="placeholder">
          <div className="placeholder-icon">
            📋
          </div>

          <h2>
            Application Tracker
          </h2>

          <p>
            Track your job applications,
            interviews and offers in one
            place.
          </p>

          {/* TRACKER STATS */}

          <div
            style={{
              width: "100%",
              maxWidth:
                "800px",
              display:
                "grid",
              gridTemplateColumns:
                "repeat(auto-fit,minmax(150px,1fr))",
              gap: "12px",
              marginTop:
                "25px",
            }}
          >
            {[
              [
                "APPLIED",
                appliedCount,
                "📤",
              ],
              [
                "INTERVIEWS",
                interviewCount,
                "🎤",
              ],
              [
                "OFFERS",
                offerCount,
                "🎉",
              ],
              [
                "REJECTED",
                rejectedCount,
                "❌",
              ],
            ].map(
              ([label, count, icon]) => (
                <div
                  key={label}
                  style={{
                    background:
                      "#111827",
                    padding:
                      "20px",
                    borderRadius:
                      "12px",
                  }}
                >
                  <div
                    style={{
                      fontSize:
                        "20px",
                    }}
                  >
                    {icon}
                  </div>

                  <small>
                    {label}
                  </small>

                  <h2
                    style={{
                      margin:
                        "5px 0 0",
                    }}
                  >
                    {count}
                  </h2>
                </div>
              )
            )}
          </div>

          {/* APPLICATION LIST */}

          <div
            style={{
              width: "100%",
              maxWidth:
                "800px",
              marginTop:
                "30px",
            }}
          >
            {applications.length ===
            0 ? (
              <div
                style={{
                  background:
                    "#111827",
                  padding:
                    "30px",
                  borderRadius:
                    "12px",
                }}
              >
                <h3>
                  No applications yet
                </h3>

                <p
                  style={{
                    color:
                      "#aeb7ca",
                  }}
                >
                  Go to Job
                  Recommendations
                  and mark a job as
                  applied.
                </p>

                <button
                  type="button"
                  className="primary-btn"
                  onClick={() =>
                    setActiveTab(
                      "Job Recommendations"
                    )
                  }
                >
                  💼 Find Jobs
                </button>
              </div>
            ) : (
              applications.map(
                (
                  application
                ) => (
                  <div
                    key={
                      application.id
                    }
                    style={{
                      background:
                        "#111827",
                      borderRadius:
                        "14px",
                      padding:
                        "22px",
                      marginBottom:
                        "15px",
                      textAlign:
                        "left",
                    }}
                  >
                    <div
                      style={{
                        display:
                          "flex",
                        justifyContent:
                          "space-between",
                        alignItems:
                          "center",
                        gap:
                          "15px",
                        flexWrap:
                          "wrap",
                      }}
                    >
                      <div>
                        <h3
                          style={{
                            margin:
                              0,
                          }}
                        >
                          💼{" "}
                          {
                            application.role
                          }
                        </h3>

                        <small
                          style={{
                            color:
                              "#aeb7ca",
                          }}
                        >
                          {
                            application.platform
                          }{" "}
                          •{" "}
                          {
                            application.date
                          }
                        </small>
                      </div>

                      <strong
                        style={{
                          fontSize:
                            "22px",
                          color:
                            application.match >=
                            70
                              ? "#22c55e"
                              : "#f59e0b",
                        }}
                      >
                        {
                          application.match
                        }%
                        <small
                          style={{
                            color:
                              "#aeb7ca",
                            marginLeft:
                              "5px",
                          }}
                        >
                          Match
                        </small>
                      </strong>
                    </div>

                    <div
                      style={{
                        marginTop:
                          "20px",
                      }}
                    >
                      <label>
                        Application Status
                      </label>

                      <select
                        value={
                          application.status
                        }
                        onChange={(
                          e
                        ) =>
                          updateApplicationStatus(
                            application.id,
                            e.target
                              .value as ApplicationStatus
                          )
                        }
                        style={{
                          display:
                            "block",
                          marginTop:
                            "8px",
                          padding:
                            "10px",
                          borderRadius:
                            "8px",
                          background:
                            "#1f2937",
                          color:
                            "white",
                          border:
                            "1px solid #374151",
                        }}
                      >
                        <option value="Saved">
                          Saved
                        </option>

                        <option value="Applied">
                          Applied
                        </option>

                        <option value="Interview">
                          Interview
                        </option>

                        <option value="Offer">
                          Offer 🎉
                        </option>

                        <option value="Rejected">
                          Rejected
                        </option>
                      </select>
                    </div>

                    <button
                      type="button"
                      style={{
                        marginTop:
                          "15px",
                        padding:
                          "9px 14px",
                        borderRadius:
                          "8px",
                        border:
                          "none",
                        cursor:
                          "pointer",
                        background:
                          "#3f1d1d",
                        color:
                          "#fca5a5",
                      }}
                      onClick={() =>
                        deleteApplication(
                          application.id
                        )
                      }
                    >
                      🗑️ Remove
                    </button>
                  </div>
                )
              )
            )}
          </div>
        </section>
      );
    };

  /* =====================================================
     MAIN RETURN
  ===================================================== */

  return (
    <div className="app">

      {/* SIDEBAR */}

      <aside className={`sidebar ${sidebarOpen ? "open" : ""}`}>

        <div className="logo">
          <div className="logo-icon">
            AI
          </div>

          <div>
            <h2>
              Career Intelligence
            </h2>

            <span>
              AI-POWERED PLATFORM
            </span>
          </div>
        </div>

        <nav>
          {menuItems.map(
            (item) => (
              <button
                type="button"
                key={item}
                className={`nav-item ${
                  activeTab === item
                    ? "active"
                    : ""
                }`}
                onClick={() => {
                  setActiveTab(item);
                  setSidebarOpen(false);
                }}
              >
                {item}
              </button>
            )
          )}
        </nav>

        <div className="sidebar-bottom">
          <p>
            AI Career Intelligence
          </p>

          <small>
            Build your future with AI
          </small>
        </div>

      </aside>

      {/* MAIN */}

      <main className="main">

        <button
          type="button"
          className="mobile-menu-btn"
          onClick={() => setSidebarOpen(true)}
          aria-label="Open menu"
        >
          ☰
        </button>

        {sidebarOpen && (
          <div
            className="sidebar-overlay"
            onClick={() => setSidebarOpen(false)}
            aria-hidden="true"
          />
        )}

        {activeTab ===
          "Dashboard" &&
          renderDashboard()}

        {activeTab ===
          "Resume Analyzer" &&
          renderResumeAnalyzer()}

        {activeTab ===
          "Resume Builder" &&
          renderResumeBuilder()}

        {activeTab ===
          "AI Resume Improvement" &&
          renderResumeImprovement()}

        {activeTab ===
          "Job Description Matcher" &&
          renderJDMatcher()}

        {activeTab ===
          "Advanced ATS Analyzer" &&
          renderAdvancedATS()}

        {activeTab ===
          "AI Mock Interview" &&
          renderMockInterview()}

        {activeTab ===
          "DSA Interview Practice" &&
          renderDSA()}

        {activeTab ===
          "Learning Recommendations" &&
          renderLearning()}

        {activeTab ===
          "Application Analytics" &&
          renderApplicationAnalytics()}

        {activeTab ===
          "Job Alerts" &&
          renderJobAlerts()}

        {activeTab ===
          "Skill Gap" &&
          renderSkillGap()}

        {activeTab ===
          "Career Roadmap" &&
          renderCareerRoadmap()}

        {activeTab ===
          "Job Recommendations" &&
          renderJobRecommendations()}

        {activeTab ===
          "Application Tracker" &&
          renderApplicationTracker()}

      </main>

    </div>
  );
}
export default App;

