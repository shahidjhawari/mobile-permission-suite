// src/controllers/deviceController.js
const Device = require('../models/Device');

// Register device
exports.registerDevice = async (req, res, next) => {
  try {
    const { deviceName, model, osVersion, appVersion, deviceId } = req.body;

    let device = await Device.findOne({ deviceId });

    if (device) {
      // Update existing device
      device.isOnline = true;
      device.lastSeen = new Date();
      device.deviceName = deviceName;
      device.model = model;
      device.osVersion = osVersion;
      device.appVersion = appVersion;
      await device.save();
    } else {
      // Create new device
      device = await Device.create({
        userId: req.user._id,
        deviceId,
        deviceName,
        model,
        osVersion,
        appVersion,
        isOnline: true,
      });
    }

    res.status(201).json({
      success: true,
      device,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get all devices for user
exports.getDevices = async (req, res, next) => {
  try {
    const devices = await Device.find({ userId: req.user._id });

    res.status(200).json({
      success: true,
      count: devices.length,
      devices,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get single device
exports.getDevice = async (req, res, next) => {
  try {
    const device = await Device.findOne({
      deviceId: req.params.deviceId,
      userId: req.user._id,
    });

    if (!device) {
      return res.status(404).json({
        success: false,
        message: 'Device not found',
      });
    }

    res.status(200).json({
      success: true,
      device,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Update device permissions
exports.updatePermissions = async (req, res, next) => {
  try {
    const { permissions } = req.body;

    const device = await Device.findOne({
      deviceId: req.params.deviceId,
      userId: req.user._id,
    });

    if (!device) {
      return res.status(404).json({
        success: false,
        message: 'Device not found',
      });
    }

    device.permissions = { ...device.permissions, ...permissions };
    await device.save();

    res.status(200).json({
      success: true,
      device,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Set device online/offline status
exports.updateDeviceStatus = async (req, res, next) => {
  try {
    const { isOnline } = req.body;

    const device = await Device.findOne({
      deviceId: req.params.deviceId,
      userId: req.user._id,
    });

    if (!device) {
      return res.status(404).json({
        success: false,
        message: 'Device not found',
      });
    }

    device.isOnline = isOnline;
    device.lastSeen = new Date();
    await device.save();

    res.status(200).json({
      success: true,
      device,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
