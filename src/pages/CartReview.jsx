import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { mockProducts } from '../data/productsData';
import QuantityControl from '../components/QuantityControl';
import './CartReview.css';

export default function CartReview() {
  const { cart, profile, saveAddress } = useApp();
  const [addressInput, setAddressInput] = useState('');
  const [isEditingAddress, setIsEditingAddress] = useState(false);

  const cartItems = Object.keys(cart || {})
    .map((id) => {
      const product = mockProducts.find((p) => p.id === parseInt(id));
      return product ? { ...product, count: cart[id] } : null;
    })
    .filter((item) => item && item.count > 0);

  const totalPrice = cartItems.reduce(
    (sum, item) => sum + item.price * item.count,
    0
  );

  const handleAddressSubmit = (e) => {
    e.preventDefault();
    if (addressInput.trim()) {
      saveAddress(addressInput);
      setIsEditingAddress(false);
    }
  };

  return (
    <div className="cart-page-wrapper">
      <main className="cart-main-content">
        {cartItems.length === 0 ? (
          <div className="cart-empty-state">
            <h2>Your Cart is Empty</h2>
            <p>Looks like you haven't added any items yet.</p>
            <Link to="/products" className="continue-shopping-btn">
              Explore Products
            </Link>
          </div>
        ) : (
          <div className="cart-review-container">
            <h2>Review Your Cart</h2>

            <div className="cart-layout">
              {/* Cart Items List */}
              <div className="cart-items-list">
                {cartItems.map((item) => (
                  <div key={item.id} className="cart-item-card">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="cart-item-img"
                    />
                    <div className="cart-item-details">
                      <h4>{item.name}</h4>
                      <p>${item.price} each</p>
                      <Link
                        to={`/product/${item.id}`}
                        className="view-link"
                      >
                        View details
                      </Link>
                    </div>
                    <div className="cart-item-actions">
                      <QuantityControl productId={item.id} />
                      <span className="cart-item-total">
                        ${item.price * item.count}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Order Summary & Address Sidebar */}
              <div className="cart-summary-card">
                <h3>Order Summary</h3>

                <div className="summary-row">
                  <span>Total Amount</span>
                  <span className="total-val">${totalPrice}</span>
                </div>

                <div className="address-section">
                  <h4>Delivery Address</h4>
                  {profile?.address && !isEditingAddress ? (
                    <div className="saved-address-box">
                      <p>{profile.address}</p>
                      <button
                        className="change-addr-btn"
                        onClick={() => setIsEditingAddress(true)}
                      >
                        Edit Address
                      </button>
                    </div>
                  ) : (
                    <form
                      onSubmit={handleAddressSubmit}
                      className="address-form"
                    >
                      <textarea
                        placeholder="Enter complete delivery address..."
                        value={addressInput}
                        onChange={(e) => setAddressInput(e.target.value)}
                        required
                      />
                      <button type="submit" className="save-addr-btn">
                        Save Address
                      </button>
                    </form>
                  )}
                </div>

                <button
                  className="checkout-btn"
                  disabled={!profile?.address}
                >
                  {profile?.address
                    ? 'Proceed to Checkout'
                    : 'Add Address to Continue'}
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}