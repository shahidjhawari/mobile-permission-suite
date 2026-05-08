// src/controllers/commandController.js
const CommandLog = require('../models/CommandLog');

// Create command
exports.createCommand = async (req, res, next) => {
  try {
    const { command, deviceId } = req.body;

    const commandLog = await CommandLog.create({
      userId: req.user._id,
      deviceId,
      command,
      status: 'pending',
    });

    res.status(201).json({
      success: true,
      commandLog,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get commands for device
exports.getDeviceCommands = async (req, res, next) => {
  try {
    const { deviceId } = req.params;

    const commands = await CommandLog.find({
      userId: req.user._id,
      deviceId,
    }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: commands.length,
      commands,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Update command status
exports.updateCommandStatus = async (req, res, next) => {
  try {
    const { commandId } = req.params;
    const { status, result } = req.body;

    const commandLog = await CommandLog.findOne({
      _id: commandId,
      userId: req.user._id,
    });

    if (!commandLog) {
      return res.status(404).json({
        success: false,
        message: 'Command not found',
      });
    }

    commandLog.status = status;
    if (result) commandLog.result = result;
    if (status === 'executed' || status === 'failed') {
      commandLog.executedAt = new Date();
    }
    await commandLog.save();

    res.status(200).json({
      success: true,
      commandLog,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
