import React, { useContext } from 'react';
import { PhotoContext } from '../../context/photo/PhotoContext';
import PhotoItem from './PhotoItem';

const PhotoStream = ({ openModal }) => {
  const photoContext = useContext(PhotoContext);
  const { photos, loading } = photoContext;

  if (loading) {
    return <div>Loading...</div>;
  }

  if (photos.length === 0) {
    return <h3>No photos have been uploaded yet</h3>;
  }

  return (
    <div>
      <h2>Photo Stream</h2>
      <div className="photo-grid">
        {photos.map(photo => (
          <PhotoItem key={photo._id} photo={photo} openModal={openModal} />
        ))}
      </div>
    </div>
  );
};

export default PhotoStream;