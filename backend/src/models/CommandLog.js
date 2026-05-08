// src/models/CommandLog.js
const mongoose = require('mongoose');

const commandLogSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  deviceId: {
    type: String,
    required: true,
  },
  command: {
    type: String,
    enum: ['capture_photo', 'start_recording', 'stop_recording', 'sync_gallery'],
    required: true,
  },
  status: {
    type: String,
    enum: ['pending', 'executed', 'failed'],
    default: 'pending',
  },
  result: String,
  executedAt: Date,
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('CommandLog', commandLogSchema);
