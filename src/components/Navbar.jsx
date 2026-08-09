import React from 'react';
import SearchBar from './SearchBar.jsx';

function Navbar({ searchTerm, onSearchChange, cartCount, onNavClick }) {
  return (
    <header className="navbar">
      <div className="navbar__inner">
        <div className="navbar__brand">
          <span className="navbar__logo">P</span>
          <span className="navbar__title">ProductList</span>
        </div>

        <SearchBar value={searchTerm} onChange={onSearchChange} />

        <nav className="navbar__links">
          <a href="#top" onClick={(e) => onNavClick(e, 'top')}>
            Home
          </a>
          <a href="#shop" onClick={(e) => onNavClick(e, 'shop')}>
            Products
          </a>
          <a href="#categories" onClick={(e) => onNavClick(e, 'categories')}>
            Categories
          </a>
        </nav>

        <div className="navbar__icons">
          <button type="button" className="navbar__icon-btn" aria-label="Wishlist">
            ♡
          </button>
          <button type="button" className="navbar__icon-btn navbar__icon-btn--badge" aria-label="Cart">
            🛒
            <span className="navbar__badge">{cartCount}</span>
          </button>
          <button type="button" className="navbar__icon-btn" aria-label="Account">
            👤
          </button>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
