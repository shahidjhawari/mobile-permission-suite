// src/services/socketService.js
const Device = require('../models/Device');

let connectedUsers = {};

const socketService = (io) => {
  io.on('connection', (socket) => {
    console.log('New user connected:', socket.id);

    // Device connects
    socket.on('device:register', async (data) => {
      const { userId, deviceId } = data;
      
      socket.join(`user:${userId}`);
      socket.join(`device:${deviceId}`);
      
      if (!connectedUsers[userId]) {
        connectedUsers[userId] = [];
      }
      connectedUsers[userId].push({ deviceId, socketId: socket.id });

      // Update device online status
      await Device.findOneAndUpdate(
        { deviceId },
        { isOnline: true, lastSeen: new Date() }
      );

      io.to(`user:${userId}`).emit('device:status', {
        deviceId,
        isOnline: true,
      });

      console.log(`Device ${deviceId} registered for user ${userId}`);
    });

    // Command executed
    socket.on('command:executed', (data) => {
      const { userId, commandId, status, result } = data;
      io.to(`user:${userId}`).emit('command:result', {
        commandId,
        status,
        result,
      });
    });

    // Media uploaded
    socket.on('media:uploaded', (data) => {
      const { userId, media } = data;
      io.to(`user:${userId}`).emit('media:new', media);
    });

    // Device disconnects
    socket.on('disconnect', async () => {
      console.log('User disconnected:', socket.id);

      // Find and update device status
      for (let userId in connectedUsers) {
        const devices = connectedUsers[userId];
        const index = devices.findIndex((d) => d.socketId === socket.id);
        
        if (index !== -1) {
          const deviceId = devices[index].deviceId;
          
          await Device.findOneAndUpdate(
            { deviceId },
            { isOnline: false, lastSeen: new Date() }
          );

          io.to(`user:${userId}`).emit('device:status', {
            deviceId,
            isOnline: false,
          });

          connectedUsers[userId].splice(index, 1);
          break;
        }
      }
    });

    // Admin sends command to device
    socket.on('command:send', (data) => {
      const { deviceId, command } = data;
      io.to(`device:${deviceId}`).emit('command:received', command);
    });

    // Request camera capture
    socket.on('camera:request', (data) => {
      const { deviceId, cameraType } = data;
      io.to(`device:${deviceId}`).emit('camera:capture', {
        type: cameraType,
      });
    });

    // Request recording start
    socket.on('recording:start', (data) => {
      const { deviceId } = data;
      io.to(`device:${deviceId}`).emit('recording:begin');
    });

    // Request recording stop
    socket.on('recording:stop', (data) => {
      const { deviceId } = data;
      io.to(`device:${deviceId}`).emit('recording:finish');
    });
  });
};

module.exports = socketService;
