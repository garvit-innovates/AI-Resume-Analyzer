const mongoose = require("mongoose");

const sectionSchema = new mongoose.Schema(
  {
    title: String,
    score: Number,
    status: String,
    summary: String,
    issues: [String],
    suggestions: [String],
    before: String,
    after: String,
  },
  { _id: false }
);

const analysisSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    resumeId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Resume",
      required: true,
      index: true,
    },
    fileName: String,
    role: String,
    overallScore: Number,
    summary: String,
    strengths: [String],
    weaknesses: [String],
    suggestions: [String],
    aiSuggestions: {
      experience: [String],
      skills: [String],
      rewrite: [String],
    },
    smartWarnings: [String],
    sections: {
      overview: sectionSchema,
      contactDetails: sectionSchema,
      skills: sectionSchema,
      experience: sectionSchema,
      education: sectionSchema,
      projects: sectionSchema,
      keywordOptimization: sectionSchema,
      formattingPresentation: sectionSchema,
    },
    visualInsights: {
      sectionScores: [
        {
          name: String,
          score: Number,
        },
      ],
      keywordMatch: {
        matched: Number,
        missing: Number,
        coverage: Number,
      },
      skillsMatch: [
        {
          name: String,
          score: Number,
          matched: Boolean,
        },
      ],
    },
    extractedData: {
      name: String,
      email: String,
      phone: String,
      linkedin: String,
      portfolio: String,
      skills: [String],
      matchedKeywords: [String],
      missingKeywords: [String],
      missingSkills: [String],
      experienceYears: String,
      educationHighlights: [String],
      projectHighlights: [String],
      sectionPresence: [String],
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Analysis", analysisSchema);
