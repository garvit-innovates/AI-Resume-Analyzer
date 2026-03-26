const express    = require('express')
const router     = express.Router()
const multer     = require('multer')
const controller = require('./resume.controller')
const auth       = require('../../middlewares/auth.middleware')

// multer - store file in memory as buffer
const upload = multer({
  storage: multer.memoryStorage(),
  limits:  { fileSize: 5 * 1024 * 1024 },  // 5MB max
  fileFilter: (req, file, cb) => {
    const allowed = ['application/pdf', 'text/plain', 'application/msword',
                     'application/vnd.openxmlformats-officedocument.wordprocessingml.document']
    if (allowed.includes(file.mimetype)) {
      cb(null, true)
    } else {
      cb(new Error('Only PDF, TXT, DOC files allowed'))
    }
  }
})

// All routes protected
router.post('/analyze',   auth, upload.single('resume'), controller.analyze)
router.get('/history',    auth, controller.getHistory)
router.get('/:id',        auth, controller.getOne)
router.delete('/:id',     auth, controller.delete)

module.exports = router
