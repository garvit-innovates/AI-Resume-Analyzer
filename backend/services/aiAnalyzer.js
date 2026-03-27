const pdfParse = require("pdf-parse");

const ROLE_KEYWORDS = {
  general: [
    "leadership",
    "communication",
    "analytics",
    "project management",
    "problem solving",
    "collaboration",
    "stakeholder",
    "optimization",
  ],
  "frontend developer": [
    "react",
    "javascript",
    "typescript",
    "tailwind",
    "redux",
    "responsive",
    "ui",
    "api",
  ],
  "backend developer": [
    "node.js",
    "express",
    "mongodb",
    "sql",
    "api",
    "microservices",
    "authentication",
    "performance",
  ],
  "full stack developer": [
    "react",
    "node.js",
    "express",
    "mongodb",
    "rest api",
    "javascript",
    "deployment",
    "testing",
  ],
  "data analyst": [
    "sql",
    "python",
    "excel",
    "power bi",
    "tableau",
    "dashboards",
    "analysis",
    "statistics",
  ],
  "product manager": [
    "roadmap",
    "stakeholders",
    "metrics",
    "experiments",
    "research",
    "launch",
    "strategy",
    "prioritization",
  ],
};

const COMMON_SKILLS = [
  "react",
  "node.js",
  "express",
  "mongodb",
  "javascript",
  "typescript",
  "python",
  "sql",
  "aws",
  "docker",
  "git",
  "rest api",
  "graphql",
  "tailwind",
  "next.js",
  "redux",
  "figma",
  "excel",
  "power bi",
  "tableau",
  "firebase",
  "testing",
  "jest",
  "cypress",
  "machine learning",
];

const ACTION_VERBS = [
  "built",
  "led",
  "launched",
  "created",
  "optimized",
  "designed",
  "delivered",
  "improved",
  "developed",
  "implemented",
  "scaled",
  "automated",
  "reduced",
  "increased",
  "owned",
  "managed",
];

const SECTION_PATTERNS = {
  contact: /(contact|profile|summary|about)/i,
  skills: /(skills|tech stack|technical skills|core competencies)/i,
  experience: /(experience|employment|work history|professional experience)/i,
  education: /(education|academic|qualification)/i,
  projects: /(projects|project experience|case studies)/i,
};

function normalizeWhitespace(value = "") {
  return value.replace(/\r/g, "").replace(/\t/g, " ").replace(/[ ]{2,}/g, " ").trim();
}

function toTitleCase(value = "") {
  return value
    .split(" ")
    .filter(Boolean)
    .map((part) => part[0].toUpperCase() + part.slice(1))
    .join(" ");
}

function clampScore(value) {
  return Math.max(0, Math.min(100, Math.round(value)));
}

function getStatus(score) {
  if (score >= 80) return "Good";
  if (score >= 55) return "Improve";
  return "Critical";
}

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function findSectionBlock(text, headingPattern) {
  const lines = text.split("\n");
  const startIndex = lines.findIndex((line) => headingPattern.test(line.trim()));
  if (startIndex === -1) return "";

  const block = [];
  for (let index = startIndex + 1; index < lines.length; index += 1) {
    const current = lines[index].trim();
    const isNextHeading = Object.values(SECTION_PATTERNS).some((pattern) => pattern.test(current));
    if (isNextHeading && block.length) break;
    block.push(lines[index]);
  }

  return normalizeWhitespace(block.join("\n"));
}

function findMatches(text, items) {
  const lower = text.toLowerCase();
  return items.filter((item) => lower.includes(item.toLowerCase()));
}

function findMissing(text, items) {
  const lower = text.toLowerCase();
  return items.filter((item) => !lower.includes(item.toLowerCase()));
}

function detectSkills(text) {
  return COMMON_SKILLS.filter((skill) => new RegExp(`\\b${escapeRegExp(skill)}\\b`, "i").test(text));
}

function getRoleKeywords(role) {
  const normalizedRole = (role || "general").toLowerCase();
  return ROLE_KEYWORDS[normalizedRole] || ROLE_KEYWORDS.general;
}

async function extractText(file) {
  if (!file) {
    throw new Error("Resume file is required.");
  }

  if (file.mimetype === "application/pdf") {
    const parsed = await pdfParse(file.buffer);
    return normalizeWhitespace(parsed.text);
  }

  if (
    file.mimetype === "application/vnd.openxmlformats-officedocument.wordprocessingml.document" ||
    file.originalname.toLowerCase().endsWith(".docx")
  ) {
    try {
      const mammoth = require("mammoth");
      const { value } = await mammoth.extractRawText({ buffer: file.buffer });
      return normalizeWhitespace(value);
    } catch (error) {
      throw new Error("DOCX parsing needs the mammoth package installed.");
    }
  }

  if (file.mimetype === "text/plain" || file.originalname.toLowerCase().endsWith(".txt")) {
    return normalizeWhitespace(file.buffer.toString("utf-8"));
  }

  throw new Error("Only PDF, DOCX, and TXT resumes are supported.");
}

function calculateATSScore(input) {
  const {
    keywordScore,
    experienceScore,
    skillsScore,
    projectsScore,
    formattingScore,
  } = input;

  return clampScore(
    keywordScore * 0.3 +
      experienceScore * 0.2 +
      skillsScore * 0.2 +
      projectsScore * 0.15 +
      formattingScore * 0.15
  );
}

function analyzeKeywords(text, role) {
  const targetKeywords = getRoleKeywords(role);
  const matchedKeywords = findMatches(text, targetKeywords);
  const missingKeywords = findMissing(text, targetKeywords);
  const coverage = targetKeywords.length
    ? Math.round((matchedKeywords.length / targetKeywords.length) * 100)
    : 0;
  const score = clampScore(coverage);
  const issues = [];
  const suggestions = [];

  if (missingKeywords.length) {
    issues.push(`Important role keywords are missing: ${missingKeywords.slice(0, 5).join(", ")}.`);
    suggestions.push("Mirror the language used in the target job description inside skills, experience, and projects.");
  }

  if (matchedKeywords.length < 4) {
    suggestions.push("Add 2-3 more role-aligned keywords naturally into impact bullets.");
  }

  return {
    score,
    matchedKeywords,
    missingKeywords,
    coverage,
    issues,
    suggestions,
  };
}

function analyzeSections(text, role) {
  const lower = text.toLowerCase();
  const skillsBlock = findSectionBlock(text, SECTION_PATTERNS.skills);
  const experienceBlock = findSectionBlock(text, SECTION_PATTERNS.experience);
  const educationBlock = findSectionBlock(text, SECTION_PATTERNS.education);
  const projectsBlock = findSectionBlock(text, SECTION_PATTERNS.projects);

  const email = text.match(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i)?.[0] || "";
  const phone = text.match(/(?:\+?\d{1,3}[-.\s]?)?(?:\(?\d{3}\)?[-.\s]?)\d{3}[-.\s]?\d{4}/)?.[0] || "";
  const linkedin = text.match(/linkedin\.com\/[^\s]+/i)?.[0] || "";
  const portfolio = text.match(/(?:github\.com|portfolio|behance\.net|dribbble\.com|https?:\/\/[^\s]+)/i)?.[0] || "";
  const nameLine = text.split("\n").map((line) => line.trim()).find(Boolean) || "Candidate";
  const candidateName = toTitleCase(nameLine.replace(/[^a-zA-Z\s]/g, " ").trim()) || "Candidate";

  const presentSections = Object.entries(SECTION_PATTERNS)
    .filter(([_, pattern]) => pattern.test(lower))
    .map(([key]) => key);

  const skillsFound = detectSkills(`${skillsBlock}\n${text}`);
  const roleKeywords = getRoleKeywords(role);
  const missingSkills = roleKeywords.filter((skill) => !skillsFound.includes(skill));
  const metricsCount = (experienceBlock.match(/\d+%|\d+x|\$\d+|\d+\s?(users|clients|days|months|years|projects)/gi) || []).length;
  const bulletCount = (experienceBlock.match(/^[\-\u2022*]/gm) || []).length;
  const actionVerbMatches = findMatches(experienceBlock, ACTION_VERBS);
  const projectsMetrics = (projectsBlock.match(/\d+%|\d+x|\$\d+|\d+\s?(users|clients|days|months|years|projects)/gi) || []).length;

  const contactScore = clampScore((email ? 30 : 0) + (phone ? 25 : 0) + (linkedin ? 25 : 0) + (portfolio ? 20 : 0));
  const skillsScore = clampScore(Math.min(100, skillsFound.length * 9 + (skillsBlock ? 18 : 0) - missingSkills.length * 4));
  const experienceScore = clampScore(
    (experienceBlock ? 38 : 0) +
      Math.min(20, metricsCount * 6) +
      Math.min(18, bulletCount * 2) +
      Math.min(16, actionVerbMatches.length * 3)
  );
  const educationScore = clampScore((educationBlock ? 65 : 0) + (/(bachelor|master|b\.tech|m\.tech|mba|degree)/i.test(educationBlock) ? 20 : 0));
  const projectsScore = clampScore((projectsBlock ? 45 : 0) + Math.min(25, projectsMetrics * 8) + Math.min(20, findMatches(projectsBlock, ACTION_VERBS).length * 4));
  const formattingScore = clampScore(
    35 +
      (bulletCount >= 3 ? 20 : 0) +
      (text.length < 4500 ? 10 : -10) +
      (/\|/.test(text) ? -12 : 0) +
      (/[^\x00-\x7F]/.test(text) ? -4 : 0) +
      (presentSections.length >= 4 ? 20 : 0)
  );

  return {
    contactScore,
    skillsScore,
    experienceScore,
    educationScore,
    projectsScore,
    formattingScore,
    candidateName,
    email,
    phone,
    linkedin,
    portfolio,
    presentSections,
    skillsFound,
    missingSkills,
    metricsCount,
    bulletCount,
    actionVerbMatches,
    projectsMetrics,
    educationBlock,
    experienceBlock,
    projectsBlock,
    skillsBlock,
  };
}

async function generateSuggestions(text, context) {
  const fallback = {
    experience: [
      context.metricsCount
        ? "Lead with business outcomes before tools in each experience bullet."
        : "Add metrics like percentage growth, revenue impact, time saved, or volume handled.",
      "Start bullets with strong action verbs and keep each one focused on one achievement.",
      "Show scope, ownership, and collaboration with teams or stakeholders.",
    ],
    skills: [
      "Cluster skills into groups such as languages, frameworks, cloud, and tools.",
      "Move the most role-relevant skills closer to the top of the resume.",
      "Match terminology to the job description so ATS systems read stronger alignment.",
    ],
    rewrite: [
      "Before: Responsible for developing web applications.",
      "After: Built and shipped responsive MERN applications that improved user task completion and reduced release time.",
      "Before: Worked on multiple team projects.",
      "After: Collaborated with a 5-person team to deliver product features, resolve defects, and improve release quality.",
    ],
  };

  const apiKey = process.env.OPENAI_API_KEY || process.env.OPENROUTER_API_KEY;

  if (!apiKey) {
    return fallback;
  }

  try {
    const apiUrl =
      process.env.OPENAI_API_URL ||
      process.env.OPENROUTER_API_URL ||
      (process.env.OPENROUTER_API_KEY ? "https://openrouter.ai/api/v1/chat/completions" : "https://api.openai.com/v1/chat/completions");
    const model =
      process.env.OPENAI_MODEL ||
      process.env.OPENROUTER_MODEL ||
      (process.env.OPENROUTER_API_KEY ? "openai/gpt-4o-mini" : "gpt-4o-mini");
    const headers = {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    };

    if (process.env.OPENROUTER_API_KEY) {
      headers["HTTP-Referer"] = process.env.OPENROUTER_SITE_URL || "http://localhost:5000";
      headers["X-Title"] = process.env.OPENROUTER_APP_NAME || "ResumeX.ai";
    }

    const response = await fetch(apiUrl, {
      method: "POST",
      headers,
      body: JSON.stringify({
        model,
        temperature: 0.4,
        messages: [
          {
            role: "system",
            content: "You are an expert resume coach. Return only valid JSON with arrays of plain strings.",
          },
          {
            role: "user",
            content: JSON.stringify({
              role: context.role,
              request: "Return JSON with keys experience, skills, rewrite. Each key should be an array of exactly 3 concise suggestions.",
              resume: text.slice(0, 8000),
            }),
          },
        ],
      }),
    });

    if (!response.ok) {
      return fallback;
    }

    const payload = await response.json();
    const raw = payload.choices?.[0]?.message?.content || "{}";
    const parsed = JSON.parse(raw.match(/\{[\s\S]*\}/)?.[0] || "{}");

    return {
      experience: Array.isArray(parsed.experience) && parsed.experience.length ? parsed.experience.slice(0, 3) : fallback.experience,
      skills: Array.isArray(parsed.skills) && parsed.skills.length ? parsed.skills.slice(0, 3) : fallback.skills,
      rewrite: Array.isArray(parsed.rewrite) && parsed.rewrite.length ? parsed.rewrite.slice(0, 3) : fallback.rewrite,
    };
  } catch (error) {
    return fallback;
  }
}

function buildSection(title, score, summary, issues, suggestions, before, after) {
  return {
    title,
    score: clampScore(score),
    status: getStatus(score),
    summary,
    issues: issues.filter(Boolean),
    suggestions: suggestions.filter(Boolean),
    before,
    after,
  };
}

async function analyzeResume(text, role = "General") {
  const normalizedText = normalizeWhitespace(text);
  const keywordData = analyzeKeywords(normalizedText, role);
  const sectionData = analyzeSections(normalizedText, role);
  const overallScore = calculateATSScore({
    keywordScore: keywordData.score,
    experienceScore: sectionData.experienceScore,
    skillsScore: sectionData.skillsScore,
    projectsScore: sectionData.projectsScore,
    formattingScore: sectionData.formattingScore,
  });
  const aiSuggestions = await generateSuggestions(normalizedText, {
    role,
    metricsCount: sectionData.metricsCount,
  });

  const smartWarnings = [];
  if (!sectionData.metricsCount) smartWarnings.push("No measurable achievements detected in experience bullets.");
  if (!sectionData.linkedin) smartWarnings.push("LinkedIn profile is missing, which can reduce recruiter trust.");
  if (sectionData.projectsScore < 45) smartWarnings.push("Project section is weak or missing for technical hiring flows.");
  if (sectionData.formattingScore < 60) smartWarnings.push("Formatting may confuse ATS parsing because of section structure or density.");

  const strengths = [];
  const weaknesses = [];

  if (keywordData.score >= 70) strengths.push("Good alignment with role-specific keywords.");
  else weaknesses.push("Keyword coverage is below competitive ATS thresholds.");

  if (sectionData.metricsCount >= 2) strengths.push("Experience includes measurable business or product impact.");
  else weaknesses.push("Experience bullets need clearer metrics and scope.");

  if (sectionData.skillsFound.length >= 6) strengths.push("Technical skill inventory is broad enough for screening.");
  else weaknesses.push("Skills section needs more role-relevant tooling and platforms.");

  if (sectionData.contactScore >= 80) strengths.push("Contact section is recruiter-friendly and complete.");
  else weaknesses.push("Contact details are incomplete or missing key professional links.");

  const summary = `Your resume scores ${overallScore}/100 for ${role}. It shows ${strengths.length} strong signals, but the biggest gains will come from improving keywords, quantified achievements, and section completeness.`;

  const sections = {
    overview: buildSection("ATS Score Overview", overallScore, "Overall ATS readiness based on keyword coverage, impact, skills, projects, and formatting.", overallScore < 75 ? ["The resume is not yet optimized strongly enough for automated screening."] : [], ["Tailor each version of the resume to a specific target role before applying."], "Generic summary with broad responsibilities.", "Role-specific summary with keywords, seniority, measurable wins, and tools."),
    contactDetails: buildSection("Contact Details", sectionData.contactScore, "Checks for recruiter-ready identity, phone, email, LinkedIn, and portfolio presence.", [
      !sectionData.email && "Professional email is missing.",
      !sectionData.phone && "Phone number is missing.",
      !sectionData.linkedin && "LinkedIn URL is missing.",
      !sectionData.portfolio && "Portfolio or proof-of-work link is missing.",
    ], ["Keep contact details on one clean line near the top of the resume.", "Use a custom LinkedIn slug and a portfolio or GitHub link if relevant."], "Email only, no LinkedIn or portfolio proof.", "Email | Phone | LinkedIn | GitHub/Portfolio presented clearly in the header."),
    skills: buildSection("Skills Analysis", sectionData.skillsScore, `Detected ${sectionData.skillsFound.length} recognized skills with ${sectionData.missingSkills.length} notable gaps for ${role}.`, [
      !sectionData.skillsBlock && "Dedicated skills section is missing or hard to parse.",
      sectionData.missingSkills.length > 0 && `Missing role skills: ${sectionData.missingSkills.slice(0, 6).join(", ")}.`,
    ], ["Group skills into Languages, Frameworks, Databases, Cloud, and Tools.", ...aiSuggestions.skills.slice(0, 2)], "Skills: Java, coding, teamwork.", `Skills: ${sectionData.skillsFound.concat(sectionData.missingSkills.slice(0, 3)).join(", ")}`),
    experience: buildSection("Experience Analysis", sectionData.experienceScore, `Experience section contains ${sectionData.bulletCount} bullet-style achievements and ${sectionData.metricsCount} measurable impact signals.`, [
      !sectionData.experienceBlock && "Experience section is missing or not labeled clearly.",
      !sectionData.metricsCount && "No metrics were found in experience bullets.",
      sectionData.actionVerbMatches.length < 3 && "Bullets do not consistently start with strong action verbs.",
    ], ["Lead each bullet with action + scope + measurable result.", ...aiSuggestions.experience.slice(0, 2)], "Worked on APIs and collaborated with the team.", "Built REST APIs used by 50K+ users, cut response time by 32%, and partnered with product/design to ship on schedule."),
    education: buildSection("Education", sectionData.educationScore, "Looks for degree clarity, institutions, and educational relevance.", [
      !sectionData.educationBlock && "Education section is missing.",
      sectionData.educationBlock && !/(bachelor|master|b\.tech|m\.tech|mba|degree)/i.test(sectionData.educationBlock) && "Degree name is not clearly stated.",
    ], ["Include degree, institution, graduation date, and notable academic achievements if early-career.", "Move education lower if you already have strong professional experience."], "B.Tech completed from a good college.", "B.Tech in Computer Science, ABC University, 2024 | GPA 8.7 | Relevant coursework: Data Structures, DBMS."),
    projects: buildSection("Projects", sectionData.projectsScore, "Evaluates whether projects show technical depth, ownership, and outcomes.", [
      !sectionData.projectsBlock && "Projects section is missing.",
      sectionData.projectsBlock && !sectionData.projectsMetrics && "Project bullets do not include measurable outcomes.",
    ], ["Add project impact, stack, architecture decisions, and user scale where possible.", aiSuggestions.rewrite[1]], "Built a chat app using MERN stack.", "Built a MERN chat platform with WebSocket messaging, JWT auth, and 99.9% message delivery across 1,200+ test users."),
    keywordOptimization: buildSection("Keyword Optimization", keywordData.score, `${keywordData.matchedKeywords.length} of ${getRoleKeywords(role).length} core keywords were detected.`, keywordData.issues, keywordData.suggestions, "Used generic terms like development and management.", `Included role-matched terms such as ${keywordData.matchedKeywords.slice(0, 5).join(", ")} in summary, skills, and projects.`),
    formattingPresentation: buildSection("Formatting & Presentation", sectionData.formattingScore, "Measures ATS readability using bullet structure, section labels, density, and simple formatting.", [
      sectionData.bulletCount < 3 && "There are too few bullet points for easy ATS parsing.",
      /\|/.test(normalizedText) && "Table-like separators can break ATS extraction.",
      normalizedText.length > 4500 && "Resume may be too dense for a one-page or concise two-page format.",
    ], ["Use clean section headings, standard fonts, and left-aligned content.", "Avoid text boxes, heavy icons, or multi-column layout in ATS versions."], "Two-column layout with dense paragraphs and decorative separators.", "Single-column layout with clear headings, compact bullets, and strong whitespace."),
  };

  return {
    overallScore,
    sections,
    strengths,
    weaknesses,
    suggestions: [
      "Tailor your summary to the exact role you are targeting.",
      "Increase keyword density in skills, experience, and project bullets without stuffing.",
      "Quantify outcomes with percentages, revenue, speed, scale, or customer impact.",
      "Improve project depth with stack, architecture choices, and measurable outcomes.",
    ],
    aiSuggestions,
    smartWarnings,
    visualInsights: {
      sectionScores: [
        { name: "Contact", score: sectionData.contactScore },
        { name: "Skills", score: sectionData.skillsScore },
        { name: "Experience", score: sectionData.experienceScore },
        { name: "Education", score: sectionData.educationScore },
        { name: "Projects", score: sectionData.projectsScore },
        { name: "Keywords", score: keywordData.score },
        { name: "Formatting", score: sectionData.formattingScore },
      ],
      keywordMatch: {
        matched: keywordData.matchedKeywords.length,
        missing: keywordData.missingKeywords.length,
        coverage: keywordData.coverage,
      },
      skillsMatch: getRoleKeywords(role).map((skill) => ({
        name: skill,
        score: sectionData.skillsFound.includes(skill) ? 100 : 30,
        matched: sectionData.skillsFound.includes(skill),
      })),
    },
    extractedData: {
      name: sectionData.candidateName,
      email: sectionData.email,
      phone: sectionData.phone,
      linkedin: sectionData.linkedin,
      portfolio: sectionData.portfolio,
      skills: sectionData.skillsFound,
      matchedKeywords: keywordData.matchedKeywords,
      missingKeywords: keywordData.missingKeywords,
      missingSkills: sectionData.missingSkills,
      experienceYears: normalizedText.match(/(\d+)\+?\s+years?/i)?.[0] || "Not clearly stated",
      educationHighlights: sectionData.educationBlock ? sectionData.educationBlock.split(/(?<=[.])\s+/).slice(0, 3) : [],
      projectHighlights: sectionData.projectsBlock ? sectionData.projectsBlock.split(/(?<=[.])\s+/).slice(0, 3) : [],
      sectionPresence: sectionData.presentSections,
    },
    summary,
  };
}

module.exports = {
  extractText,
  calculateATSScore,
  analyzeKeywords,
  analyzeSections,
  generateSuggestions,
  analyzeResume,
};
