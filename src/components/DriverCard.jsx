// src/components/DriverCard.js
import React from 'react';

function DriverCard({ driver }) {
  const dummyImage = 'https://via.placeholder.com/150'; // Dummy image URL

  // Helper function to render stars based on rating
  const renderStars = (rating) => {
    const stars = [];
    for (let i = 0; i < 5; i++) {
      stars.push(
        <svg
          key={i}
          xmlns="http://www.w3.org/2000/svg"
          className={`h-5 w-5 ${i < rating ? 'text-yellow-500' : 'text-gray-300'}`}
          fill="currentColor"
          viewBox="0 0 20 20"
          aria-hidden="true"
        >
          <path
            d="M10 15l-3.535 2.209 1.351-4.274-3.535-2.73h4.363l1.351-4.274 1.351 4.274h4.363l-3.535 2.73 1.351 4.274L10 15z"
          />
        </svg>
      );
    }
    return stars;
  };

  return (
    <div className="border rounded-lg p-4 flex items-center">
      <div className="flex-shrink-0 mr-4">
        {/* Displaying the driver's image or fallback to dummy image */}
        <img
          src={driver.photoUrl || dummyImage} // Use fallback image if no photoUrl is available
          alt={driver.name}
          className="w-24 h-24 object-cover rounded-full"
        />
      </div>
      <div>
        <h3 className="text-lg font-semibold">{driver.name}</h3>
        <p className="text-sm text-gray-500">{driver.city}</p>
        <div className="flex mt-1">
          {/* Render rating stars */}
          {renderStars(driver.rating)}
        </div>
      </div>
    </div>
  );
}

export default DriverCard;
