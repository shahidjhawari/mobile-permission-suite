// src/constants/index.js
export const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';
export const SOCKET_URL = process.env.REACT_APP_SOCKET_URL || 'http://localhost:5000';

// API Endpoints
export const API_ENDPOINTS = {
  AUTH_LOGIN: '/auth/login',
  AUTH_REGISTER: '/auth/register',
  AUTH_ME: '/auth/me',
  DEVICE_REGISTER: '/devices/register',
  DEVICE_GET: '/devices',
  DEVICE_STATUS: '/devices/:deviceId/status',
  MEDIA_UPLOAD: '/media/upload',
  MEDIA_GET: '/media/device/:deviceId',
  COMMANDS_CREATE: '/commands',
  COMMANDS_GET: '/commands/:deviceId',
  COMMANDS_UPDATE: '/commands/:commandId',
};

// Permission types
export const PERMISSIONS = {
  CAMERA: 'camera',
  MICROPHONE: 'microphone',
  GALLERY: 'gallery',
  LOCATION: 'location',
};

// Command types
export const COMMANDS = {
  CAPTURE_PHOTO: 'capture_photo',
  START_RECORDING: 'start_recording',
  STOP_RECORDING: 'stop_recording',
  SYNC_GALLERY: 'sync_gallery',
};
