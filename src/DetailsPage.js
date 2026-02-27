import React, { useState, useRef } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Webcam from 'react-webcam';

// Styling for the DetailsPage component using inline CSS
const styles = {
  container: {
    padding: '20px',
    fontFamily: 'Arial, sans-serif',
    maxWidth: '600px',
    margin: '0 auto',
    backgroundColor: '#fff',
    borderRadius: '8px',
    boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
    textAlign: 'center',
  },
  header: {
    color: '#333',
    fontSize: '24px',
    marginBottom: '20px',
  },
  webcamContainer: {
    marginBottom: '20px',
    position: 'relative',
    display: 'inline-block',
    width: '100%',
    maxWidth: '500px',
    borderRadius: '8px',
    boxShadow: '0 4px 8px rgba(0, 0, 0, 0.2)',
    overflow: 'hidden',
  },
  button: {
    backgroundColor: '#00796b',
    color: '#fff',
    border: 'none',
    padding: '12px 20px',
    borderRadius: '5px',
    cursor: 'pointer',
    fontSize: '16px',
    transition: 'background-color 0.3s, transform 0.2s',
    marginTop: '15px',
  },
  buttonHover: {
    backgroundColor: '#004d40',
    transform: 'scale(1.05)',
  },
  photoContainer: {
    marginTop: '20px',
    marginBottom: '20px',
  },
  capturedImage: {
    maxWidth: '100%',
    borderRadius: '8px',
    boxShadow: '0 4px 8px rgba(0, 0, 0, 0.2)',
  },
  alertText: {
    color: '#f44336',
    fontSize: '14px',
    marginTop: '10px',
  },
};

const DetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [photo, setPhoto] = useState(null);

  // Reference to the Webcam component
  const webcamRef = useRef(null);

  // Capture the photo when the user clicks the capture button
  const capturePhoto = () => {
    const image = webcamRef.current.getScreenshot(); // Get the screenshot as base64
    console.log('Captured Image:', image); // Log the base64 image for debugging
    if (image) {
      setPhoto(image); // Set the captured image in the state
    }
  };

  // Handle the button click to navigate to the PhotoResult page
  const handleViewPhoto = () => {
    if (photo) {
      navigate('/photo-result', { state: { photo } }); // Pass the photo to the next page
    } else {
      alert('Please capture a photo first.'); // Show alert if no photo is captured
    }
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.header}>Details for Item {id}</h2>

      {/* Webcam component to capture the photo */}
      <div style={styles.webcamContainer}>
        <Webcam
          audio={false}
          screenshotFormat="image/jpeg"
          ref={webcamRef} // Attach the reference to the webcam
          width="100%"
          videoConstraints={{ facingMode: 'user' }}
        />
      </div>

      {/* Capture Button */}
      <button
        style={styles.button}
        onMouseOver={(e) => (e.target.style.backgroundColor = '#004d40')}
        onMouseOut={(e) => (e.target.style.backgroundColor = '#00796b')}
        onClick={capturePhoto}
      >
        Capture Photo
      </button>

      {/* Show the captured photo */}
      {photo && (
        <div style={styles.photoContainer}>
          <img src={photo} alt="Captured" style={styles.capturedImage} />
        </div>
      )}

      {/* Button to navigate to the PhotoResult page */}
      <button
        style={styles.button}
        onMouseOver={(e) => (e.target.style.backgroundColor = '#004d40')}
        onMouseOut={(e) => (e.target.style.backgroundColor = '#00796b')}
        onClick={handleViewPhoto}
      >
        View Photo Result
      </button>

      {/* Display Alert if no photo is captured */}
      {!photo && (
        <div style={styles.alertText}>
          <p>⚠️ Please capture a photo first to view the result.</p>
        </div>
      )}
    </div>
  );
};

export default DetailsPage;