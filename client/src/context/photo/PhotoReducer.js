const PhotoReducer = (state, action) => {
  switch (action.type) {
    case 'GET_PHOTOS':
      return {
        ...state,
        photos: action.payload,
        loading: false
      };
    case 'UPLOAD_PHOTO':
      return {
        ...state,
        photos: [action.payload, ...state.photos],
        loading: false
      };
    case 'DELETE_PHOTO':
      return {
        ...state,
        photos: state.photos.filter(photo => photo._id !== action.payload),
        loading: false
      };
    case 'SET_CURRENT_PHOTO':
      return {
        ...state,
        currentPhoto: action.payload
      };
    case 'CLEAR_CURRENT_PHOTO':
      return {
        ...state,
        currentPhoto: null
      };
    case 'PHOTO_ERROR':
      return {
        ...state,
        error: action.payload,
        loading: false
      };
    case 'CLEAR_PHOTOS':
      return {
        ...state,
        photos: [],
        currentPhoto: null,
        loading: false
      };
    default:
      return state;
  }
};

export default PhotoReducer;