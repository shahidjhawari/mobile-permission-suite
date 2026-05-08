// src/controllers/mediaController.js
const Media = require('../models/Media');
const fs = require('fs');
const path = require('path');

// Upload media
exports.uploadMedia = async (req, res, next) => {
  try {
    const { type, mediaType, deviceId, metadata } = req.body;

    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'No file provided',
      });
    }

    const media = await Media.create({
      userId: req.user._id,
      deviceId,
      type,
      mediaType,
      filename: req.file.filename,
      filepath: req.file.path,
      size: req.file.size,
      mimeType: req.file.mimetype,
      metadata: JSON.parse(metadata || '{}'),
    });

    res.status(201).json({
      success: true,
      media,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get media for device
exports.getDeviceMedia = async (req, res, next) => {
  try {
    const { deviceId } = req.params;
    const { type, mediaType, skip = 0, limit = 20 } = req.query;

    let query = {
      userId: req.user._id,
      deviceId,
      deletedAt: null,
    };

    if (type) query.type = type;
    if (mediaType) query.mediaType = mediaType;

    const media = await Media.find(query)
      .sort({ uploadedAt: -1 })
      .skip(parseInt(skip))
      .limit(parseInt(limit));

    const total = await Media.countDocuments(query);

    res.status(200).json({
      success: true,
      count: media.length,
      total,
      media,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Delete media
exports.deleteMedia = async (req, res, next) => {
  try {
    const { mediaId } = req.params;

    const media = await Media.findOne({
      _id: mediaId,
      userId: req.user._id,
    });

    if (!media) {
      return res.status(404).json({
        success: false,
        message: 'Media not found',
      });
    }

    // Soft delete
    media.deletedAt = new Date();
    await media.save();

    // TODO: Delete actual files from storage
    // fs.unlink(media.filepath, (err) => {
    //   if (err) console.log('Error deleting file:', err);
    // });

    res.status(200).json({
      success: true,
      message: 'Media deleted successfully',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get media stats
exports.getMediaStats = async (req, res, next) => {
  try {
    const { deviceId } = req.params;

    const stats = await Media.aggregate([
      {
        $match: {
          userId: req.user._id,
          deviceId,
          deletedAt: null,
        },
      },
      {
        $group: {
          _id: '$mediaType',
          count: { $sum: 1 },
          totalSize: { $sum: '$size' },
        },
      },
    ]);

    res.status(200).json({
      success: true,
      stats,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
