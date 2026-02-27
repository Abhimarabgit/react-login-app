import React from 'react';
import { Routes, Route } from 'react-router-dom';
import LoginPage from './LoginPage';
import ListPage from './ListPage';
import DetailsPage from './DetailsPage';
import PhotoResultPage from './PhotoResultPage';

function App() {
  return (
    <div className="App">
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/list" element={<ListPage />} />
        <Route path="/details/:id" element={<DetailsPage />} />
        <Route path="/photo-result" element={<PhotoResultPage />} />
      </Routes>
    </div>
  );
}

export default App;