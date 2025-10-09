import React from 'react';
import PhotoUpload from '../photos/PhotoUpload';
import { Link } from 'react-router-dom';

const Upload = () => {
  return (
    <div className="container page-container">
      <Link to="/dashboard" className="btn btn-light mb-3">Back to Dashboard</Link>
      <PhotoUpload />
    </div>
  );
};

export default Upload;