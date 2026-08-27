const express = require("express");

const router = express.Router();

/*
==================================================
SKILL ALIASES
==================================================
*/

const skillAliases = {
  javascript: ["javascript", "js"],
  typescript: ["typescript", "ts"],
  react: ["react", "react.js", "reactjs"],
  nodejs: ["node.js", "nodejs", "node js"],
  express: ["express", "express.js"],
  python: ["python"],
  java: ["java"],
  cpp: ["c++", "cpp"],
  html: ["html", "html5"],
  css: ["css", "css3"],
  sql: ["sql", "mysql", "postgresql", "postgres"],
  mongodb: ["mongodb", "mongo db"],
  git: ["git"],
  github: ["github", "github.com"],
  docker: ["docker"],
  aws: ["aws", "amazon web services"],
  machineLearning: [
    "machine learning",
    "machine-learning",
    "ml",
  ],
  deepLearning: [
    "deep learning",
    "deep-learning",
  ],
  artificialIntelligence: [
    "artificial intelligence",
    "ai",
  ],
  dataScience: [
    "data science",
    "data scientist",
  ],
  dataAnalysis: [
    "data analysis",
    "data analytics",
  ],
  numpy: ["numpy"],
  pandas: ["pandas"],
  sklearn: [
    "scikit-learn",
    "sklearn",
  ],
  tensorflow: ["tensorflow"],
  pytorch: ["pytorch"],
  statistics: ["statistics", "statistical"],
  opencv: ["opencv", "open cv"],
  computerVision: [
    "computer vision",
  ],
  nlp: [
    "nlp",
    "natural language processing",
  ],
  llm: [
    "llm",
    "llms",
    "large language model",
    "large language models",
  ],
  generativeAI: [
    "generative ai",
    "gen ai",
    "genai",
  ],
  langchain: ["langchain"],
  flask: ["flask"],
  django: ["django"],
  restApi: [
    "rest api",
    "restful api",
    "rest services",
  ],
  api: ["api", "apis"],
  nextjs: [
    "next.js",
    "nextjs",
    "next js",
  ],
};

/*
==================================================
DETECT SKILLS
==================================================
*/

function detectSkills(text) {
  const resume = text.toLowerCase();

  const detected = [];

  Object.entries(skillAliases).forEach(
    ([skill, aliases]) => {
      const found = aliases.some(
        (alias) =>
          resume.includes(alias.toLowerCase())
      );

      if (found) {
        detected.push(skill);
      }
    }
  );

  return detected;
}

/*
==================================================
DISPLAY NAMES
==================================================
*/

const skillDisplayNames = {
  javascript: "JavaScript",
  typescript: "TypeScript",
  react: "React",
  nodejs: "Node.js",
  express: "Express",
  python: "Python",
  java: "Java",
  cpp: "C++",
  html: "HTML",
  css: "CSS",
  sql: "SQL",
  mongodb: "MongoDB",
  git: "Git",
  github: "GitHub",
  docker: "Docker",
  aws: "AWS",
  machineLearning: "Machine Learning",
  deepLearning: "Deep Learning",
  artificialIntelligence:
    "Artificial Intelligence",
  dataScience: "Data Science",
  dataAnalysis: "Data Analysis",
  numpy: "NumPy",
  pandas: "Pandas",
  sklearn: "Scikit-learn",
  tensorflow: "TensorFlow",
  pytorch: "PyTorch",
  statistics: "Statistics",
  opencv: "OpenCV",
  computerVision: "Computer Vision",
  nlp: "NLP",
  llm: "LLMs",
  generativeAI: "Generative AI",
  langchain: "LangChain",
  flask: "Flask",
  django: "Django",
  restApi: "REST API",
  api: "API",
  nextjs: "Next.js",
};

/*
==================================================
JOB DEFINITIONS
==================================================
*/

const jobs = [
  {
    title: "AI Full Stack Engineer",
    icon: "💻",
    skills: [
      "python",
      "javascript",
      "react",
      "nodejs",
      "restApi",
      "git",
      "artificialIntelligence",
    ],
  },

  {
    title: "AI/ML Engineer",
    icon: "🤖",
    skills: [
      "python",
      "machineLearning",
      "numpy",
      "pandas",
      "sklearn",
      "deepLearning",
      "artificialIntelligence",
    ],
  },

  {
    title: "Machine Learning Engineer",
    icon: "🧠",
    skills: [
      "python",
      "machineLearning",
      "numpy",
      "pandas",
      "sklearn",
      "deepLearning",
      "tensorflow",
      "pytorch",
    ],
  },

  {
    title: "Data Scientist",
    icon: "📊",
    skills: [
      "python",
      "numpy",
      "pandas",
      "statistics",
      "dataScience",
      "dataAnalysis",
      "sql",
      "machineLearning",
    ],
  },

  {
    title: "Full Stack Developer",
    icon: "🌐",
    skills: [
      "javascript",
      "react",
      "nodejs",
      "express",
      "sql",
      "mongodb",
      "git",
      "restApi",
    ],
  },

  {
    title: "Frontend Developer",
    icon: "🎨",
    skills: [
      "javascript",
      "react",
      "typescript",
      "html",
      "css",
      "git",
    ],
  },

  {
    title: "Backend Developer",
    icon: "⚙️",
    skills: [
      "nodejs",
      "express",
      "python",
      "java",
      "sql",
      "mongodb",
      "restApi",
      "git",
    ],
  },

  {
    title: "Computer Vision Engineer",
    icon: "👁️",
    skills: [
      "python",
      "opencv",
      "computerVision",
      "machineLearning",
      "deepLearning",
      "numpy",
    ],
  },

  {
    title: "NLP Engineer",
    icon: "💬",
    skills: [
      "python",
      "nlp",
      "machineLearning",
      "deepLearning",
      "llm",
      "artificialIntelligence",
    ],
  },
];

/*
==================================================
CALCULATE JOB MATCH
==================================================
*/

function calculateJobMatch(
  job,
  detectedSkills
) {
  const matchedSkills =
    job.skills.filter((skill) =>
      detectedSkills.includes(skill)
    );

  const missingSkills =
    job.skills.filter(
      (skill) =>
        !detectedSkills.includes(skill)
    );

  const match = Math.round(
    (matchedSkills.length /
      job.skills.length) *
      100
  );

  return {
    role: job.title,
    title: job.title,
    icon: job.icon,
    match,
    matchPercentage: match,
    requiredSkills: job.skills.map(
      (skill) =>
        skillDisplayNames[skill] ||
        skill
    ),
    matchingSkills: matchedSkills.map(
      (skill) =>
        skillDisplayNames[skill] ||
        skill
    ),
    matchedSkills: matchedSkills.map(
      (skill) =>
        skillDisplayNames[skill] ||
        skill
    ),
    missingSkills: missingSkills.map(
      (skill) =>
        skillDisplayNames[skill] ||
        skill
    ),
  };
}

/*
==================================================
RESUME SCORE
==================================================
*/

function calculateResumeScore(
  detectedSkills,
  resumeText
) {
  let score = 40;

  score += detectedSkills.length * 3;

  if (
    resumeText.includes("project")
  ) {
    score += 8;
  }

  if (
    resumeText.includes("experience") ||
    resumeText.includes("internship")
  ) {
    score += 8;
  }

  if (
    resumeText.includes("education")
  ) {
    score += 5;
  }

  if (
    resumeText.includes("github")
  ) {
    score += 3;
  }

  if (
    resumeText.includes("linkedin")
  ) {
    score += 3;
  }

  return Math.min(100, score);
}

/*
==================================================
ATS ANALYSIS
==================================================
*/

function calculateATS(resumeText) {
  const atsKeywords = [
    "react",
    "node.js",
    "nodejs",
    "python",
    "javascript",
    "typescript",
    "sql",
    "git",
    "github",
    "rest api",
    "mongodb",
    "machine learning",
    "artificial intelligence",
    "deep learning",
    "docker",
    "aws",
    "tensorflow",
    "pytorch",
    "opencv",
    "nlp",
    "llm",
    "generative ai",
  ];

  const matchedKeywords =
    atsKeywords.filter((keyword) =>
      resumeText.includes(keyword)
    );

  const missingKeywords =
    atsKeywords.filter(
      (keyword) =>
        !resumeText.includes(keyword)
    );

  const keywordMatch = Math.round(
    (matchedKeywords.length /
      atsKeywords.length) *
      100
  );

  const technicalSkills = Math.min(
    100,
    40 + matchedKeywords.length * 5
  );

  const projects =
    resumeText.includes("project")
      ? 90
      : 45;

  const experience =
    resumeText.includes("experience") ||
    resumeText.includes("internship")
      ? 85
      : 50;

  const education =
    resumeText.includes("education") ||
    resumeText.includes("bachelor") ||
    resumeText.includes("degree")
      ? 90
      : 60;

  const formatting =
    resumeText.length > 1000
      ? 90
      : resumeText.length > 500
      ? 80
      : 60;

  const atsScore = Math.round(
    keywordMatch * 0.3 +
      technicalSkills * 0.25 +
      projects * 0.15 +
      experience * 0.15 +
      education * 0.1 +
      formatting * 0.05
  );

  const issues = [];
  const suggestions = [];

  if (
    missingKeywords.length > 0
  ) {
    issues.push(
      "Some relevant technical keywords are missing."
    );

    suggestions.push(
      "Add relevant technologies only if you genuinely have those skills."
    );
  }

  if (!resumeText.includes("project")) {
    issues.push(
      "Projects section is missing."
    );

    suggestions.push(
      "Add 2–3 strong technical projects."
    );
  }

  if (
    !resumeText.includes("experience") &&
    !resumeText.includes("internship")
  ) {
    issues.push(
      "Experience or internship section is missing."
    );
  }

  if (!resumeText.includes("github")) {
    suggestions.push(
      "Add your GitHub profile."
    );
  }

  if (!resumeText.includes("linkedin")) {
    suggestions.push(
      "Add your LinkedIn profile."
    );
  }

  suggestions.push(
    "Use measurable achievements in project and experience descriptions."
  );

  return {
    score: atsScore,
    keywordMatch,
    technicalSkills,
    projects,
    experience,
    education,
    formatting,
    matchedKeywords,
    missingKeywords,
    issues,
    suggestions,
  };
}

/*
==================================================
MAIN ANALYSIS API
==================================================
*/

router.post(
  "/analyze",
  async (req, res) => {
    try {
      const { text } = req.body;

      if (!text) {
        return res.status(400).json({
          success: false,
          message:
            "Resume text is required.",
        });
      }

      const resumeText =
        String(text).toLowerCase();

      /*
      ------------------------------------------
      SKILLS
      ------------------------------------------
      */

      const detectedSkillKeys =
        detectSkills(resumeText);

      const detectedSkills =
        detectedSkillKeys.map(
          (skill) =>
            skillDisplayNames[skill] ||
            skill
        );

      /*
      ------------------------------------------
      RESUME SCORE
      ------------------------------------------
      */

      const score =
        calculateResumeScore(
          detectedSkillKeys,
          resumeText
        );

      /*
      ------------------------------------------
      CAREER ROLES
      ------------------------------------------
      */

      const calculatedJobs =
        jobs
          .map((job) =>
            calculateJobMatch(
              job,
              detectedSkillKeys
            )
          )
          .sort(
            (a, b) =>
              b.match - a.match
          );

      const recommendedRoles =
        calculatedJobs
          .slice(0, 4)
          .map(
            (job) => job.title
          );

      /*
      ------------------------------------------
      SKILL GAP
      ------------------------------------------
      */

      const importantSkills = [
        "python",
        "javascript",
        "react",
        "nodejs",
        "sql",
        "git",
        "github",
        "machineLearning",
        "deepLearning",
        "artificialIntelligence",
        "numpy",
        "pandas",
        "sklearn",
        "docker",
        "aws",
      ];

      const skillGap =
        importantSkills
          .filter(
            (skill) =>
              !detectedSkillKeys.includes(
                skill
              )
          )
          .map(
            (skill) =>
              skillDisplayNames[skill] ||
              skill
          );

      /*
      ------------------------------------------
      CAREER ROADMAP
      ------------------------------------------
      */

      const careerRoadmap = [
        {
          step: 1,
          title:
            "Programming Foundations",
          skills: [
            "Python",
            "JavaScript",
            "Git",
            "DSA",
          ],
        },

        {
          step: 2,
          title:
            "Full Stack Development",
          skills: [
            "React",
            "Node.js",
            "Express",
            "SQL",
            "REST API",
          ],
        },

        {
          step: 3,
          title:
            "Data & Machine Learning",
          skills: [
            "NumPy",
            "Pandas",
            "Scikit-learn",
            "Statistics",
            "Machine Learning",
          ],
        },

        {
          step: 4,
          title:
            "Advanced AI",
          skills: [
            "Deep Learning",
            "TensorFlow",
            "PyTorch",
            "LLMs",
            "Generative AI",
          ],
        },

        {
          step: 5,
          title:
            "Build Major Projects",
          skills: [
            "AI Full Stack Projects",
            "Computer Vision",
            "NLP",
            "AI APIs",
          ],
        },

        {
          step: 6,
          title:
            "Job Preparation",
          skills: [
            "DSA",
            "SQL",
            "System Design",
            "GitHub",
            "Interview Preparation",
          ],
        },
      ];

      /*
      ------------------------------------------
      ATS
      ------------------------------------------
      */

      const atsAnalysis =
        calculateATS(resumeText);

      /*
      ------------------------------------------
      FINAL RESPONSE
      ------------------------------------------
      */

      res.json({
        success: true,

        score,

        skills: detectedSkills,

        recommendedRoles,

        skillGap,

        careerRoadmap,

        jobRecommendations:
          calculatedJobs,

        atsAnalysis,

        profile: {
          detectedSkillsCount:
            detectedSkills.length,

          topCareer:
            recommendedRoles[0] ||
            "Full Stack Developer",

          topJobMatch:
            calculatedJobs[0]
              ?.match || 0,
        },
      });
    } catch (error) {
      console.error(
        "Analysis error:",
        error
      );

      res.status(500).json({
        success: false,
        message:
          "Could not analyze resume.",
      });
    }
  }
);

module.exports = router;