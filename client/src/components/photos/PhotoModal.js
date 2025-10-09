import React from 'react';

const PhotoModal = ({ photo, closeModal }) => {
  const { filename, originalname, path, mimetype, caption, date, user } = photo;
  const isVideo = mimetype.includes('video');

  const onDownload = () => {
    // Create a link to download the file
    const link = document.createElement('a');
    link.href = `/uploads/${filename}`;
    link.download = originalname;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="modal-overlay" onClick={closeModal}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{caption || originalname}</h2>
          <button className="close-button" onClick={closeModal}>
            <i className="fas fa-times"></i>
          </button>
        </div>
        <div className="modal-body">
          {isVideo ? (
            <video 
              src={`/uploads/${filename}`} 
              alt={caption || originalname}
              controls
              style={{ maxWidth: '100%', maxHeight: '70vh', objectFit: 'contain' }}
            />
          ) : (
            <img 
              src={`/uploads/${filename}`} 
              alt={caption || originalname}
              style={{ maxWidth: '100%', maxHeight: '70vh', objectFit: 'contain' }}
            />
          )}
          <div className="photo-details">
            <p>Uploaded on {new Date(date).toLocaleDateString()} by {user && user.name}</p>
            <p>Original filename: {originalname}</p>
          </div>
        </div>
        <div className="modal-footer">
          <button className="btn btn-primary" onClick={onDownload}>
            <i className="fas fa-download"></i> Download
          </button>
        </div>
      </div>
      <style jsx="true">{`
        .modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background-color: rgba(0, 0, 0, 0.7);
          display: flex;
          justify-content: center;
          align-items: center;
          z-index: 1000;
        }
        
        .modal-content {
          background-color: white;
          border-radius: 5px;
          width: 90%;
          max-width: 900px;
          max-height: 90vh;
          overflow-y: auto;
          box-shadow: 0 5px 15px rgba(0, 0, 0, 0.3);
        }
        
        .modal-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 1rem;
          border-bottom: 1px solid #eee;
        }
        
        .close-button {
          background: none;
          border: none;
          font-size: 1.5rem;
          cursor: pointer;
        }
        
        .modal-body {
          padding: 1rem;
          display: flex;
          flex-direction: column;
          align-items: center;
        }
        
        .photo-details {
          margin-top: 1rem;
          width: 100%;
        }
        
        .modal-footer {
          padding: 1rem;
          border-top: 1px solid #eee;
          display: flex;
          justify-content: flex-end;
        }
      `}</style>
    </div>
  );
};

export default PhotoModal;