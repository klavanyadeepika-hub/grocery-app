import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { mockProducts } from '../data/productsData';
import QuantityControl from '../components/QuantityControl';
import './ProductDetail.css';

export default function ProductDetail() {
  const { id } = useParams();
  const product = mockProducts.find((p) => p.id === parseInt(id));

  if (!product) {
    return (
      <div className="product-not-found">
        <h2>Product not found</h2>
        <Link to="/" className="back-link">Back to Home</Link>
      </div>
    );
  }

  return (
    <div className="product-detail-container">
      <div className="product-detail-card">
        <div className="detail-image-box">
          <img src={product.image} alt={product.name} />
          <span className="detail-tag">{product.type}</span>
        </div>

        <div className="detail-info-box">
          <span className="detail-category">{product.category.toUpperCase()}</span>
          <h2>{product.name}</h2>
          <p className="detail-short-desc">{product.description}</p>
          <div className="detail-price-row">
            <span className="detail-price">${product.price}</span>
            <QuantityControl productId={product.id} />
          </div>

          <div className="detail-extra-section">
            <h4>Product Overview & Details</h4>
            <p>{product.longDescription || product.description}</p>
          </div>
        </div>
      </div>
    </div>
  );
}