const express = require("express");
const multer = require("multer");

const auth = require("../middlewares/auth.middleware");
const uploadController = require("../controllers/uploadController");

const router = express.Router();

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    const allowedMimeTypes = [
      "application/pdf",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      "text/plain",
    ];

    if (allowedMimeTypes.includes(file.mimetype) || /\.(pdf|docx|txt)$/i.test(file.originalname)) {
      cb(null, true);
      return;
    }

    cb(new Error("Only PDF, DOCX, and TXT files are allowed."));
  },
});

router.post("/analyze", auth, upload.single("resume"), uploadController.uploadAndAnalyzeResume);

module.exports = router;
