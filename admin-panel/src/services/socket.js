// src/services/socket.js
import io from 'socket.io-client';

const SOCKET_URL = process.env.REACT_APP_SOCKET_URL || 'http://localhost:5000';

let socket = null;

export const initializeSocket = (token, dispatch) => {
  socket = io(SOCKET_URL, {
    auth: { token },
    reconnection: true,
  });

  socket.on('connect', () => {
    console.log('Socket connected');
    dispatch({ type: 'SOCKET_CONNECTED' });
  });

  socket.on('disconnect', () => {
    console.log('Socket disconnected');
    dispatch({ type: 'SOCKET_DISCONNECTED' });
  });

  socket.on('device:status', (data) => {
    dispatch({ type: 'DEVICE_STATUS_UPDATED', payload: data });
  });

  socket.on('media:new', (media) => {
    dispatch({ type: 'MEDIA_NEW', payload: media });
  });

  socket.on('command:result', (data) => {
    dispatch({ type: 'COMMAND_RESULT', payload: data });
  });

  return socket;
};

export const getSocket = () => socket;

export const disconnectSocket = () => {
  if (socket) {
    socket.disconnect();
    socket = null;
  }
};

// Emitters
export const emitCameraCapture = (deviceId, cameraType = 'back') => {
  if (socket?.connected) {
    socket.emit('camera:request', { deviceId, cameraType });
  }
};

export const emitStartRecording = (deviceId) => {
  if (socket?.connected) {
    socket.emit('recording:start', { deviceId });
  }
};

export const emitStopRecording = (deviceId) => {
  if (socket?.connected) {
    socket.emit('recording:stop', { deviceId });
  }
};

export const emitCommand = (deviceId, command) => {
  if (socket?.connected) {
    socket.emit('command:send', { deviceId, command });
  }
};
