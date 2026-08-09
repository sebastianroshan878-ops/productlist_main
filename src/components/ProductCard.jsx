import React, { useState } from 'react';
import categoryMeta from '../data/categoryMeta.js';

function ProductCard({ product, onAddToCart }) {
  const { name, price, category, rating, icon, image } = product;
  const [imageFailed, setImageFailed] = useState(false);
  const color = (categoryMeta[category] && categoryMeta[category].color) || '14213d';
  const showPhoto = image && !imageFailed;

  return (
    <article className="product-card">
      <div className="product-card__image-wrap">
        {showPhoto ? (
          <img
            src={image}
            alt={name}
            className="product-card__image"
            loading="lazy"
            onError={() => setImageFailed(true)}
          />
        ) : (
          <div
            className="product-card__icon-tile"
            style={{ background: `#${color}` }}
          >
            <span className="product-card__icon">{icon}</span>
          </div>
        )}
        <span className="product-card__category">{category}</span>
      </div>

      <div className="product-card__body">
        <h3 className="product-card__name">{name}</h3>

        <div className="product-card__rating">
          <span className="product-card__rating-badge">★ {rating.toFixed(1)}</span>
        </div>

        <div className="product-card__price-tag">
          <span className="product-card__price">₹{price.toLocaleString('en-IN')}</span>
        </div>

        <button
          type="button"
          className="product-card__cta"
          onClick={() => onAddToCart(product)}
        >
          Add to Cart
        </button>
      </div>
    </article>
  );
}

export default ProductCard;
