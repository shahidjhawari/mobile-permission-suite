// src/redux/actions/authActions.js
import api from '../../services/api';
import { setAuthToken, setUserData, removeAuthToken, setDeviceId } from '../../utils/storage';
import { API_ENDPOINTS } from '../../constants';
import { v4 as uuidv4 } from 'uuid';

export const login = (email, password) => async (dispatch) => {
  dispatch({ type: 'AUTH_LOGIN_REQUEST' });

  try {
    const response = await api.post(API_ENDPOINTS.AUTH_LOGIN, { email, password });
    const { token, user } = response.data;

    await setAuthToken(token);
    await setUserData(user);

    dispatch({
      type: 'AUTH_LOGIN_SUCCESS',
      payload: { token, user },
    });
  } catch (error) {
    dispatch({
      type: 'AUTH_LOGIN_FAILURE',
      payload: error.response?.data?.message || error.message,
    });
  }
};

export const register = (username, email, password) => async (dispatch) => {
  dispatch({ type: 'AUTH_REGISTER_REQUEST' });

  try {
    const response = await api.post(API_ENDPOINTS.AUTH_REGISTER, {
      username,
      email,
      password,
    });
    const { token, user } = response.data;

    await setAuthToken(token);
    await setUserData(user);

    dispatch({
      type: 'AUTH_REGISTER_SUCCESS',
      payload: { token, user },
    });
  } catch (error) {
    dispatch({
      type: 'AUTH_REGISTER_FAILURE',
      payload: error.response?.data?.message || error.message,
    });
  }
};

export const logout = () => async (dispatch) => {
  await removeAuthToken();
  dispatch({ type: 'AUTH_LOGOUT' });
};

export const restoreToken = (token, user) => {
  return {
    type: 'AUTH_RESTORE_TOKEN',
    payload: { token, user },
  };
};
