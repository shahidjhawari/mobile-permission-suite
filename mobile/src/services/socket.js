// src/services/socket.js
import io from 'socket.io-client';
import { SOCKET_URL } from '../constants';
import { getAuthToken, getDeviceId, getUserData } from '../utils/storage';

let socket = null;
let isConnecting = false;

export const initializeSocket = async (dispatch) => {
  try {
    if (socket?.connected) {
      return socket;
    }

    if (isConnecting) {
      return socket;
    }

    isConnecting = true;

    const token = await getAuthToken();
    const deviceId = await getDeviceId();
    const userData = await getUserData();

    socket = io(SOCKET_URL, {
      auth: {
        token,
      },
      reconnection: true,
      reconnectionDelay: 1000,
      reconnectionDelayMax: 5000,
      reconnectionAttempts: 5,
    });

    // Connection events
    socket.on('connect', () => {
      console.log('Socket connected');
      isConnecting = false;
      
      // Register device
      if (userData?.id && deviceId) {
        socket.emit('device:register', {
          userId: userData.id,
          deviceId,
        });
      }
    });

    socket.on('disconnect', () => {
      console.log('Socket disconnected');
    });

    socket.on('command:received', (command) => {
      console.log('Command received:', command);
      // Handle command execution
      dispatch({
        type: 'COMMAND_RECEIVED',
        payload: command,
      });
    });

    socket.on('device:status', (data) => {
      dispatch({
        type: 'DEVICE_STATUS_UPDATED',
        payload: data,
      });
    });

    return socket;
  } catch (error) {
    console.error('Socket initialization error:', error);
    isConnecting = false;
    return null;
  }
};

export const getSocket = () => socket;

export const disconnectSocket = () => {
  if (socket) {
    socket.disconnect();
    socket = null;
  }
};

// Socket event emitters
export const emitCommandExecuted = (userId, commandId, status, result) => {
  if (socket?.connected) {
    socket.emit('command:executed', {
      userId,
      commandId,
      status,
      result,
    });
  }
};

export const emitMediaUploaded = (userId, media) => {
  if (socket?.connected) {
    socket.emit('media:uploaded', {
      userId,
      media,
    });
  }
};

export const emitDeviceOnline = (userId, deviceId) => {
  if (socket?.connected) {
    socket.emit('device:online', {
      userId,
      deviceId,
    });
  }
};
