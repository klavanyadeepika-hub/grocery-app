import React, { useState, useMemo } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { mockProducts } from '../data/productsData';
import QuantityControl from '../components/QuantityControl';
import './Products.css';

export default function Products() {
  const [searchParams, setSearchParams] = useSearchParams();

  // State for search and sorting
  const [searchTerm, setSearchTerm] = useState('');
  const [sortOption, setSortOption] = useState('default');

  // Category comes from URL query parameter (or "all")
  const selectedCategory = searchParams.get('category') || 'all';

  // Get unique list of categories for dropdown filter
  const categories = useMemo(() => {
    return ['all', ...new Set(mockProducts.map((p) => p.category.toLowerCase()))];
  }, []);

  // Handler to sync category dropdown with URL search params
  const handleCategoryChange = (e) => {
    const val = e.target.value;
    if (val === 'all') {
      setSearchParams({});
    } else {
      setSearchParams({ category: val });
    }
  };

  // Filter products by search term & category
  const filteredProducts = mockProducts.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.description.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesCategory =
      selectedCategory === 'all' ||
      product.category.toLowerCase() === selectedCategory.toLowerCase();

    return matchesSearch && matchesCategory;
  });

  // Sort filtered products
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortOption === 'price-low-high') return a.price - b.price;
    if (sortOption === 'price-high-low') return b.price - a.price;
    if (sortOption === 'rating-high-low') return (b.rating || 0) - (a.rating || 0);
    return 0;
  });

  return (
    <div className="products-page-container">
      {/* Page Header */}
      <div className="products-header">
        <h2>
          {selectedCategory !== 'all'
            ? `${selectedCategory.toUpperCase()} Products`
            : 'All Products'}
        </h2>
        <span className="products-count">
          Showing {sortedProducts.length} items
        </span>
      </div>

      {/* Control Bar: Search Input, Category Filter, and Sort Selector */}
      <div className="products-filter-bar">
        {/* Search Box */}
        <div className="search-box">
          <svg
            className="search-icon"
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input
            type="text"
            placeholder="Search products..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          {searchTerm && (
            <button
              className="clear-search-btn"
              onClick={() => setSearchTerm('')}
            >
              ✕
            </button>
          )}
        </div>

        {/* Filter Controls */}
        <div className="filter-controls">
          <select
            value={selectedCategory.toLowerCase()}
            onChange={handleCategoryChange}
            className="filter-select"
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat === 'all' ? 'All Categories' : cat.charAt(0).toUpperCase() + cat.slice(1)}
              </option>
            ))}
          </select>

          <select
            value={sortOption}
            onChange={(e) => setSortOption(e.target.value)}
            className="filter-select"
          >
            <option value="default">Sort by: Featured</option>
            <option value="price-low-high">Price: Low to High</option>
            <option value="price-high-low">Price: High to Low</option>
            <option value="rating-high-low">Rating: High to Low</option>
          </select>
        </div>
      </div>

      {/* Grid Display */}
      {sortedProducts.length === 0 ? (
        <div className="no-products-found">
          <h3>No products match your search.</h3>
          <p>Try searching with a different keyword or resetting filters.</p>
          <button
            className="reset-filters-btn"
            onClick={() => {
              setSearchTerm('');
              setSearchParams({});
              setSortOption('default');
            }}
          >
            Reset All Filters
          </button>
        </div>
      ) : (
        <div className="all-products-grid">
          {sortedProducts.map((product) => (
            <div key={product.id} className="product-card">
              <div className="product-image-box">
                <img src={product.image} alt={product.name} />
                <span className="product-tag">{product.type}</span>
              </div>
              <div className="product-details">
                <h4>{product.name}</h4>
                <p className="product-desc">{product.description}</p>
                <Link to={`/product/${product.id}`} className="tile-detail-link">
                  View details
                </Link>
                <div className="product-footer">
                  <span className="product-price">${product.price}</span>
                  <QuantityControl productId={product.id} />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}