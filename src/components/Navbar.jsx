import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';

export default function Navbar() {
  const { cart } = useApp();
  const navigate = useNavigate();

  const [isProductsOpen, setIsProductsOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  // Dynamic cart count calculation
  const totalCartCount = Object.values(cart || {}).reduce(
    (total, count) => total + count,
    0
  );

  const categories = ['Furniture', 'Beauty', 'Grocery', 'Fragrances'];

  const handleCategoryClick = (category) => {
    setIsProductsOpen(false);
    navigate(`/products?category=${category.toLowerCase()}`);
  };

  return (
    <nav
      style={{
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        height: '64px',
        width: '100%',
        padding: '0 2rem',
        backgroundColor: '#ffffff',
        borderBottom: '1px solid #e5e7eb',
        position: 'sticky',
        top: 0,
        zIndex: 1000,
        boxSizing: 'border-box'
      }}
    >
      {/* 1. Left: Brand Logo */}
      <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center' }}>
        <Link
          to="/"
          style={{
            display: 'inline-flex',
            flexDirection: 'row',
            alignItems: 'center',
            gap: '0.5rem',
            textDecoration: 'none',
            fontWeight: 800,
            fontSize: '1.25rem',
            color: '#059669'
          }}
        >
          <span>🛍️</span>
          <span>InstaGrocery</span>
        </Link>
      </div>

      {/* 2. Center: Clickable Products Link + Dropdown Arrow */}
      <div
        style={{ position: 'relative', display: 'flex', alignItems: 'center' }}
        onMouseEnter={() => setIsProductsOpen(true)}
        onMouseLeave={() => setIsProductsOpen(false)}
      >
        <div
          style={{
            display: 'inline-flex',
            flexDirection: 'row',
            alignItems: 'center',
            gap: '0.35rem',
            padding: '0.5rem'
          }}
        >
          <Link
            to="/products"
            style={{
              textDecoration: 'none',
              fontSize: '0.95rem',
              fontWeight: 600,
              color: '#374151',
              display: 'inline-block'
            }}
            onClick={() => setIsProductsOpen(false)}
          >
            Products
          </Link>

          <button
            type="button"
            onClick={() => setIsProductsOpen((prev) => !prev)}
            aria-label="Toggle Products Menu"
            style={{
              background: 'transparent',
              border: 'none',
              color: '#374151',
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '2px',
              margin: 0
            }}
          >
            <svg
              width="12"
              height="12"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{
                transform: isProductsOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                transition: 'transform 0.2s ease',
                display: 'block'
              }}
            >
              <polyline points="6 9 12 15 18 9"></polyline>
            </svg>
          </button>
        </div>

        {/* Dropdown Menu */}
        {isProductsOpen && (
          <div
            style={{
              position: 'absolute',
              top: '100%',
              left: '50%',
              transform: 'translateX(-50%)',
              paddingTop: '8px',
              zIndex: 1010
            }}
          >
            <div
              style={{
                backgroundColor: '#ffffff',
                minWidth: '150px',
                boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
                borderRadius: '8px',
                border: '1px solid #e5e7eb',
                padding: '0.5rem 0'
              }}
            >
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => handleCategoryClick(cat)}
                  style={{
                    width: '100%',
                    textAlign: 'left',
                    background: 'transparent',
                    border: 'none',
                    padding: '0.6rem 1rem',
                    fontSize: '0.9rem',
                    color: '#4b5563',
                    cursor: 'pointer',
                    display: 'block'
                  }}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* 3. Right: Profile & Cart */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'center',
          gap: '1.25rem'
        }}
      >
        {/* Profile Dropdown */}
        <div
          style={{ position: 'relative', display: 'flex', alignItems: 'center' }}
          onMouseEnter={() => setIsProfileOpen(true)}
          onMouseLeave={() => setIsProfileOpen(false)}
        >
          <button
            type="button"
            onClick={() => setIsProfileOpen((prev) => !prev)}
            aria-label="User Profile"
            style={{
              background: 'transparent',
              border: 'none',
              color: '#374151',
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '0.4rem',
              borderRadius: '50%',
              margin: 0
            }}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{ display: 'block' }}
            >
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
          </button>

          {isProfileOpen && (
            <div
              style={{
                position: 'absolute',
                top: '100%',
                right: 0,
                paddingTop: '8px',
                zIndex: 1010
              }}
            >
              <div
                style={{
                  backgroundColor: '#ffffff',
                  minWidth: '130px',
                  boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
                  borderRadius: '8px',
                  border: '1px solid #e5e7eb',
                  padding: '0.4rem 0'
                }}
              >
                <Link
                  to="/profile"
                  onClick={() => setIsProfileOpen(false)}
                  style={{
                    display: 'block',
                    padding: '0.6rem 1rem',
                    fontSize: '0.9rem',
                    color: '#374151',
                    textDecoration: 'none',
                    fontWeight: 500,
                    whiteSpace: 'nowrap'
                  }}
                >
                  My Profile
                </Link>
              </div>
            </div>
          )}
        </div>

        {/* Cart Pill */}
        <Link
          to="/cart"
          style={{
            display: 'inline-flex',
            flexDirection: 'row',
            alignItems: 'center',
            gap: '0.45rem',
            backgroundColor: '#059669',
            color: '#ffffff',
            textDecoration: 'none',
            padding: '0.45rem 0.85rem',
            borderRadius: '20px',
            fontSize: '0.9rem',
            fontWeight: 600
          }}
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ display: 'block' }}
          >
            <circle cx="9" cy="21" r="1"></circle>
            <circle cx="20" cy="21" r="1"></circle>
            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
          </svg>
          <span
            style={{
              backgroundColor: '#ffffff',
              color: '#059669',
              borderRadius: '50%',
              width: '20px',
              height: '20px',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '0.75rem',
              fontWeight: 800
            }}
          >
            {totalCartCount}
          </span>
        </Link>
      </div>
    </nav>
  );
}