// src/components/Navbar.js
import React from 'react';
import { FaHome } from 'react-icons/fa'; // Example of a small icon (home)

function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 bg-gray-800 p-2 shadow-md z-50">
      <div className="container mx-auto flex justify-between items-center">
        {/* Icon (small) */}
        <div className="text-white text-xl">
          <FaHome />
        </div>

        {/* Optionally, you can add links or other content here */}
        <div className="text-white text-sm">
        Driver
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
