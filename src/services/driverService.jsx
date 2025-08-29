// src/services/driverService.js
import axios from 'axios';

// const API_URL = 'http://localhost:5000/api/drivers';
const API_URL = 'https://driver-backend-jfc1.onrender.com/api/drivers';


export const getAllDrivers = async () => {
  const response = await axios.get(API_URL);
  return response.data;
};

export const getDriversByLocation = async (city) => {
  const response = await axios.get(`${API_URL}/location?city=${city}`);
  return response.data;
};

export const searchDrivers = async (query) => {
  const response = await axios.get(`${API_URL}/search?search=${query}`);
  return response.data;
};
