import React from "react";
import ProductCard from "./ProductCard";

export default function ProductGrid({ products, onAddToCart }) {
  return (
    <section className="product-grid-section">
      <h2 className="grid-heading">Product Grid</h2>

      {products.length === 0 ? (
        <div className="empty-products">No matching products found.</div>
      ) : (
        <div className="product-grid">
          {products.map((item) => (
            <ProductCard
              key={item.id}
              product={item}
              onAddToCart={onAddToCart}
            />
          ))}
        </div>
      )}
    </section>
  );
}