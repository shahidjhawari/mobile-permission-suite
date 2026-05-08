// src/redux/store.js
import { createStore, combineReducers, applyMiddleware } from 'redux';
import thunk from 'redux-thunk';
import authReducer from './reducers/authReducer';
import deviceReducer from './reducers/deviceReducer';

const rootReducer = combineReducers({
  auth: authReducer,
  device: deviceReducer,
});

const store = createStore(
  rootReducer,
  applyMiddleware(thunk)
);

export default store;
