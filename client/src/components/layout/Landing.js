import React, { useState, useEffect, useContext } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { AuthContext } from '../../context/auth/AuthContext';

const Landing = () => {
  const authContext = useContext(AuthContext);
  const { isAuthenticated } = authContext;
  const [settings, setSettings] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const res = await fetch('/api/settings');
        const data = await res.json();
        setSettings(data);
      } catch (err) {
        console.error('Error fetching settings:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchSettings();
  }, []);

  if (isAuthenticated) {
    return <Navigate to='/dashboard' />;
  }

  if (loading) {
    return <div className="landing-container">Loading...</div>;
  }

  return (
    <div className="landing">
      <div className="dark-overlay"></div>
      <div className="landing-inner text-light">
        <div className="landing-container">
          <div className="text-center">
            {settings?.logoUrl && (
              <img 
                src={settings.logoUrl} 
                style={{ height: '60px', width: 'auto', marginBottom: '1rem' }} 
                alt="Logo" 
              />
            )}
            {!settings?.logoUrl && (
              <i className="fas fa-camera" style={{ fontSize: '60px', color: 'white', marginBottom: '1rem' }}></i>
            )}
            <h1 className="display-3 mb-4">{settings?.title || 'Photo Stream'}</h1>
            <p className="lead">{settings?.description || 'Share and discover amazing photos.'}</p>
            <hr />
            <Link to='/register' className='btn btn-lg btn-info' style={{ marginRight: '1rem' }}>Sign Up</Link>
            <Link to='/login' className='btn btn-lg btn-light'>Login</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Landing;