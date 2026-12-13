import React, { useState } from "react";

const defaultProducts = [
  {
    id: 1,
    title: "Wireless Headphones",
    price: 199.0,
    category: "Electronics",
    rating: 5,
    reviews: 6,
    icon: "🎧",
  },
  {
    id: 2,
    title: "Smart Watch",
    price: 189.0,
    category: "Electronics",
    rating: 4,
    reviews: 2,
    icon: "⌚",
  },
  {
    id: 3,
    title: "Mechanical Keyboard",
    price: 149.0,
    category: "Electronics",
    rating: 4,
    reviews: 3,
    icon: "⌨️",
  },
  {
    id: 4,
    title: "USB-C Hub",
    price: 89.0,
    category: "Electronics",
    rating: 4,
    reviews: 1,
    icon: "🔌",
  },
];

export function useProductsState() {
  const [products, setProducts] = useState(defaultProducts);
  return { products, setProducts };
}