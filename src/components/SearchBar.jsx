import React from 'react';

function SearchBar({ value, onChange }) {
  return (
    <div className="search-bar">
      <span className="search-bar__icon">⌕</span>
      <input
        type="text"
        className="search-bar__input"
        placeholder="Search for products..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-label="Search products by name"
      />
    </div>
  );
}

export default SearchBar;
