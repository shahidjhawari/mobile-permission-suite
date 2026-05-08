// src/redux/actions/deviceActions.js
import api from '../../services/api';
import { setDeviceId } from '../../utils/storage';
import { API_ENDPOINTS } from '../../constants';
import DeviceInfo from 'react-native-device-info';
import { v4 as uuidv4 } from 'uuid';

export const registerDevice = () => async (dispatch, getState) => {
  dispatch({ type: 'DEVICE_REGISTER_REQUEST' });

  try {
    const deviceId = uuidv4();
    const deviceName = await DeviceInfo.getDeviceName();
    const model = await DeviceInfo.getModel();
    const osVersion = await DeviceInfo.getSystemVersion();

    const response = await api.post(API_ENDPOINTS.DEVICE_REGISTER, {
      deviceId,
      deviceName,
      model,
      osVersion,
      appVersion: '1.0.0',
    });

    await setDeviceId(deviceId);

    dispatch({
      type: 'DEVICE_REGISTER_SUCCESS',
      payload: response.data.device,
    });
  } catch (error) {
    dispatch({
      type: 'DEVICE_REGISTER_FAILURE',
      payload: error.response?.data?.message || error.message,
    });
  }
};

export const getDevices = () => async (dispatch) => {
  dispatch({ type: 'DEVICE_GET_REQUEST' });

  try {
    const response = await api.get(API_ENDPOINTS.DEVICE_GET);
    dispatch({
      type: 'DEVICE_GET_SUCCESS',
      payload: response.data.devices,
    });
  } catch (error) {
    dispatch({
      type: 'DEVICE_GET_FAILURE',
      payload: error.response?.data?.message || error.message,
    });
  }
};

export const selectDevice = (device) => {
  return {
    type: 'DEVICE_SELECT',
    payload: device,
  };
};
