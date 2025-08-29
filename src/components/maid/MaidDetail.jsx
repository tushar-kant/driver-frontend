// src/components/MaidDetail.js
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { FaArrowLeft, FaDollarSign, FaStar, FaStarHalfAlt, FaRegStar, FaTimes } from 'react-icons/fa';

function MaidDetail() {
  const [maid, setMaid] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { id } = useParams();  
  const navigate = useNavigate();

  useEffect(() => {
    const fetchMaid = async () => {
      try {
        const response = await axios.get(`https://driver-backend-jfc1.onrender.com/api/maids/${id}`);
        setMaid(response.data);
      } catch (error) {
        console.error('Error fetching maid details:', error);
      }
    };

    fetchMaid();
  }, [id]);

  if (!maid) {
    return <div className="text-center py-4">Loading...</div>;
  }

  const renderRating = (rating) => {
    const fullStars = Math.floor(rating);
    const halfStar = rating % 1 >= 0.5;
    const emptyStars = 5 - fullStars - (halfStar ? 1 : 0);

    return (
      <div className="flex gap-1">
        {Array(fullStars).fill(<FaStar className="text-yellow-500" />)}
        {halfStar && <FaStarHalfAlt className="text-yellow-500" />}
        {Array(emptyStars).fill(<FaRegStar className="text-yellow-500" />)}
      </div>
    );
  };

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  return (
    <div className="container mx-auto p-1">
      <button
        onClick={() => navigate('/')}
        className="mb-2 px-4 text-black rounded-md flex items-center hover:bg-gray-800 transition duration-300"
      >
        <FaArrowLeft className="mr-3" /> Back
      </button>

      <div className="bg-white p-8 shadow-xl rounded-lg max-w-4xl mx-auto">
        <div className="flex items-center gap-8 mb-6">
          <img
            src={maid.photoUrl || 'https://via.placeholder.com/150'}
            alt={maid.name}
            className="w-24 h-24 rounded-full border-4 border-blue-500"
          />
          <div>
            <h2 className="text-3xl font-semibold text-gray-800">{maid.name}</h2>
            <p className="text-lg text-gray-600">Location: {maid.city || 'N/A'}</p>
            <div className="flex items-center mt-2">
              <div className="w-3 h-3 bg-green-500 rounded-full mr-2"></div>
              <span className="text-sm text-gray-600">Available</span>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <p className="text-lg text-gray-700"><strong>Experience:</strong> {maid.experience || '5 years'}</p>
          <p className="text-lg text-gray-700"><strong>Age:</strong> {maid.age || 'N/A'}</p>
          <p className="text-lg text-gray-700"><strong>services:</strong> {maid.services.join(', ') || 'General Cleaning'}</p>
          <p className="text-lg text-gray-700">
            <strong>Rating:</strong> {renderRating(maid.rating || 4.5)}
          </p>
          
          <p className="text-lg text-gray-700 mt-4 flex items-center">
            <FaDollarSign className="mr-2 text-green-600" /> <strong>Hourly Rate:</strong> $15 per hour
          </p>
        </div>

        <div className="mt-6 space-y-4">
          <h3 className="text-2xl font-semibold text-gray-800">Reviews</h3>
          {maid.reviews.map((review) => (
            <div key={review._id} className="border-t pt-4">
              <p className="font-semibold text-gray-700">{review.user}</p>
              <p className="text-sm text-gray-600">Rating: {renderRating(review.rating)}</p>
              <p className="text-gray-700">{review.review}</p>
            </div>
          ))}
        </div>

        <div className="flex gap-6 mt-6 justify-center">
          <button
            onClick={openModal}
            className="px-6 py-2 bg-blue-600 text-white text-lg rounded-md hover:bg-blue-700 transition duration-300 transform hover:scale-105"
          >
            Hire Now
          </button>
          <button
            onClick={openModal}
            className="px-6 py-2 bg-green-600 text-white text-lg rounded-md hover:bg-green-700 transition duration-300 transform hover:scale-105"
          >
            Book Appointment
          </button>
        </div>
      </div>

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
              Booking feature coming soon!
            </h2>
            <p className="text-lg text-gray-700 mb-4 text-center">
              Contact us to hire or book an appointment. Reach us at:
            </p>
            <p className="text-center text-lg text-blue-600">Email: example@mail.com</p>
            <p className="text-center text-lg text-blue-600">Phone: +1 234 567 890</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default MaidDetail;
