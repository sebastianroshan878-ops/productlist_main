import React from 'react';
import categoryMeta from '../data/categoryMeta.js';

function CategoryShowcase({ categories, onSelectCategory }) {
  const realCategories = categories.filter((c) => c !== 'All');

  return (
    <section className="category-showcase" id="categories">
      <div className="category-showcase__header">
        <h2 className="category-showcase__title">Shop by Category</h2>
        <p className="category-showcase__subtitle">
          Jump straight to what you're looking for.
        </p>
      </div>

      <div className="category-showcase__grid">
        {realCategories.map((category) => {
          const meta = categoryMeta[category] || { icon: '🛍️', blurb: 'Explore products' };
          return (
            <button
              type="button"
              key={category}
              className="category-showcase__card"
              onClick={() => onSelectCategory(category)}
            >
              <span className="category-showcase__icon">{meta.icon}</span>
              <span className="category-showcase__name">{category}</span>
              <span className="category-showcase__blurb">{meta.blurb}</span>
            </button>
          );
        })}
      </div>
    </section>
  );
}

export default CategoryShowcase;
