// ./src/App.js
import React from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import People from './Pages/people';

function App() {
  return (
    <Routes>
      <Route path='/people' element={<People />} />
      <Route path="*" element={<Navigate to="/people" replace />} />
    </Routes>
  );
}

export default App;