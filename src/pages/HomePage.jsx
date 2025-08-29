import React from 'react';
import { Link } from 'react-router-dom'; // Import Link for navigation

function HomePage() {
  return (
    <div className="home-page bg-white text-black">
      <div className="container flex flex-col items-center justify-center min-h-screen text-center space-y-6">
        {/* Header Text */}
        <h1 className="text-4xl md:text-5xl font-extrabold text-purple-700 leading-tight">
          Welcome to the Driver and Maid Finder
        </h1>

        {/* Subtitle */}
        <p className="text-lg md:text-xl font-medium text-gray-800">
          Find the best drivers or maids in your area with just a click!
        </p>

        {/* Service Descriptions */}
        <div className="space-y-4">
          <p className="text-md font-medium text-gray-700">
            Looking for a reliable driver to take you anywhere, anytime? We have you covered.
          </p>
          <p className="text-md font-medium text-gray-700">
            Need help at home? Our experienced maids are here to provide top-notch services tailored to your needs.
          </p>
        </div>

        {/* Centered Buttons */}
        <div className="space-x-4">
          {/* Driver Button */}
          <Link to="/driver-dashboard">
            <button
              className="bg-purple-600 text-white font-bold py-3 px-6 rounded-lg shadow-lg hover:bg-purple-700 transition duration-300"
            >
              Get a Driver
            </button>
          </Link>

          {/* Maid Button */}
          <Link to="/maid-dashboard">
            <button
              className="bg-green-600 text-white font-bold py-3 px-6 rounded-lg shadow-lg hover:bg-green-700 transition duration-300"
            >
              Get a Maid
            </button>
          </Link>
        </div>

        {/* Optional: Small text at the bottom */}
        <p className="mt-4 text-sm text-gray-600">
          Powered by <span className="font-semibold">Zyronix Innovations</span>
        </p>
      </div>
    </div>
  );
}

export default HomePage;
