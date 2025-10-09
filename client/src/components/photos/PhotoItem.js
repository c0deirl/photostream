import React, { useContext } from 'react';
import { PhotoContext } from '../../context/photo/PhotoContext';
import { AuthContext } from '../../context/auth/AuthContext';

const PhotoItem = ({ photo, openModal }) => {
  const photoContext = useContext(PhotoContext);
  const authContext = useContext(AuthContext);
  
  const { deletePhoto, setCurrentPhoto } = photoContext;
  const { user } = authContext;

  const { _id, filename, originalname, path, mimetype, caption, date, user: photoUser } = photo;

  const isVideo = mimetype.includes('video');
  const isOwner = user && photoUser && user._id === photoUser._id;

  const onDelete = () => {
    if (window.confirm('Are you sure you want to delete this photo?')) {
      deletePhoto(_id);
    }
  };

  const onView = () => {
    setCurrentPhoto(photo);
    openModal();
  };

  const onDownload = () => {
    // Create a link to download the file
    const link = document.createElement('a');
    link.href = `/uploads/${filename}`;
    link.download = originalname;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const mediaStyle = {
    cursor: 'pointer',
    width: '100%',
    height: '250px',
    objectFit: 'cover'
  };

  return (
    <div className="photo-item">
      {isVideo ? (
        <video 
          src={`/uploads/${filename}`} 
          alt={caption || 'Photo'} 
          onClick={onView}
          style={mediaStyle}
          controls
        />
      ) : (
        <img 
          src={`/uploads/${filename}`} 
          alt={caption || 'Photo'} 
          onClick={onView}
          style={mediaStyle}
        />
      )}
      <div className="photo-info">
        {caption && <h3>{caption}</h3>}
        <p>
          {new Date(date).toLocaleDateString()} by {photoUser && photoUser.name}
        </p>
      </div>
      <div className="photo-buttons">
        <button className="btn btn-primary" onClick={onDownload}>
          <i className="fas fa-download"></i> Download
        </button>
        {isOwner && (
          <button className="btn btn-danger" onClick={onDelete}>
            <i className="fas fa-trash"></i> Delete
          </button>
        )}
      </div>
    </div>
  );
};

export default PhotoItem;