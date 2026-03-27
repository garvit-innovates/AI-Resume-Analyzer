const mongoose = require('mongoose')

const resumeSchema = new mongoose.Schema({
  userId:          { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  fileName:        { type: String, default: 'resume' },
  resumeText:      String,
  atsScore:        Number,
  suggestions:     [String],
  improved:        String,
  missingSkills:   [String],
  strengths:       [String],
  weaknesses:      [String],
  summaryFeedback: String,
  createdAt:       { type: Date, default: Date.now },
})

module.exports = mongoose.model('Resume', resumeSchema)
