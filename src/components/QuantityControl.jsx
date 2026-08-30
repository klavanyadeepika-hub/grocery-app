import React from 'react';
import { useApp } from '../context/AppContext';
import './QuantityControl.css';

export default function QuantityControl({ productId }) {
  const { cart, addToCart, removeFromCart } = useApp();
  const count = cart[productId] || 0;

  if (count === 0) {
    return (
      <button className="qty-add-btn" onClick={() => addToCart(productId)}>
        Add to Cart
      </button>
    );
  }

  return (
    <div className="qty-control-box">
      <button className="qty-btn" onClick={() => removeFromCart(productId)}>
        −
      </button>
      <span className="qty-count">{count}</span>
      <button className="qty-btn" onClick={() => addToCart(productId)}>
        +
      </button>
    </div>
  );
}