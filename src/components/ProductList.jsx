import React from 'react';
import ProductCard from './ProductCard.jsx';

function ProductList({ products, onAddToCart }) {
  if (products.length === 0) {
    return (
      <div className="product-list__empty">
        <p className="product-list__empty-title">No products found</p>
        <p className="product-list__empty-subtitle">
          Try a different search term or clear the category filter.
        </p>
      </div>
    );
  }

  return (
    <div className="product-list">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} onAddToCart={onAddToCart} />
      ))}
    </div>
  );
}

export default ProductList;
