import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import Landing from './components/layout/Landing';
import Register from './components/auth/Register';
import Login from './components/auth/Login';
import Alert from './components/layout/Alert';
import Dashboard from './components/dashboard/Dashboard';
import Upload from './components/upload/Upload';
import PrivateRoute from './components/routing/PrivateRoute';
import Admin from './components/admin/Admin';
import './App.css';

// Auth context
import { AuthProvider } from './context/auth/AuthContext';
import { AlertProvider } from './context/alert/AlertContext';
import { PhotoProvider } from './context/photo/PhotoContext';

const App = () => {
  useEffect(() => {
    fetch('/api/settings')
      .then((res) => res.json())
      .then((data) => {
        if (data.title) {
          document.title = data.title;
        }
        if (data.logoUrl) {
          // Update favicon
          const iconLink = document.querySelector(`link[rel="icon"]`);
          if (iconLink) {
            iconLink.href = data.logoUrl + "?v=" + Date.now();
          } else {
            const newIconLink = document.createElement("link");
            newIconLink.rel = "icon";
            newIconLink.href = data.logoUrl + "?v=" + Date.now();
            document.head.appendChild(newIconLink);
          }
          // Update apple-touch-icon
          const appleLink = document.querySelector(`link[rel="apple-touch-icon"]`);
          if (appleLink) {
            appleLink.href = data.logoUrl + "?v=" + Date.now();
          } else {
            const newAppleLink = document.createElement("link");
            newAppleLink.rel = "apple-touch-icon";
            newAppleLink.href = data.logoUrl + "?v=" + Date.now();
            document.head.appendChild(newAppleLink);
          }
        }
      })
      .catch((err) => console.log("Error fetching settings:", err));
  }, []);

  return (
    <AuthProvider>
      <AlertProvider>
        <PhotoProvider>
          <Router>
            <Navbar />
            <div className="main-content">
              <Alert />
              <Routes>
                <Route path="/" element={<Landing />} />
                <Route path="/register" element={<Register />} />
                <Route path="/login" element={<Login />} />
                <Route
                  path="/dashboard"
                  element={<PrivateRoute component={Dashboard} />}
                />
                <Route
                  path="/upload"
                  element={<PrivateRoute component={Upload} />}
                />
                <Route
                  path="/admin"
                  element={<PrivateRoute component={Admin} />}
                />
              </Routes>
            </div>
          </Router>
        </PhotoProvider>
      </AlertProvider>
    </AuthProvider>
  );
};

export default App;