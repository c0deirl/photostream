import React, { useEffect, useContext, useState } from 'react';
import { AuthContext } from '../../context/auth/AuthContext';
import { PhotoContext } from '../../context/photo/PhotoContext';
import PhotoStream from '../photos/PhotoStream';
import PhotoModal from '../photos/PhotoModal';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  const authContext = useContext(AuthContext);
  const photoContext = useContext(PhotoContext);
  const [showModal, setShowModal] = useState(false);

  const { loadUser } = authContext;
  const { getPhotos, currentPhoto, clearCurrentPhoto } = photoContext;

  useEffect(() => {
    loadUser();
    getPhotos();
    // eslint-disable-next-line
  }, []);

  const openModal = (photo) => {
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    clearCurrentPhoto();
  };

  return (
    <div className="container page-container">
      <h1 className="large text-primary">Dashboard</h1>
      <p className="lead">
        <i className="fas fa-user"></i> Welcome to your photo stream
      </p>
      <Link to="/upload" className="btn btn-primary">Upload Photo</Link>
      <PhotoStream openModal={openModal} />
      {showModal && currentPhoto && <PhotoModal photo={currentPhoto} closeModal={closeModal} />}
    </div>
  );
};

export default Dashboard;