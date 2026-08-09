import React from 'react';

function SortOptions({ sortBy, onSortChange }) {
  return (
    <div className="sort-options">
      <label htmlFor="sort-select" className="sort-options__label">
        Sort by
      </label>
      <select
        id="sort-select"
        className="sort-options__select"
        value={sortBy}
        onChange={(e) => onSortChange(e.target.value)}
      >
        <option value="default">Featured</option>
        <option value="price-low-high">Price: Low to High</option>
        <option value="price-high-low">Price: High to Low</option>
        <option value="rating">Rating: High to Low</option>
      </select>
    </div>
  );
}

export default SortOptions;
