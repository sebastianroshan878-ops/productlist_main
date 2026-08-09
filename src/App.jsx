import React, { useMemo, useState } from 'react';
import PromoStrip from './components/PromoStrip.jsx';
import Navbar from './components/Navbar.jsx';
import HeroBanner from './components/HeroBanner.jsx';
import CategoryShowcase from './components/CategoryShowcase.jsx';
import CategoryFilter from './components/CategoryFilter.jsx';
import SortOptions from './components/SortOptions.jsx';
import ProductList from './components/ProductList.jsx';
import Footer from './components/Footer.jsx';
import products from './data/products.js';
import './App.css';

function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState('default');
  const [cartCount, setCartCount] = useState(0);

  const categories = useMemo(() => {
    const unique = new Set(products.map((p) => p.category));
    return ['All', ...unique];
  }, []);

  const visibleProducts = useMemo(() => {
    let result = products.filter((p) =>
      p.name.toLowerCase().includes(searchTerm.trim().toLowerCase())
    );

    if (selectedCategory !== 'All') {
      result = result.filter((p) => p.category === selectedCategory);
    }

    switch (sortBy) {
      case 'price-low-high':
        result = [...result].sort((a, b) => a.price - b.price);
        break;
      case 'price-high-low':
        result = [...result].sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        result = [...result].sort((a, b) => b.rating - a.rating);
        break;
      default:
        break;
    }

    return result;
  }, [searchTerm, selectedCategory, sortBy]);

  const handleAddToCart = (product) => {
    console.log(product.name);
    setCartCount((count) => count + 1);
  };

  const scrollToId = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleCategoryPick = (category) => {
    setSelectedCategory(category);
    scrollToId('shop');
  };

  const handleNavClick = (e, id) => {
    e.preventDefault();
    scrollToId(id);
  };

  return (
    <div className="app">
      <PromoStrip />
      <Navbar
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        cartCount={cartCount}
        onNavClick={handleNavClick}
      />

      <HeroBanner onShopNow={() => scrollToId('shop')} />

      <main className="app__main">
        <CategoryShowcase categories={categories} onSelectCategory={handleCategoryPick} />

        <section id="shop" className="app__shop">
          <div className="app__toolbar">
            <CategoryFilter
              categories={categories}
              selectedCategory={selectedCategory}
              onSelectCategory={setSelectedCategory}
            />
            <SortOptions sortBy={sortBy} onSortChange={setSortBy} />
          </div>

          <p className="app__results-count">
            {visibleProducts.length} product{visibleProducts.length !== 1 ? 's' : ''}
          </p>

          <ProductList products={visibleProducts} onAddToCart={handleAddToCart} />
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default App;
