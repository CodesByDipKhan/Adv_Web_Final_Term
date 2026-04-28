import React from 'react';
import { useStudents } from '../context/StudentContext';

// Lab 02: Live search. Reads/writes searchQuery from context.
function SearchBar() {
  const { searchQuery, setSearchQuery } = useStudents();

  return (
    <div className="search-bar">
      <span className="search-icon">🔍</span>
      <input
        type="text"
        placeholder="Search by name or major..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
      />
    </div>
  );
}

export default SearchBar;