import React from 'react'
import { Route, Routes } from 'react-router-dom';
import Navbar from './components/shared/Navbar';

function App() {
  return (
    <>
      <Routes>
        <Route path='/' element={<Navbar />} />
      </Routes>
    </>
  );
}

export default App;