import React from "react";

export default function ProductCard({ product, onAddToCart }) {
  const { id, title, price, rating, reviews, icon } = product;

  const renderStars = (count) => {
    return "★".repeat(count) + "☆".repeat(Math.max(0, 5 - count));
  };

  return (
    <article className="product-card">
      <div className="product-thumb">
        <span className="product-emoji" role="img" aria-label={title}>
          {icon}
        </span>
      </div>

      <h3 className="product-title">{title}</h3>
      <p className="product-price">${price.toFixed(2)}</p>

      <div className="product-rating">
        <span className="stars">{renderStars(rating)}</span>
        <span className="reviews-count">({reviews})</span>
      </div>

      <button
        type="button"
        className="add-to-cart-btn"
        onClick={() => onAddToCart(product)}
        data-product-id={id}
      >
        Add to Cart
      </button>
    </article>
  );
}