const express = require("express");

const auth = require("../middlewares/auth.middleware");
const analysisController = require("../controllers/analysisController");

const router = express.Router();

router.get("/dashboard", auth, analysisController.getDashboard);
router.get("/history", auth, analysisController.getHistory);
router.get("/:id", auth, analysisController.getAnalysisById);
router.delete("/:id", auth, analysisController.deleteAnalysis);

module.exports = router;
