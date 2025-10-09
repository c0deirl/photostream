import React, { createContext, useReducer } from 'react';
import axios from 'axios';
import PhotoReducer from './PhotoReducer';

// Create context
export const PhotoContext = createContext();

// Provider component
export const PhotoProvider = ({ children }) => {
  const initialState = {
    photos: [],
    currentPhoto: null,
    loading: true,
    error: null
  };

  const [state, dispatch] = useReducer(PhotoReducer, initialState);

  // Get Photos
  const getPhotos = async () => {
    try {
      const res = await axios.get('/api/photos');

      dispatch({
        type: 'GET_PHOTOS',
        payload: res.data
      });
    } catch (err) {
      dispatch({
        type: 'PHOTO_ERROR',
        payload: err.response.data.msg
      });
    }
  };

  // Upload Photo
  const uploadPhoto = async (formData) => {
    const config = {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    };

    try {
      const res = await axios.post('/api/photos', formData, config);

      dispatch({
        type: 'UPLOAD_PHOTO',
        payload: res.data
      });

      return res.data;
    } catch (err) {
      dispatch({
        type: 'PHOTO_ERROR',
        payload: err.response.data.msg
      });
      throw err;
    }
  };

  // Delete Photo
  const deletePhoto = async (id) => {
    try {
      await axios.delete(`/api/photos/${id}`);

      dispatch({
        type: 'DELETE_PHOTO',
        payload: id
      });
    } catch (err) {
      dispatch({
        type: 'PHOTO_ERROR',
        payload: err.response.data.msg
      });
    }
  };

  // Set Current Photo
  const setCurrentPhoto = (photo) => {
    dispatch({
      type: 'SET_CURRENT_PHOTO',
      payload: photo
    });
  };

  // Clear Current Photo
  const clearCurrentPhoto = () => {
    dispatch({ type: 'CLEAR_CURRENT_PHOTO' });
  };

  // Clear Photos
  const clearPhotos = () => {
    dispatch({ type: 'CLEAR_PHOTOS' });
  };

  return (
    <PhotoContext.Provider
      value={{
        photos: state.photos,
        currentPhoto: state.currentPhoto,
        loading: state.loading,
        error: state.error,
        getPhotos,
        uploadPhoto,
        deletePhoto,
        setCurrentPhoto,
        clearCurrentPhoto,
        clearPhotos
      }}
    >
      {children}
    </PhotoContext.Provider>
  );
};