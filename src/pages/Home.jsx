import React, { useState, useEffect } from 'react';
import CategorySlider from '../components/CategorySlider';
import { mockProducts } from '../data/productsData';
import './Home.css';

const carouselItems = [
  {
    id: 1,
    badge: 'Coming Soon',
    title: 'Beauty Essentials',
    discount: '20% OFF',
    code: 'GLOW20',
    launchDate: 'Launching Sep 12',
    bg: '#fef9c3', // Light yellow theme
    image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=500',
    category: 'beauty'
  },
  {
    id: 2,
    badge: 'Coming Soon',
    title: 'Luxury Fragrances',
    discount: '10% OFF',
    code: 'LUX10',
    launchDate: 'Launching Sep 10',
    bg: '#fce7f3', // Light pink theme
    image: 'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=500',
    category: 'fragrances'
  },
  {
    id: 3,
    badge: 'Special Offer',
    title: 'Modern Furniture',
    discount: '15% OFF',
    code: 'HOME15',
    launchDate: 'Available Now',
    bg: '#e0f2fe', // Light blue theme
    image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=500',
    category: 'furniture'
  }
];

export default function Home() {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Auto-play promo carousel every 4 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % carouselItems.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const activeItem = carouselItems[currentIndex];
  const categories = [...new Set(mockProducts.map((p) => p.category))];

  return (
    <div className="home-container">
      {/* Welcome Header */}
      <div className="welcome-header">
        <h1 className="hero-title">Welcome to online shopping</h1>
        <p className="hero-subtitle">We serve you immediate</p>
      </div>

      {/* Promo Discount Banner Carousel */}
      <div
        className="carousel-card"
        style={{ backgroundColor: activeItem.bg }}
      >
        <div className="carousel-content-left">
          <span className="badge">{activeItem.badge}</span>
          <h2>{activeItem.title}</h2>
          <span className="discount-text">{activeItem.discount}</span>
        </div>

        <div className="carousel-content-center">
          <div className="promo-box">
            <span className="promo-label">Code:</span>
            <span className="promo-code">{activeItem.code}</span>
          </div>
          <span className="launch-tag">{activeItem.launchDate}</span>
          <button className="cta-button">Explore Category →</button>
        </div>

        <div className="carousel-image-container">
          <img
            src={activeItem.image}
            alt={activeItem.title}
            className="carousel-image"
          />
        </div>
      </div>

      {/* Carousel Navigation Dots */}
      <div className="dots-container">
        {carouselItems.map((_, index) => (
          <button
            key={index}
            className={`dot ${index === currentIndex ? 'active' : ''}`}
            onClick={() => setCurrentIndex(index)}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      {/* Horizontal Product Sliders Section */}
      <div
        className="home-categories-wrapper"
        style={{ width: '100%', maxWidth: '950px', marginTop: '2rem' }}
      >
        {categories.map((cat) => (
          <CategorySlider
            key={cat}
            categoryName={cat}
            products={mockProducts.filter((p) => p.category === cat)}
          />
        ))}
      </div>
    </div>
  );
}