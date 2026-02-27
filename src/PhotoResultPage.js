import React from 'react';
import { useLocation } from 'react-router-dom';

const PhotoResultPage = () => {
  // Access the passed photo from the location state
  const location = useLocation();
  const { photo } = location.state || {};  // Extract the photo from the state

  return (
    <div>
      <h2>Photo Result</h2>
      
      {/* Show the captured photo if available */}
      {photo ? (
        <div>
          <h3>Captured Photo:</h3>
          <img src={photo} alt="Captured" style={{ width: '100%' }} />
        </div>
      ) : (
        <p>No photo captured yet.</p>
      )}
    </div>
  );
};

export default PhotoResultPage;