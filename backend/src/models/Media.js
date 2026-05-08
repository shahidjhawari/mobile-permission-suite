// src/models/Media.js
const mongoose = require('mongoose');

const mediaSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  deviceId: {
    type: String,
    required: true,
  },
  type: {
    type: String,
    enum: ['image', 'video', 'audio'],
    required: true,
  },
  mediaType: {
    type: String,
    enum: ['gallery', 'camera', 'recording'],
    required: true,
  },
  filename: String,
  filepath: String,
  thumbnailPath: String,
  size: Number,
  duration: Number, // For audio/video
  mimeType: String,
  metadata: {
    width: Number,
    height: Number,
    timestamp: Date,
    source: String, // 'front_camera', 'back_camera', 'gallery', etc.
  },
  uploadedAt: {
    type: Date,
    default: Date.now,
  },
  deletedAt: Date,
});

// Index for efficient queries
mediaSchema.index({ userId: 1, createdAt: -1 });
mediaSchema.index({ deviceId: 1, createdAt: -1 });

module.exports = mongoose.model('Media', mediaSchema);
