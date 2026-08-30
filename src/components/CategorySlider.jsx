import React, { useRef, useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import QuantityControl from './QuantityControl'; // Adjust path if needed
import './CategorySlider.css';

export default function CategorySlider({ categoryName, products }) {
    const scrollRef = useRef(null);
    const [showLeftArrow, setShowLeftArrow] = useState(false);
    const [showRightArrow, setShowRightArrow] = useState(true);

    // Group products into 3 main types for this category
    const types = [...new Set(products.map((p) => p.type))].slice(0, 3);

    // Limit carousel display items to 5 total before showing View All
    const displayProducts = products.slice(0, 5);

    const checkScrollPosition = () => {
        if (scrollRef.current) {
            const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
            setShowLeftArrow(scrollLeft > 5);
            setShowRightArrow(scrollLeft + clientWidth < scrollWidth - 5);
        }
    };

    useEffect(() => {
        checkScrollPosition();
        const el = scrollRef.current;
        if (el) {
            el.addEventListener('scroll', checkScrollPosition);
            return () => el.removeEventListener('scroll', checkScrollPosition);
        }
    }, []);

    const handleScroll = (direction) => {
        if (scrollRef.current) {
            const scrollAmount = direction === 'left' ? -320 : 320;
            scrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
        }
    };

    return (
        <div className="category-section">
            {/* Category Header */}
            <div className="category-header-bar">
                <div className="category-title-wrap">
                    <h3>{categoryName}</h3>
                    <div className="types-tags">
                        {types.map((type, idx) => (
                            <span key={idx} className="type-pill">
                                {type}
                            </span>
                        ))}
                    </div>
                </div>

                {/* Top-Right "View All" Link */}
                <Link
                    to={`/products?category=${categoryName.toLowerCase()}`}
                    className="header-view-all-link"
                >
                    View all →
                </Link>
            </div>

            {/* Slider Box */}
            <div className="slider-wrapper">
                {/* Left Arrow Button */}
                {showLeftArrow && (
                    <button
                        className="scroll-btn left-btn"
                        onClick={() => handleScroll('left')}
                        aria-label="Scroll left"
                    >
                        ‹
                    </button>
                )}

                {/* Scrollable Track */}
                <div className="slider-container" ref={scrollRef}>
                    {displayProducts.map((product) => (
                        <div key={product.id} className="slider-card">
                            <div className="slider-img-wrap">
                                <img src={product.image} alt={product.name} />
                                <span className="slider-type-tag">{product.type}</span>
                            </div>
                            <div className="slider-card-body">
                                <h5>{product.name}</h5>
                                <Link to={`/product/${product.id}`} className="tile-detail-link">
                                    View details
                                </Link>
                                <div className="slider-card-footer">
                                    <span className="slider-price">${product.price}</span>
                                    <QuantityControl productId={product.id} />
                                </div>
                            </div>
                        </div>
                    ))}

                    {/* End Card: View All */}
                    <Link
                        to={`/products?category=${categoryName.toLowerCase()}`}
                        className="view-all-end-card"
                    >
                        <div className="view-all-circle">➔</div>
                        <span>View All {categoryName}</span>
                    </Link>
                </div>

                {/* Right Arrow Button */}
                {showRightArrow && (
                    <button
                        className="scroll-btn right-btn"
                        onClick={() => handleScroll('right')}
                        aria-label="Scroll right"
                    >
                        ›
                    </button>
                )}
            </div>
        </div>
    );
}