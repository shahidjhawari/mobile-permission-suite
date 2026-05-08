// src/routes/mediaRoutes.js
const express = require('express');
const multer = require('multer');
const {
  uploadMedia,
  getDeviceMedia,
  deleteMedia,
  getMediaStats,
} = require('../controllers/mediaController');
const { protect } = require('../middleware/auth');

const router = express.Router();

// Multer configuration
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
    cb(null, file.fieldname + '-' + uniqueSuffix + getFileExtension(file.mimetype));
  },
});

const upload = multer({
  storage: storage,
  limits: { fileSize: process.env.MAX_FILE_SIZE || 52428800 },
});

function getFileExtension(mimetype) {
  const mimeToExt = {
    'image/jpeg': '.jpg',
    'image/png': '.png',
    'image/gif': '.gif',
    'image/webp': '.webp',
    'audio/mpeg': '.mp3',
    'audio/wav': '.wav',
    'video/mp4': '.mp4',
  };
  return mimeToExt[mimetype] || '';
}

router.use(protect);

router.post('/upload', upload.single('media'), uploadMedia);
router.get('/device/:deviceId', getDeviceMedia);
router.delete('/:mediaId', deleteMedia);
router.get('/stats/:deviceId', getMediaStats);

module.exports = router;
