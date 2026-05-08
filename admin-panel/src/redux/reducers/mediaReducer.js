// src/redux/reducers/mediaReducer.js
const initialState = {
  media: [],
  isLoading: false,
  total: 0,
  skip: 0,
  limit: 20,
};

export const mediaReducer = (state = initialState, action) => {
  switch (action.type) {
    case 'FETCH_MEDIA_REQUEST':
      return { ...state, isLoading: true };
    case 'FETCH_MEDIA_SUCCESS':
      return {
        ...state,
        isLoading: false,
        media: action.payload.media,
        total: action.payload.total,
      };
    case 'MEDIA_NEW':
      return {
        ...state,
        media: [action.payload, ...state.media],
        total: state.total + 1,
      };
    case 'MEDIA_DELETE':
      return {
        ...state,
        media: state.media.filter((m) => m._id !== action.payload),
      };
    default:
      return state;
  }
};

export default mediaReducer;
