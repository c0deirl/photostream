import React, { useState, useContext } from 'react';
import { PhotoContext } from '../../context/photo/PhotoContext';
import { AlertContext } from '../../context/alert/AlertContext';

const PhotoUpload = () => {
  const photoContext = useContext(PhotoContext);
  const alertContext = useContext(AlertContext);
  const { uploadPhoto } = photoContext;
  const { setAlert } = alertContext;

  const [file, setFile] = useState('');
  const [caption, setCaption] = useState('');
  const [preview, setPreview] = useState(null);
  const [uploading, setUploading] = useState(false);

  const onChange = e => {
    const selectedFile = e.target.files[0];
    setFile(selectedFile);
    
    // Create preview
    if (selectedFile) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result);
      };
      reader.readAsDataURL(selectedFile);
    } else {
      setPreview(null);
    }
  };

  const onSubmit = async e => {
    e.preventDefault();
    if (!file) {
      setAlert('Please select a file', 'danger');
      return;
    }

    setUploading(true);

    const formData = new FormData();
    formData.append('photo', file);
    formData.append('caption', caption);

    try {
      await uploadPhoto(formData);
      setAlert('Media uploaded successfully', 'success');
      setFile('');
      setCaption('');
      setPreview(null);
    } catch (err) {
      setAlert('Error uploading media', 'danger');
    }

    setUploading(false);
  };

  return (
    <div className="upload-form">
      <h2>Upload Media</h2>
      <form onSubmit={onSubmit}>
        <div className="form-group">
          <label htmlFor="caption">Caption (optional)</label>
          <input
            type="text"
            name="caption"
            value={caption}
            onChange={e => setCaption(e.target.value)}
            placeholder="Add a caption for your media"
          />
        </div>
        <div className="form-group file-input">
          <input
            type="file"
            name="photo"
            onChange={onChange}
            accept="image/*,video/*"
          />
        </div>
        {preview && file && (
          <div className="preview-container">
            {file.type.startsWith('video/') ? (
              <video src={preview} controls className="preview-video" style={{ maxWidth: '100%', height: 'auto' }} />
            ) : (
              <img src={preview} alt="Preview" className="preview-image" />
            )}
          </div>
        )}
        <input
          type="submit"
          value={uploading ? 'Uploading...' : 'Upload'}
          className="btn btn-primary"
          disabled={uploading}
        />
      </form>
    </div>
  );
};

export default PhotoUpload;