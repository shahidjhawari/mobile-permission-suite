// src/redux/reducers/deviceReducer.js
const initialState = {
  devices: [],
  selectedDevice: null,
  isLoading: false,
  error: null,
};

export const deviceReducer = (state = initialState, action) => {
  switch (action.type) {
    case 'FETCH_DEVICES_REQUEST':
      return { ...state, isLoading: true };
    case 'FETCH_DEVICES_SUCCESS':
      return { ...state, isLoading: false, devices: action.payload };
    case 'DEVICE_STATUS_UPDATED':
      return {
        ...state,
        devices: state.devices.map((d) =>
          d.deviceId === action.payload.deviceId
            ? { ...d, ...action.payload }
            : d
        ),
      };
    case 'SELECT_DEVICE':
      return { ...state, selectedDevice: action.payload };
    default:
      return state;
  }
};

export default deviceReducer;
