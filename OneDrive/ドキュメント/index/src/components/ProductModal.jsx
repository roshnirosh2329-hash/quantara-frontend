import { useState } from 'react';
import { useShop } from '../context/useShop';
import {
  IconClose,
  IconStar,
  IconCart,
  IconHeart,
  IconCheck,
  IconTruck,
  IconShield,
  IconPlus,
  IconMinus,
} from './Icons';

export default function ProductModal() {
  const {
    quickViewProduct,
    setQuickViewProduct,
    addToCart,
    getCartQuantity,
    getRemainingStock,
    wishlist,
    toggleWishlist,
    setCurrentPage,
  } = useShop();

  const [qty, setQty] = useState(1);

  if (!quickViewProduct) return null;

  const product = quickViewProduct;
  const inCart = typeof getCartQuantity === 'function' ? getCartQuantity(product.id) : 0;
  const remainingStock = typeof getRemainingStock === 'function' ? getRemainingStock(product) : (product.stock ?? 0);
  const isWishlisted = Array.isArray(wishlist) ? wishlist.includes(product.id) : false;
  const isOutOfStock = (product.stock ?? 0) <= 0;

  const priceVal = Number(product.price) || 0;
  const origPriceVal = Number(product.originalPrice) || priceVal;
  const formattedPrice = `₹${priceVal.toLocaleString('en-IN')}`;
  const formattedMRP = `₹${origPriceVal.toLocaleString('en-IN')}`;
  const savings = Math.max(0, origPriceVal - priceVal);

  const handleAddToCart = () => {
    const success = addToCart(product, qty);
    if (success) {
      setQty(1);
    }
  };

  const handleBuyNow = () => {
    const success = addToCart(product, qty);
    if (success) {
      setQuickViewProduct(null);
      setCurrentPage('cart');
    }
  };

  return (
    <div
      className="modal-backdrop"
      onClick={() => setQuickViewProduct(null)}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="modal-dialog product-modal"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          className="modal-close-btn"
          onClick={() => setQuickViewProduct(null)}
          aria-label="Close modal"
        >
          <IconClose size={20} />
        </button>

        <div className="product-modal-grid">
          {/* Left Column: Image */}
          <div className="modal-image-col">
            <div className="modal-image-wrapper">
              <img
                src={product.image}
                alt={product.name}
                className="modal-product-img"
              />
              {product.badge && (
                <span className="modal-badge-float">{product.badge}</span>
              )}
            </div>
            <div className="modal-trust-perks">
              <div className="perk-item">
                <IconTruck size={16} />
                <span>Express 2-3 Day Delivery</span>
              </div>
              <div className="perk-item">
                <IconShield size={16} />
                <span>1 Year Brand Warranty</span>
              </div>
            </div>
          </div>

          {/* Right Column: Information */}
          <div className="modal-details-col">
            <div className="modal-category-row">
              <span className="modal-brand-tag">{product.brand}</span>
              <span className="modal-cat-name">{product.category}</span>
            </div>

            <h2 className="modal-product-title">{product.name}</h2>

            {/* Rating */}
            <div className="modal-rating-row">
              <div className="rating-pill">
                <IconStar size={14} />
                <span>{product.rating} / 5</span>
              </div>
              <span className="modal-reviews-count">
                {product.reviewsCount} Verified Customer Ratings
              </span>
            </div>

            {/* Price Box */}
            <div className="modal-price-box">
              <span className="modal-current-price">{formattedPrice}</span>
              {savings > 0 && (
                <>
                  <span className="modal-original-price">{formattedMRP}</span>
                  <span className="modal-savings-pill">
                    You Save ₹{savings.toLocaleString('en-IN')} (
                    {origPriceVal > 0 ? Math.round((savings / origPriceVal) * 100) : 0}% OFF)
                  </span>
                </>
              )}
            </div>
            <p className="inclusive-taxes-text">Inclusive of all applicable taxes</p>

            {/* Stock Availability */}
            <div className="modal-stock-status">
              {isOutOfStock ? (
                <div className="stock-alert out">
                  <span className="status-dot red"></span>
                  <strong>Out of Stock</strong> – Join waitlist to get notified.
                </div>
              ) : remainingStock <= 3 ? (
                <div className="stock-alert warning">
                  <span className="status-dot amber"></span>
                  <strong>Hurry! Only {remainingStock} units left</strong> in stock.
                </div>
              ) : (
                <div className="stock-alert in">
                  <span className="status-dot green"></span>
                  <strong>In Stock</strong> ({remainingStock} units ready to ship)
                </div>
              )}
            </div>

            {/* Description */}
            <p className="modal-description">{product.description}</p>

            {/* Key Features */}
            {product.features && product.features.length > 0 && (
              <div className="modal-features-list">
                <h4>Highlights &amp; Specifications:</h4>
                <ul>
                  {product.features.map((feat, idx) => (
                    <li key={idx}>
                      <IconCheck size={14} className="feature-check-icon" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Quantity Stepper & Add to Cart Controls */}
            {!isOutOfStock && (
              <div className="modal-purchase-controls">
                <div className="quantity-selector-group">
                  <label>Quantity:</label>
                  <div className="quantity-stepper">
                    <button
                      type="button"
                      onClick={() => setQty((q) => Math.max(1, q - 1))}
                      disabled={qty <= 1}
                      aria-label="Decrease quantity"
                    >
                      <IconMinus size={14} />
                    </button>
                    <span className="qty-value">{qty}</span>
                    <button
                      type="button"
                      onClick={() =>
                        setQty((q) => Math.min(remainingStock, q + 1))
                      }
                      disabled={qty >= remainingStock}
                      aria-label="Increase quantity"
                    >
                      <IconPlus size={14} />
                    </button>
                  </div>
                </div>

                <div className="modal-buttons-row">
                  <button
                    type="button"
                    className="modal-btn-cart"
                    onClick={handleAddToCart}
                    disabled={remainingStock <= 0}
                  >
                    <IconCart size={18} />
                    <span>
                      {inCart > 0
                        ? `Add More (Already ${inCart} in cart)`
                        : 'Add to Cart'}
                    </span>
                  </button>

                  <button
                    type="button"
                    className="modal-btn-buy"
                    onClick={handleBuyNow}
                    disabled={remainingStock <= 0}
                  >
                    Buy Now
                  </button>

                  <button
                    type="button"
                    className={`modal-btn-wishlist ${isWishlisted ? 'active' : ''}`}
                    onClick={() => toggleWishlist(product.id)}
                    aria-label="Wishlist toggle"
                  >
                    <IconHeart size={20} filled={isWishlisted} />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
