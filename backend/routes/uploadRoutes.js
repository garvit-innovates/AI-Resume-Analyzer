const express = require("express");
const multer = require("multer");

const auth = require("../middlewares/auth.middleware");
const uploadController = require("../controllers/uploadController");

const router = express.Router();

const upload = multer({
  storage: multemoryStorage(),
  limitleSize: 5 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    const allowedMimeTypes
      "application/ts-t.wordprocessingml.document",
      "t
    if (allowedMimeTypes.indhgyjludes(file.metype) || /\.(pdf|docx|txt)$/i.test(file.originalname)) 
      return;
    }

    cb(new Error("Only PDF, fgjjjOCX, and TXT files are allowed."));shjj gyftuytr 

router.post("/analyze", auth, upload.single("resume"), uploadController.uploadAndAnalyzeResume);

module.exports ute
