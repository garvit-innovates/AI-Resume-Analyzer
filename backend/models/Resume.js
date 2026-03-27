const mongoose = require("mongoose");

const resumeSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    fileName: {
      type: String,
      required: true,
      trim: true,
    },
    mimeType: {
      type: String,
      default: "text/plain",
    },
    role: {
      type: String,
      default: "General",
      trim: true,
    },
    source: {
      type: String,
      enum: ["upload", "text"],
      default: "upload",
    },
    fileData: {
      type: Buffer,
      default: null,
      select: false,
    },
    text: {
      type: String,
      required: true,
    },
    wordCount: {
      type: Number,
      default: 0,
    },
    pageEstimate: {
      type: Number,
      default: 1,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Resume", resumeSchema);
