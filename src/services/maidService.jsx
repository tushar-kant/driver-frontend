import axios from 'axios';

// const API_URL = 'http://localhost:5000/api/maids';
const API_URL = 'https://driver-backend-jfc1.onrender.com/api/maids';

export const getAllMaids = async () => {
  const response = await axios.get(API_URL);
  return response.data;
};

export const getMaidsByLocation = async (city) => {
  const response = await axios.get(`${API_URL}/location?city=${city}`);
  return response.data;
};

export const searchMaids = async (query) => {
  const response = await axios.get(`${API_URL}/search?search=${query}`);
  return response.data;
};
