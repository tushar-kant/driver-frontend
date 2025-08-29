import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom'; // Import Link from react-router-dom
import { getAllDrivers, getDriversByLocation, searchDrivers } from '../services/driverService';
import DriverCard from './DriverCard';
import SearchBar from './SearchBar';

function DriverList({ userAddress }) {
  const [drivers, setDrivers] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    // Fetch drivers based on district or all drivers if no district is provided
    fetchDrivers(userAddress);
  }, [userAddress]); // Trigger fetching drivers when userAddress changes

  // Fetch drivers based on district or all drivers if no district is provided
  const fetchDrivers = async (address) => {
    const district = address.state_district || address.state_district; // Get the district
    const driverData = district ? await getDriversByLocation(district) : await getAllDrivers();
    setDrivers(driverData);
  };

  // Handle search automatically on text input
  const handleSearch = async (e) => {
    const query = e.target.value;
    setSearchQuery(query);
    if (query.trim()) {
      const driverData = await searchDrivers(query);
      setDrivers(driverData);
    } else {
      fetchDrivers(userAddress); // Reset to initial drivers based on district
    }
  };

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">
        Drivers in {userAddress.state_district || userAddress.state_district} {/* Display district */}
      </h1>

      {/* Pin icon to represent district */}
      <div className="mb-4">
        <span className="text-xl">📍</span> {/* Use a pin emoji */}
        <span>{userAddress.postcode || userAddress.postcode}</span> {/* Display district name */}
        <span>{userAddress.city || userAddress.city}</span> {/* Display district name */}
        <span>{userAddress.road || userAddress.road}</span> {/* Display district name */}


      </div>

      {/* Search Bar */}
      <SearchBar searchQuery={searchQuery} onSearch={handleSearch} />

      {drivers.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {drivers.map((driver) => (
            <Link to={`/driver/${driver._id}`} key={driver._id}>
              <DriverCard driver={driver} />
            </Link>
          ))}
        </div>
      ) : (
        <p>No drivers found.</p>
      )}
    </div>
  );
}

export default DriverList;
