const Analysis = require("../models/Analysis");
const Resume = require("../models/Resume");

exports.getDashboard = async (req, res) => {
  try {
    const analyses = await Analysis.find({ userId: req.user.id }).sort({ createdAt: -1 }).limit(6);
    const latest = analyses[0] || null;

    const metrics = {
      totalAnalyses: analyses.length ? await Analysis.countDocuments({ userId: req.user.id }) : 0,
      averageScore: analyses.length
        ? Math.round(analyses.reduce((sum, item) => sum + (item.overallScore || 0), 0) / analyses.length)
        : 0,
      bestScore: analyses.length ? Math.max(...analyses.map((item) => item.overallScore || 0)) : 0,
      latestRole: latest?.role || "General",
      totalWarnings: latest?.smartWarnings?.length || 0,
      missingSkillsCount: latest?.extractedData?.missingSkills?.length || 0,
    };

    res.json({
      metrics,
      latest,
      recent: analyses.map((item) => ({
        _id: item._id,
        fileName: item.fileName,
        role: item.role,
        overallScore: item.overallScore,
        createdAt: item.createdAt,
        summary: item.summary,
      })),
    });
  } catch (error) {
    res.status(500).json({ message: "Failed to load dashboard data." });
  }
};

exports.getHistory = async (req, res) => {
  try {
    const history = await Analysis.find({ userId: req.user.id })
      .sort({ createdAt: -1 })
      .select("fileName role overallScore summary smartWarnings extractedData.missingSkills createdAt");

    res.json(history);
  } catch (error) {
    res.status(500).json({ message: "Failed to load analysis history." });
  }
};

exports.getAnalysisById = async (req, res) => {
  try {
    const analysis = await Analysis.findOne({
      _id: req.params.id,
      userId: req.user.id,
    });

    if (!analysis) {
      return res.status(404).json({ message: "Analysis report not found." });
    }

    res.json(analysis);
  } catch (error) {
    res.status(500).json({ message: "Failed to load analysis report." });
  }
};

exports.deleteAnalysis = async (req, res) => {
  try {
    const analysis = await Analysis.findOne({
      _id: req.params.id,
      userId: req.user.id,
    });

    if (!analysis) {
      return res.status(404).json({ message: "Analysis report not found." });
    }

    await Analysis.deleteOne({ _id: analysis._id });
    await Resume.deleteOne({ _id: analysis.resumeId, userId: req.user.id });

    res.json({ message: "Analysis deleted successfully." });
  } catch (error) {
    res.status(500).json({ message: "Failed to delete analysis." });
  }
};
