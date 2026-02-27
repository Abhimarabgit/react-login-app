import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';  // Import App component
import { BrowserRouter as Router } from 'react-router-dom';  // Wrap app with Router
import 'leaflet/dist/leaflet.css';


const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <Router>
      <App />  {/* Root component that handles routing */}
    </Router>
  </React.StrictMode>
);