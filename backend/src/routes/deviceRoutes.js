// src/routes/deviceRoutes.js
const express = require('express');
const {
  registerDevice,
  getDevices,
  getDevice,
  updatePermissions,
  updateDeviceStatus,
} = require('../controllers/deviceController');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.use(protect);

router.post('/register', registerDevice);
router.get('/', getDevices);
router.get('/:deviceId', getDevice);
router.patch('/:deviceId/permissions', updatePermissions);
router.patch('/:deviceId/status', updateDeviceStatus);

module.exports = router;
