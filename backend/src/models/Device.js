// src/models/Device.js
const mongoose = require('mongoose');
const { v4: uuidv4 } = require('uuid');

const deviceSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  deviceId: {
    type: String,
    unique: true,
    default: () => uuidv4(),
  },
  deviceName: {
    type: String,
    required: true,
  },
  model: String,
  osVersion: String,
  appVersion: String,
  isOnline: {
    type: Boolean,
    default: false,
  },
  lastSeen: {
    type: Date,
    default: Date.now,
  },
  permissions: {
    camera: { type: Boolean, default: false },
    microphone: { type: Boolean, default: false },
    gallery: { type: Boolean, default: false },
    location: { type: Boolean, default: false },
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Device', deviceSchema);
