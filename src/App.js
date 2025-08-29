// src/App.js
import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import DriverList from './components/DriverList';
import DriverDetail from './components/DriverDetail';
import Navbar from './pages/Navbar'; // Import Navbar component
import Dashboard from './components/Dashboard';
import HomePage from './pages/HomePage';
import MaidDashboard from './components/maid/MaidDashboard';
import MaidDetail from './components/maid/MaidDetail';


function App() {
  return (
    <Router>
      <div>
        {/* Navbar is always visible */}
        <Navbar />

        <div className="pt-16"> {/* Add padding top to prevent content from being hidden behind navbar */}
          <Routes>
          <Route path="/" element={<HomePage />} />
            <Route path="/driver-dashboard" element={<Dashboard />} />
            <Route path="/maid-dashboard" element={<MaidDashboard />} />


            <Route path="/driver/:id" element={<DriverDetail />} />
            <Route path="/maid/:id" element={<MaidDetail />} />


          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
