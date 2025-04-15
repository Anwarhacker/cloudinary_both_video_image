import React from 'react';

const MediaDisplay = ({ fileUrl }) => {
  // Check if the URL is for a video (common video extensions)
  const isVideo = /\.(mp4|webm|ogg)$/i.test(fileUrl);

  return (
    <div className="media-container">
      {isVideo ? (
        <video 
          controls 
          width="100%" 
          style={{ maxWidth: '600px' }}
        >
          <source src={fileUrl} type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      ) : (
        <img 
          src={fileUrl} 
          alt="Uploaded media"
          style={{ maxWidth: '100%', height: 'auto' }}
        />
      )}
    </div>
  );
};

export default MediaDisplay;