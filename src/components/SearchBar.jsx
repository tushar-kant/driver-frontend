// src/components/SearchBar.js
import React from 'react';

function SearchBar({ searchQuery, onSearch }) {
  return (
    <div className="mb-4">
      <input
        type="text"
        placeholder="Search by city name or pincode..."
        className="p-2 border border-gray-300 rounded-md w-full mb-2"
        value={searchQuery}
        onChange={onSearch} // Automatically search on text input
      />
    </div>
  );
}

export default SearchBar;
