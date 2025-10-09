import React, { createContext, useReducer, useEffect } from 'react';
import axios from 'axios';
import AuthReducer from './AuthReducer';
import setAuthToken from '../../utils/setAuthToken';

// Create context
export const AuthContext = createContext();

// Provider component
export const AuthProvider = ({ children }) => {
  // Clean up 'null' token if it exists in localStorage
  if (localStorage.getItem('token') === 'null') {
    localStorage.removeItem('token');
  }

  const initialState = {
    token: localStorage.getItem('token'),
    isAuthenticated: null,
    loading: true,
    user: null,
    error: null
  };

  const [state, dispatch] = useReducer(AuthReducer, initialState);

  // Load User
  const loadUser = async () => {
    if (localStorage.getItem('token')) {
      setAuthToken(localStorage.getItem('token'));
    }

    try {
      const res = await axios.get('/api/auth');

      dispatch({
        type: 'USER_LOADED',
        payload: res.data
      });
    } catch (err) {
      // If auth error, remove token
      localStorage.removeItem('token');
      setAuthToken(null);
      dispatch({
        type: 'AUTH_ERROR'
      });
    }
  };

  // Auto-load user on mount
  useEffect(() => {
    loadUser();
  }, []);

  // Register User
  const register = async (formData) => {
    const config = {
      headers: {
        'Content-Type': 'application/json'
      }
    };

    try {
      const res = await axios.post('/api/users', formData, config);
      localStorage.setItem('token', res.data.token);

      dispatch({
        type: 'REGISTER_SUCCESS',
        payload: res.data
      });

      loadUser();
    } catch (err) {
      const errors = err.response?.data?.errors;

      if (errors) {
        errors.forEach(error => dispatch({
          type: 'SET_ALERT',
          payload: { msg: error.msg, type: 'danger' }
        }));
      }

      dispatch({
        type: 'REGISTER_FAIL',
        payload: err.response?.data?.msg
      });
    }
  };

  // Login User
  const login = async (formData) => {
    const config = {
      headers: {
        'Content-Type': 'application/json'
      }
    };

    try {
      const res = await axios.post('/api/auth', formData, config);
      localStorage.setItem('token', res.data.token);

      dispatch({
        type: 'LOGIN_SUCCESS',
        payload: res.data
      });

      loadUser();
    } catch (err) {
      const errors = err.response?.data?.errors;

      if (errors) {
        errors.forEach(error => dispatch({
          type: 'SET_ALERT',
          payload: { msg: error.msg, type: 'danger' }
        }));
      }

      dispatch({
        type: 'LOGIN_FAIL',
        payload: err.response?.data?.msg
      });
    }
  };

  // Logout
  const logout = () => dispatch({ type: 'LOGOUT' });

  // Clear Errors
  const clearErrors = () => dispatch({ type: 'CLEAR_ERRORS' });

  return (
    <AuthContext.Provider
      value={{
        token: state.token,
        isAuthenticated: state.isAuthenticated,
        loading: state.loading,
        user: state.user,
        error: state.error,
        register,
        loadUser,
        login,
        logout,
        clearErrors
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};