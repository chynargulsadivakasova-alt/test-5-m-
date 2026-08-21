import React from 'react';

function SearchInput({ searchTerm, setSearchTerm }) {
  return (
    <div style={{ marginBottom: '15px' }}>
      <input
        type="text"
        placeholder="Искать по имени"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        style={{
          width: '100%',
          padding: '10px',
          fontSize: '16px',
          borderRadius: '6px',
          border: '1px solid #ccc',
          boxSizing: 'border-box'
        }}
      />
    </div>
  );
}

export default SearchInput;