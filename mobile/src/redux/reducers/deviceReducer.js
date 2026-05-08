// src/redux/reducers/deviceReducer.js
const initialState = {
  devices: [],
  isLoading: false,
  error: null,
  selectedDevice: null,
};

export const deviceReducer = (state = initialState, action) => {
  switch (action.type) {
    case 'DEVICE_REGISTER_REQUEST':
      return {
        ...state,
        isLoading: true,
        error: null,
      };
    case 'DEVICE_REGISTER_SUCCESS':
      return {
        ...state,
        isLoading: false,
        devices: [...state.devices, action.payload],
        selectedDevice: action.payload,
        error: null,
      };
    case 'DEVICE_REGISTER_FAILURE':
      return {
        ...state,
        isLoading: false,
        error: action.payload,
      };
    case 'DEVICE_GET_REQUEST':
      return {
        ...state,
        isLoading: true,
      };
    case 'DEVICE_GET_SUCCESS':
      return {
        ...state,
        isLoading: false,
        devices: action.payload,
      };
    case 'DEVICE_STATUS_UPDATED':
      return {
        ...state,
        devices: state.devices.map((device) =>
          device.deviceId === action.payload.deviceId
            ? { ...device, ...action.payload }
            : device
        ),
      };
    case 'DEVICE_SELECT':
      return {
        ...state,
        selectedDevice: action.payload,
      };
    case 'DEVICE_PERMISSIONS_UPDATE':
      return {
        ...state,
        selectedDevice: {
          ...state.selectedDevice,
          permissions: action.payload,
        },
      };
    default:
      return state;
  }
};

export default deviceReducer;
