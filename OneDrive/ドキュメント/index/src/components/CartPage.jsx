import { useState } from 'react';
import { useShop } from '../context/useShop';
import {
  IconTrash,
  IconPlus,
  IconMinus,
  IconArrowLeft,
  IconTag,
  IconTruck,
  IconShield,
  IconShoppingBag,
} from './Icons';

export default function CartPage() {
  const {
    cart,
    updateQuantity,
    removeFromCart,
    clearCart,
    cartSummary,
    setCurrentPage,
    setIsCheckoutOpen,
    appliedCoupon,
    applyCoupon,
    removeCoupon,
  } = useShop();

  const [inputCoupon, setInputCoupon] = useState('');

  const handleApplyCoupon = (e) => {
    e.preventDefault();
    if (inputCoupon.trim()) {
      applyCoupon(inputCoupon);
      setInputCoupon('');
    }
  };

  if (cart.length === 0) {
    return (
      <div className="cart-page-empty-wrapper">
        <div className="empty-cart-card">
          <div className="empty-cart-icon">
            <IconShoppingBag size={56} />
          </div>
          <h2>Your Shopping Cart is Empty</h2>
          <p>
            Looks like you haven&apos;t added any items yet. Explore our curated
            Electronics, Fashion, Grocery, Home Appliances, and Beauty selections!
          </p>
          <button
            type="button"
            className="empty-cart-shop-btn"
            onClick={() => setCurrentPage('home')}
          >
            <IconArrowLeft size={18} />
            <span>Start Shopping Now</span>
          </button>
        </div>
      </div>
    );
  }

  const freeDeliveryShortfall = Math.max(
    0,
    (cartSummary?.freeDeliveryThreshold ?? 499) - (cartSummary?.subtotal ?? 0)
  );

  return (
    <div className="cart-page-wrapper">
      {/* Top Header Navigation */}
      <div className="cart-header-row">
        <div>
          <button
            type="button"
            className="back-to-shop-btn"
            onClick={() => setCurrentPage('home')}
          >
            <IconArrowLeft size={16} />
            <span>Continue Shopping</span>
          </button>
          <h1 className="cart-page-title">
            Shopping Cart ({cartSummary?.itemsCount ?? 0}{' '}
            {(cartSummary?.itemsCount ?? 0) === 1 ? 'item' : 'items'})
          </h1>
        </div>

        <button
          type="button"
          className="btn-clear-cart"
          onClick={clearCart}
          title="Remove all items"
        >
          <IconTrash size={15} />
          <span>Clear Cart</span>
        </button>
      </div>

      {/* Free Delivery Goal Progress Bar */}
      <div className="free-delivery-tracker">
        {freeDeliveryShortfall > 0 ? (
          <>
            <div className="tracker-text">
              <IconTruck size={18} />
              <span>
                Add <strong>₹{freeDeliveryShortfall.toLocaleString('en-IN')}</strong>{' '}
                more to unlock <strong>FREE Express Delivery</strong>!
              </span>
            </div>
            <div className="tracker-bar-bg">
              <div
                className="tracker-bar-fill"
                style={{
                  width: `${(cartSummary?.freeDeliveryThreshold ?? 499) > 0 ? Math.min(100, ((cartSummary?.subtotal ?? 0) / (cartSummary?.freeDeliveryThreshold ?? 499)) * 100) : 100}%`,
                }}
              ></div>
            </div>
          </>
        ) : (
          <div className="tracker-text free-unlocked">
            <IconTruck size={18} />
            <span>
              🎉 Congratulations! You unlocked <strong>FREE Express Delivery</strong>!
            </span>
          </div>
        )}
      </div>

      {/* Main Cart Grid: Left Items + Right Order Summary */}
      <div className="cart-grid">
        {/* Left Column: Cart Items List (Requirement 7) */}
        <div className="cart-items-column">
          <div className="cart-table-header">
            <span className="col-product">Product Details</span>
            <span className="col-price">Unit Price</span>
            <span className="col-qty">Quantity</span>
            <span className="col-total">Line Total</span>
            <span className="col-action">Action</span>
          </div>

          <div className="cart-items-list">
            {cart.map((item) => {
              if (!item) return null;
              const priceVal = Number(item.price) || 0;
              const origPriceVal = Number(item.originalPrice) || priceVal;
              const qtyVal = Number(item.quantity) || 1;
              const itemTotal = priceVal * qtyVal;
              const stockVal = Number(item.stock) || 1;
              const isAtMaxStock = qtyVal >= stockVal;

              return (
                <div key={item.id} className="cart-item-row">
                  {/* Product Details */}
                  <div className="cart-item-info">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="cart-item-image"
                    />
                    <div className="cart-item-desc">
                      <span className="cart-item-category">{item.category}</span>
                      <h4 className="cart-item-title">{item.name}</h4>
                      <div className="cart-item-stock-tag">
                        {isAtMaxStock ? (
                          <span className="tag-max">
                            Max stock reached ({stockVal} available)
                          </span>
                        ) : (
                          <span className="tag-in">
                            In Stock ({Math.max(0, stockVal - qtyVal)} more available)
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Unit Price */}
                  <div className="cart-item-price">
                    <span className="price-label">Price:</span>
                    <strong>₹{priceVal.toLocaleString('en-IN')}</strong>
                    {origPriceVal > priceVal && (
                      <span className="item-original-mrp">
                        ₹{origPriceVal.toLocaleString('en-IN')}
                      </span>
                    )}
                  </div>

                  {/* Quantity Increase / Decrease Controls (Requirement 7) */}
                  <div className="cart-item-qty">
                    <div className="cart-stepper">
                      <button
                        type="button"
                        className="cart-stepper-btn"
                        onClick={() => updateQuantity(item.id, -1)}
                        aria-label="Decrease quantity"
                      >
                        <IconMinus size={14} />
                      </button>
                      <span className="cart-stepper-value">{item.quantity}</span>
                      <button
                        type="button"
                        className="cart-stepper-btn"
                        onClick={() => updateQuantity(item.id, 1)}
                        disabled={isAtMaxStock}
                        title={
                          isAtMaxStock
                            ? `Only ${item.stock} available in stock`
                            : 'Add 1 more'
                        }
                        aria-label="Increase quantity"
                      >
                        <IconPlus size={14} />
                      </button>
                    </div>
                  </div>

                  {/* Line Total in Indian Rupees */}
                  <div className="cart-item-total">
                    <span className="total-label">Subtotal:</span>
                    <strong>₹{itemTotal.toLocaleString('en-IN')}</strong>
                  </div>

                  {/* Remove Button */}
                  <div className="cart-item-delete">
                    <button
                      type="button"
                      className="btn-trash-item"
                      onClick={() => removeFromCart(item.id)}
                      title="Remove product"
                      aria-label="Remove item"
                    >
                      <IconTrash size={18} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Column: Automatic Total Price Calculation Summary (Requirement 8) */}
        <div className="cart-summary-column">
          <div className="order-summary-card">
            <h3 className="summary-card-title">Order Price Summary</h3>

            {/* Promo Code Input Box */}
            <div className="promo-box-wrapper">
              <label htmlFor="promo-input" className="promo-label">
                <IconTag size={16} /> Have a Promo Code?
              </label>
              {appliedCoupon ? (
                <div className="applied-coupon-pill">
                  <div className="coupon-left">
                    <span className="code-text">{appliedCoupon.code}</span>
                    <span className="code-desc">{appliedCoupon.label}</span>
                  </div>
                  <button
                    type="button"
                    className="btn-remove-coupon"
                    onClick={removeCoupon}
                    aria-label="Remove coupon"
                  >
                    ✕
                  </button>
                </div>
              ) : (
                <form className="promo-form" onSubmit={handleApplyCoupon}>
                  <input
                    id="promo-input"
                    type="text"
                    className="promo-input"
                    placeholder="e.g. QUANTARA50, QUANTARA10"
                    value={inputCoupon}
                    onChange={(e) => setInputCoupon(e.target.value)}
                  />
                  <button type="submit" className="promo-apply-btn">
                    Apply
                  </button>
                </form>
              )}
              <div className="suggested-coupons">
                <span className="sugg-hint">Try:</span>
                <button
                  type="button"
                  className="coupon-chip"
                  onClick={() => applyCoupon('QUANTARA50')}
                >
                  QUANTARA50
                </button>
                <button
                  type="button"
                  className="coupon-chip"
                  onClick={() => applyCoupon('QUANTARA10')}
                >
                  QUANTARA10
                </button>
              </div>
            </div>

            {/* Calculation Lines */}
            <div className="summary-breakdown">
              <div className="summary-line">
                <span>Total MRP ({cartSummary?.itemsCount ?? 0} items)</span>
                <span>₹{(cartSummary?.totalMRP ?? 0).toLocaleString('en-IN')}</span>
              </div>

              {(cartSummary?.retailDiscount ?? 0) > 0 && (
                <div className="summary-line text-green">
                  <span>Product Discount</span>
                  <span>-₹{(cartSummary?.retailDiscount ?? 0).toLocaleString('en-IN')}</span>
                </div>
              )}

              <div className="summary-line">
                <span>Cart Subtotal</span>
                <strong>₹{(cartSummary?.subtotal ?? 0).toLocaleString('en-IN')}</strong>
              </div>

              {(cartSummary?.couponDiscount ?? 0) > 0 && (
                <div className="summary-line text-green">
                  <span>Coupon Discount ({appliedCoupon?.code})</span>
                  <span>-₹{(cartSummary?.couponDiscount ?? 0).toLocaleString('en-IN')}</span>
                </div>
              )}

              <div className="summary-line">
                <span>Delivery Charges</span>
                {(cartSummary?.deliveryFee ?? 0) === 0 ? (
                  <span className="text-green font-bold">FREE</span>
                ) : (
                  <span>₹{cartSummary?.deliveryFee ?? 0}</span>
                )}
              </div>

              <div className="summary-line">
                <span>Platform &amp; Handling</span>
                <span>₹{cartSummary?.platformFee ?? 0}</span>
              </div>

              <div className="summary-divider"></div>

              {/* Grand Total */}
              <div className="summary-line grand-total-line">
                <div>
                  <span className="grand-label">Grand Total</span>
                  <span className="tax-inclusive-text">
                    (Inclusive of all taxes)
                  </span>
                </div>
                <span className="grand-total-amount">
                  ₹{(cartSummary?.grandTotal ?? 0).toLocaleString('en-IN')}
                </span>
              </div>
            </div>

            {/* Proceed to Checkout Button */}
            <button
              type="button"
              className="btn-proceed-checkout"
              onClick={() => setIsCheckoutOpen(true)}
            >
              <span>Proceed to Checkout</span>
              <span className="checkout-btn-price">
                ₹{(cartSummary?.grandTotal ?? 0).toLocaleString('en-IN')} →
              </span>
            </button>

            {/* Security Badges */}
            <div className="summary-security-footer">
              <IconShield size={16} />
              <span>Safe &amp; Secure Checkout | 256-bit SSL Encrypted</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
