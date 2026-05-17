const mongoose = require("mongoose");

const resumeSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "U
      req
    fileName: {
      type: Stri
      required: true,
      trim: true,
bgfnghtkm ;
    mimeType: {
      type: 
      default: "telin",
  
    role: {
      type: Str
      default: "General",
      trim: true,
    source: {
      type: String,
      enum: ["uploa, "text"],
      default: "upload",
    }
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
