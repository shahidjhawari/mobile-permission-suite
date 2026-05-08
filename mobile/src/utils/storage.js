// src/utils/storage.js
import AsyncStorage from '@react-native-async-storage/async-storage';

// Token management
export const setAuthToken = async (token) => {
  try {
    await AsyncStorage.setItem('authToken', token);
  } catch (error) {
    console.error('Error storing token:', error);
  }
};

export const getAuthToken = async () => {
  try {
    return await AsyncStorage.getItem('authToken');
  } catch (error) {
    console.error('Error retrieving token:', error);
    return null;
  }
};

export const removeAuthToken = async () => {
  try {
    await AsyncStorage.removeItem('authToken');
  } catch (error) {
    console.error('Error removing token:', error);
  }
};

// Device ID management
export const setDeviceId = async (deviceId) => {
  try {
    await AsyncStorage.setItem('deviceId', deviceId);
  } catch (error) {
    console.error('Error storing device ID:', error);
  }
};

export const getDeviceId = async () => {
  try {
    return await AsyncStorage.getItem('deviceId');
  } catch (error) {
    console.error('Error retrieving device ID:', error);
    return null;
  }
};

// User data management
export const setUserData = async (userData) => {
  try {
    await AsyncStorage.setItem('userData', JSON.stringify(userData));
  } catch (error) {
    console.error('Error storing user data:', error);
  }
};

export const getUserData = async () => {
  try {
    const data = await AsyncStorage.getItem('userData');
    return data ? JSON.parse(data) : null;
  } catch (error) {
    console.error('Error retrieving user data:', error);
    return null;
  }
};

// Permissions management
export const setPermissions = async (permissions) => {
  try {
    await AsyncStorage.setItem('permissions', JSON.stringify(permissions));
  } catch (error) {
    console.error('Error storing permissions:', error);
  }
};

export const getPermissions = async () => {
  try {
    const data = await AsyncStorage.getItem('permissions');
    return data ? JSON.parse(data) : {};
  } catch (error) {
    console.error('Error retrieving permissions:', error);
    return {};
  }
};

// Clear all data (logout)
export const clearAllData = async () => {
  try {
    await AsyncStorage.multiRemove(['authToken', 'userData', 'deviceId', 'permissions']);
  } catch (error) {
    console.error('Error clearing data:', error);
  }
};
