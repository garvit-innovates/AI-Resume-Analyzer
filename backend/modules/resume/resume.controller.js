const Resume  = require('./resume.model')
const service = require('./resume.service')
const pdfParse = require('pdf-parse')

// POST /api/resume/analyze
exports.analyze = async (req, res) => {
  try {
    let resumeText = ''
    let fileName   = 'resume'

    // If file was uploaded (PDF/DOC)
    if (req.file) {
      fileName = req.file.originalname

      if (req.file.mimetype === 'application/pdf') {
        const parsed = await pdfParse(req.file.buffer)
        resumeText   = parsed.text
      } else {
        // For .txt or other text files
        resumeText = req.file.buffer.toString('utf-8')
      }
    }

    // If plain text was sent directly
    if (req.body.resumeText) {
      resumeText = req.body.resumeText
      fileName   = req.body.fileName || 'resume'
    }

    if (!resumeText || resumeText.trim().length < 50) {
      return res.status(400).json({ message: 'Resume text is too short or empty' })
    }

    const result = await service.analyzeResume(resumeText)

    const saved = await Resume.create({
      userId:   req.user.id,
      fileName,
      resumeText,
      ...result,
    })

    res.json(saved)

  } catch (err) {
    console.error('Analyze error:', err.message)
    res.status(500).json({ message: err.message })
  }
}

// GET /api/resume/history
exports.getHistory = async (req, res) => {
  try {
    const data = await Resume.find({ userId: req.user.id })
      .sort({ createdAt: -1 })
      .select('-resumeText -improved')  // don't send big text fields in list

    res.json(data)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}

// GET /api/resume/:id
exports.getOne = async (req, res) => {
  try {
    const data = await Resume.findById(req.params.id)

    if (!data) {
      return res.status(404).json({ message: 'Resume not found' })
    }

    if (data.userId.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Unauthorized' })
    }

    res.json(data)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}

// DELETE /api/resume/:id
exports.delete = async (req, res) => {
  try {
    const data = await Resume.findById(req.params.id)

    if (!data) {
      return res.status(404).json({ message: 'Resume not found' })
    }

    if (data.userId.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Unauthorized' })
    }

    await Resume.findByIdAndDelete(req.params.id)
    res.json({ message: 'Deleted successfully' })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}
