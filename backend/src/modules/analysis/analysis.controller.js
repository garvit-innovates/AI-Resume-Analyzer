const Analysis = require("./analysis.model");
const Resume = require("../resume/resume.model");

exports.getDashboard = async (req, res) => {
  try {
    const [recentAnalyses, latest, summary] = await Promise.all([
      Analysis.find({ userId: req.user.id }).sort({ createdAt: -1 }).limit(6),
      Analysis.findOne({ userId: req.user.id }).sort({ createdAt: -1 }),
      Analysis.aggregate([
        { $match: { userId: req.user.id } },
        {
          $group: {
            _id: null,
            totalAnalyses: { $sum: 1 },
            averageScore: { $avg: { $ifNull: ["$overallScore", 0] } },
            bestScore: { $max: { $ifNull: ["$overallScore", 0] } },
          },
        },
      ]),
    ]);
    const metricsSummary = summary[0] || null;

    const metrics = {
      totalAnalyses: metricsSummary?.totalAnalyses || 0,
      averageScore: metricsSummary?.totalAnalyses ? Math.round(metricsSummary.averageScore || 0) : 0,
      bestScore: metricsSummary?.totalAnalyses ? metricsSummary.bestScore || 0 : 0,
      latestRole: latest?.role || "General",
      totalWarnings: latest?.smartWarnings?.length || 0,
      missingSkillsCount: latest?.extractedData?.missingSkills?.length || 0,
    };

    res.json({
      metrics,
      latest,
      recent: recentAnalyses.map((item) => ({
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
