// src/redux/reducers/authReducer.js
const initialState = {
  isLoading: false,
  isSignedIn: false,
  user: null,
  token: null,
  error: null,
};

export const authReducer = (state = initialState, action) => {
  switch (action.type) {
    case 'AUTH_LOGIN_REQUEST':
      return {
        ...state,
        isLoading: true,
        error: null,
      };
    case 'AUTH_LOGIN_SUCCESS':
      return {
        ...state,
        isLoading: false,
        isSignedIn: true,
        user: action.payload.user,
        token: action.payload.token,
        error: null,
      };
    case 'AUTH_LOGIN_FAILURE':
      return {
        ...state,
        isLoading: false,
        error: action.payload,
      };
    case 'AUTH_REGISTER_REQUEST':
      return {
        ...state,
        isLoading: true,
        error: null,
      };
    case 'AUTH_REGISTER_SUCCESS':
      return {
        ...state,
        isLoading: false,
        isSignedIn: true,
        user: action.payload.user,
        token: action.payload.token,
        error: null,
      };
    case 'AUTH_REGISTER_FAILURE':
      return {
        ...state,
        isLoading: false,
        error: action.payload,
      };
    case 'AUTH_LOGOUT':
      return initialState;
    case 'AUTH_RESTORE_TOKEN':
      return {
        ...state,
        isSignedIn: true,
        token: action.payload.token,
        user: action.payload.user,
      };
    default:
      return state;
  }
};

export default authReducer;
