import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getAllMaids, getMaidsByLocation, searchMaids } from '../../services/maidService'; // Import maid-specific service functions
import MaidCard from './MaidCard';
import SearchBar from '../SearchBar';

function MaidList({ userAddress }) {
  const [maids, setMaids] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    // Fetch maids based on district or all maids if no district is provided
    fetchMaids(userAddress);
  }, [userAddress]);

  // Fetch maids based on district or all maids if no district is provided
  const fetchMaids = async (address) => {
    const district = address.state_district || address.state_district; // Get the district or city
    const maidData = district ? await getMaidsByLocation(district) : await getAllMaids();
    setMaids(maidData);
  };

  // Handle search automatically on text input
  const handleSearch = async (e) => {
    const query = e.target.value;
    setSearchQuery(query);
    if (query.trim()) {
      const maidData = await searchMaids(query);
      setMaids(maidData);
    } else {
      fetchMaids(userAddress); // Reset to initial maids based on district
    }
  };

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">
        Maids in {userAddress.state_district || userAddress.city} {/* Display district or city */}
      </h1>

      {/* Pin icon to represent location */}
      <div className="mb-4">
        <span className="text-xl">📍</span>
        <span>{userAddress.postcode || ''} </span> {/* Display postcode */}
        <span>{userAddress.city || ''} </span> {/* Display city */}
        <span>{userAddress.road || ''}</span> {/* Display road */}
      </div>

      {/* Search Bar */}
      <SearchBar searchQuery={searchQuery} onSearch={handleSearch} />

      {maids.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {maids.map((maid) => (
            <Link to={`/maid/${maid._id}`} key={maid._id}>
              <MaidCard maid={maid} />
            </Link>
          ))}
        </div>
      ) : (
        <p>No maids found.</p>
      )}
    </div>
  );
}

export default MaidList;
