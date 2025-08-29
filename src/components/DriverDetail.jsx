import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { FaArrowLeft, FaDollarSign, FaStar, FaStarHalfAlt, FaRegStar, FaTimes } from 'react-icons/fa'; // Importing icons

function DriverDetail() {
  const [driver, setDriver] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false); // State for modal visibility
  const { id } = useParams();  // Get the driver ID from the URL
  const navigate = useNavigate();

  useEffect(() => {
    const fetchDriver = async () => {
      try {
        // API call to get the driver details by ID
        const response = await axios.get(`https://driver-backend-jfc1.onrender.com/api/drivers/${id}`);
        setDriver(response.data);
      } catch (error) {
        console.error('Error fetching driver details:', error);
      }
    };

    fetchDriver();
  }, [id]);

  if (!driver) {
    return <div className="text-center py-4">Loading...</div>;  // Show loading message until the data is available
  }

  // Function to render stars based on rating
  const renderRating = (rating) => {
    const fullStars = Math.floor(rating); // Number of full stars
    const halfStar = rating % 1 >= 0.5; // Check if there's a half star
    const emptyStars = 5 - fullStars - (halfStar ? 1 : 0); // Remaining empty stars

    return (
      <div className="flex gap-1">
        {Array(fullStars).fill(<FaStar className="text-yellow-500" />)}
        {halfStar && <FaStarHalfAlt className="text-yellow-500" />}
        {Array(emptyStars).fill(<FaRegStar className="text-yellow-500" />)}
      </div>
    );
  };

  // Function to open modal
  const openModal = () => setIsModalOpen(true);

  // Function to close modal
  const closeModal = () => setIsModalOpen(false);

  return (
    <div className="container mx-auto p-1">
      {/* Back button with reduced gap */}
      <button
        onClick={() => navigate('/')}
        className="mb-2 px-4 text-black rounded-md flex items-center hover:bg-gray-800 transition duration-300"
      >
        <FaArrowLeft className="mr-3" /> {/* Left arrow icon */}
        Back
      </button>

      {/* Driver Detail Card */}
      <div className="bg-white p-8 shadow-xl rounded-lg max-w-4xl mx-auto">
        {/* Driver Info Row: Left side - Image, Right side - Name */}
        <div className="flex items-center gap-8 mb-6">
          <img
            src={driver.photoUrl || 'https://via.placeholder.com/150'}  // Use a placeholder image if no photoUrl is available
            alt={driver.name}
            className="w-24 h-24 rounded-full border-4 border-blue-500"  // Reduced image size
          />
          <div>
            <h2 className="text-3xl font-semibold text-gray-800">{driver.name}</h2>
            <p className="text-lg text-gray-600">Location: {driver.city || 'N/A'}</p>

            {/* Availability mark */}
            <div className="flex items-center mt-2">
              <div className="w-3 h-3 bg-green-500 rounded-full mr-2"></div>
              <span className="text-sm text-gray-600">Available</span>
            </div>
          </div>
        </div>

        {/* Driver Details Section */}
        <div className="space-y-4">
          <p className="text-lg text-gray-700"><strong>Experience:</strong> {driver.experience || '5 years'}</p>
          <p className="text-lg text-gray-700"><strong>Age:</strong> {driver.age || 'N/A'}</p>
          <p className="text-lg text-gray-700"><strong>License:</strong> {driver.license || 'N/A'}</p>
          <p className="text-lg text-gray-700"><strong>Vehicle Types:</strong> {driver.vehicleTypes.join(', ') || 'N/A'}</p>
          <p className="text-lg text-gray-700">
            <strong>Rating:</strong> {renderRating(driver.rating || 4.5)} {/* Display stars instead of numeric rating */}
          </p>
          
          {/* Average cost line */}
          <p className="text-lg text-gray-700 mt-4 flex items-center">
            <FaDollarSign className="mr-2 text-green-600" /> <strong>Average Cost:</strong> $10 per day
          </p>
        </div>

        {/* Driver Reviews */}
        <div className="mt-6 space-y-4">
          <h3 className="text-2xl font-semibold text-gray-800">Reviews</h3>
          {driver.reviews.map((review) => (
            <div key={review._id} className="border-t pt-4">
              <p className="font-semibold text-gray-700">{review.username}</p>
              <p className="text-sm text-gray-600">Rating: {renderRating(review.rating)}</p> {/* Rating as stars */}
              <p className="text-gray-700">{review.comment}</p>
            </div>
          ))}
        </div>

        {/* Redesigned Action Buttons */}
        <div className="flex gap-6 mt-6 justify-center">
          <button
            onClick={openModal}
            className="px-8 py-4 bg-blue-600 text-white text-lg rounded-md hover:bg-blue-700 transition duration-300 transform hover:scale-105"
          >
            Rent Now
          </button>
          <button
            onClick={openModal}
            className="px-8 py-4 bg-green-600 text-white text-lg rounded-md hover:bg-green-700 transition duration-300 transform hover:scale-105"
          >
            Hire Driver
          </button>
        </div>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex justify-center items-center z-50">
          <div className="bg-white p-8 rounded-lg max-w-md w-full relative">
            <button
              onClick={closeModal}
              className="absolute top-2 right-2 text-gray-700 hover:text-gray-900"
            >
              <FaTimes className="text-xl" />
            </button>
            <h2 className="text-2xl font-semibold text-center text-gray-800 mb-4">
              Direct Rent/Hire feature coming soon!
            </h2>
            <p className="text-lg text-gray-700 mb-4 text-center">
              Contact us for booking or renting. You can reach us at:
            </p>
            <p className="text-center text-lg text-blue-600">Email: example@mail.com</p>
            <p className="text-center text-lg text-blue-600">Phone: +1 234 567 890</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default DriverDetail;
