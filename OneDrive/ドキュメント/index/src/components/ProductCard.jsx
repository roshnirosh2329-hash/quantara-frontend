import { useShop } from '../context/useShop';
import {
  IconStar,
  IconHeart,
  IconCart,
  IconEye,
  IconPlus,
  IconMinus,
} from './Icons';

export default function ProductCard({ product }) {
  const {
    addToCart,
    updateQuantity,
    getCartQuantity,
    getRemainingStock,
    wishlist,
    toggleWishlist,
    setQuickViewProduct,
  } = useShop();

  if (!product) return null;

  const inCartQty = typeof getCartQuantity === 'function' ? getCartQuantity(product.id) : 0;
  const remainingStock = typeof getRemainingStock === 'function' ? getRemainingStock(product) : (product.stock ?? 0);
  const isWishlisted = Array.isArray(wishlist) ? wishlist.includes(product.id) : false;
  const isOutOfStock = (product.stock ?? 0) <= 0;
  const isSoldOutInCart = !isOutOfStock && remainingStock === 0;

  const priceVal = Number(product.price) || 0;
  const origPriceVal = Number(product.originalPrice) || priceVal;

  const discountPercent =
    origPriceVal > priceVal
      ? Math.round(((origPriceVal - priceVal) / origPriceVal) * 100)
      : 0;

  const formattedPrice = `₹${priceVal.toLocaleString('en-IN')}`;
  const formattedMRP = `₹${origPriceVal.toLocaleString('en-IN')}`;

  return (
    <div className={`product-card ${isOutOfStock ? 'is-out-of-stock' : ''}`}>
      {/* Card Header Badges */}
      <div className="card-top-badges">
        {discountPercent > 0 && (
          <span className="badge-discount">{discountPercent}% OFF</span>
        )}
        {product.badge && !isOutOfStock && (
          <span className="badge-featured">{product.badge}</span>
        )}
        {!product.badge && (product.rating ?? 0) >= 4.8 && !isOutOfStock && (
          <span className="badge-bestseller">Best Seller</span>
        )}
        {isOutOfStock && <span className="badge-outofstock">Sold Out</span>}
      </div>

      {/* Wishlist Button */}
      <button
        type="button"
        className={`card-wishlist-btn ${isWishlisted ? 'favorited' : ''}`}
        onClick={() => toggleWishlist(product.id)}
        aria-label="Add to wishlist"
      >
        <IconHeart size={18} filled={isWishlisted} />
      </button>

      {/* Product Image Box */}
      <div
        className="product-image-box"
        onClick={() => setQuickViewProduct(product)}
      >
        <img
          src={product.image}
          alt={product.name}
          className="product-thumbnail"
          loading="lazy"
        />
        <button
          type="button"
          className="quick-view-overlay-btn"
          onClick={(e) => {
            e.stopPropagation();
            setQuickViewProduct(product);
          }}
        >
          <IconEye size={16} />
          <span>Quick View</span>
        </button>
      </div>

      {/* Product Content Details */}
      <div className="product-info-box">
        <div className="product-meta-row">
          <span className="product-brand">{product.brand || 'QUANTARA'}</span>
          <span className="product-category-chip">{product.category}</span>
        </div>

        <h3
          className="product-title"
          title={product.name}
          onClick={() => setQuickViewProduct(product)}
        >
          {product.name}
        </h3>

        {/* Rating and Reviews */}
        <div className="product-rating-row">
          <div className="rating-badge">
            <IconStar size={13} />
            <span>{product.rating ?? 4.8}</span>
          </div>
          <span className="reviews-text">({product.reviewsCount ?? 120} reviews)</span>
        </div>

        {/* Stock Availability Indicator (Requirement 9) */}
        <div className="stock-status-row">
          {isOutOfStock ? (
            <span className="stock-indicator out-of-stock">
              <span className="status-dot red"></span>
              Out of Stock
            </span>
          ) : remainingStock <= 3 ? (
            <span className="stock-indicator low-stock">
              <span className="status-dot amber"></span>
              Only {remainingStock} left in stock - Hurry!
            </span>
          ) : (
            <span className="stock-indicator in-stock">
              <span className="status-dot green"></span>
              In Stock ({remainingStock} available)
            </span>
          )}
        </div>

        {/* Pricing in Indian Rupees (Requirement 5) */}
        <div className="product-price-row">
          <div className="price-wrapper">
            <span className="current-price">{formattedPrice}</span>
            {origPriceVal > priceVal && (
              <span className="original-mrp">{formattedMRP}</span>
            )}
          </div>
        </div>

        {/* Action Button: Add to Cart (Requirement 6) */}
        <div className="card-actions">
          {isOutOfStock ? (
            <button className="btn-add-cart disabled" disabled>
              Out of Stock
            </button>
          ) : inCartQty > 0 ? (
            <div className="inline-cart-stepper">
              <button
                type="button"
                className="stepper-btn minus"
                onClick={() => updateQuantity(product.id, -1)}
                aria-label="Decrease quantity"
              >
                <IconMinus size={14} />
              </button>
              <span className="stepper-count">
                In Cart: <strong>{inCartQty}</strong>
              </span>
              <button
                type="button"
                className="stepper-btn plus"
                onClick={() => updateQuantity(product.id, 1)}
                disabled={remainingStock <= 0}
                title={remainingStock <= 0 ? 'Max stock reached' : 'Add one more'}
                aria-label="Increase quantity"
              >
                <IconPlus size={14} />
              </button>
            </div>
          ) : (
            <button
              type="button"
              className="btn-add-cart"
              onClick={() => addToCart(product, 1)}
              disabled={isSoldOutInCart}
            >
              <IconCart size={18} />
              <span>Add to Cart</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
