const Resume = require("./resume.model");
const Analysis = require("../analysis/analysis.model");
const resumeService = require("./resume.service");

exports.uploadAndAnalyzeResume = async (req, res) => {
  try {
    const role = (req.body.role || "").trim();
    const textFromBody = req.body.resumeText?.trim();
    const fileText = req.file ? await resumeService.extractText(req.file) : "";
    const resumeText = (textFromBody || fileText || "").trim();

    if (!role) {
      return res.status(400).json({
        message: "Target role is required before analysis.",
      });
    }

    if (resumeText.length < 80) {
      return res.status(400).json({
        message: "Resume content is too short. Upload a fuller resume or paste more text.",
      });
    }

    const analysisPayload = await resumeService.analyzeResume(resumeText, role);

    const resume = await Resume.create({
      userId: req.user.id,
      fileName: req.file?.originalname || req.body.fileName || "pasted-resume.txt",
      mimeType: req.file?.mimetype || "text/plain",
      role,
      source: req.file ? "upload" : "text",
      fileData: req.file?.buffer || null,
      text: resumeText,
      wordCount: resumeText.split(/\s+/).filter(Boolean).length,
      pageEstimate: Math.max(1, Math.ceil(resumeText.split(/\s+/).filter(Boolean).length / 700)),
    });

    const analysis = await Analysis.create({
      userId: req.user.id,
      resumeId: resume._id,
      fileName: resume.fileName,
      role,
      ...analysisPayload,
    });

    res.status(201).json({
      message: "Resume analyzed successfully.",
      analysisId: analysis._id,
      resumeId: resume._id,
      ...analysis.toObject(),
    });
  } catch (error) {
    console.error("Upload analysis error:", error.message);
    res.status(500).json({ message: error.message || "Failed to analyze resume." });
  }
};
