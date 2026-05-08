// src/routes/commandRoutes.js
const express = require('express');
const {
  createCommand,
  getDeviceCommands,
  updateCommandStatus,
} = require('../controllers/commandController');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.use(protect);

router.post('/', createCommand);
router.get('/:deviceId', getDeviceCommands);
router.patch('/:commandId', updateCommandStatus);

module.exports = router;
