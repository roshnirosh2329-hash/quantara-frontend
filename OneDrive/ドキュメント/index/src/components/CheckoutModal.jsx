import { useState } from 'react';
import { useShop } from '../context/useShop';
import {
  IconClose,
  IconCheck,
  IconShield,
  IconTruck,
  IconArrowLeft,
} from './Icons';

export default function CheckoutModal() {
  const {
    isCheckoutOpen,
    setIsCheckoutOpen,
    cartSummary,
    completeOrder,
    orderConfirmed,
    setOrderConfirmed,
    setCurrentPage,
  } = useShop();

  const [formData, setFormData] = useState({
    name: 'Srishti Mishra',
    phone: '9876543210',
    email: 'user@quantara.com',
    address: 'Flat 402, Quantum Heights, Tech Park Road',
    city: 'Bengaluru',
    state: 'Karnataka',
    pincode: '560100',
    paymentMethod: 'upi', // 'upi' | 'card' | 'cod'
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isCheckoutOpen && !orderConfirmed) return null;

  // Handle successful order dialog
  if (orderConfirmed) {
    return (
      <div className="modal-backdrop" role="dialog" aria-modal="true">
        <div className="modal-dialog order-success-modal">
          <div className="success-badge-circle">
            <IconCheck size={36} />
          </div>

          <h2 className="success-heading">Order Placed Successfully!</h2>
          <p className="success-subtext">
            Thank you for shopping with <strong>QUANTARA — BEYOND SHOPPING</strong>!
            Your order has been cryptographically confirmed and dispatched to our logistics node.
          </p>

          <div className="order-receipt-box">
            <div className="receipt-row">
              <span>Order Reference ID:</span>
              <strong className="order-id-badge">{orderConfirmed.orderId}</strong>
            </div>
            <div className="receipt-row">
              <span>Order Date:</span>
              <span>{orderConfirmed.date}</span>
            </div>
            <div className="receipt-row">
              <span>Items Purchased:</span>
              <span>{orderConfirmed.items.length} {orderConfirmed.items.length === 1 ? 'Product' : 'Products'} ({orderConfirmed.summary?.itemsCount ?? 0} units)</span>
            </div>
            <div className="receipt-items-list-box">
              {orderConfirmed.items.map((it) => (
                <div key={it.id} className="receipt-item-mini">
                  <span>{it.name} × {it.quantity}</span>
                  <strong>₹{((Number(it.price) || 0) * (Number(it.quantity) || 1)).toLocaleString('en-IN')}</strong>
                </div>
              ))}
            </div>
            <div className="receipt-row">
              <span>Delivery Address:</span>
              <span className="address-snippet">
                {orderConfirmed.details.address}, {orderConfirmed.details.city} -{' '}
                {orderConfirmed.details.pincode}
              </span>
            </div>
            <div className="receipt-row">
              <span>Payment Mode:</span>
              <span className="payment-mode-badge">
                {orderConfirmed.details.paymentMethod.toUpperCase()} (Confirmed)
              </span>
            </div>
            <div className="receipt-divider"></div>
            <div className="receipt-row total-highlight">
              <span>Amount Paid:</span>
              <strong>₹{(orderConfirmed?.summary?.grandTotal ?? 0).toLocaleString('en-IN')}</strong>
            </div>
          </div>

          <div className="delivery-estimate-card">
            <IconTruck size={20} />
            <div>
              <strong>Estimated Express Delivery:</strong>
              <p>In 2 to 3 Business Days via Bluedart / Delhivery</p>
            </div>
          </div>

          <div className="success-actions">
            <button
              type="button"
              className="btn-continue-shopping"
              onClick={() => {
                setOrderConfirmed(null);
                setCurrentPage('home');
              }}
            >
              <IconArrowLeft size={16} />
              <span>Back to Store</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      completeOrder(formData);
    }, 700);
  };

  return (
    <div
      className="modal-backdrop"
      onClick={() => setIsCheckoutOpen(false)}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="modal-dialog checkout-modal"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          className="modal-close-btn"
          onClick={() => setIsCheckoutOpen(false)}
          aria-label="Close checkout"
        >
          <IconClose size={20} />
        </button>

        <div className="checkout-header">
          <h2>Express Checkout</h2>
          <span className="checkout-badge-pill">
            <IconShield size={14} /> 100% Secure Transaction
          </span>
        </div>

        <form onSubmit={handleSubmit} className="checkout-form">
          <div className="checkout-form-sections">
            {/* Delivery Address Section */}
            <div className="form-section">
              <h3 className="form-section-title">1. Delivery Address</h3>
              <div className="form-grid-2">
                <div className="form-group">
                  <label>Full Name *</label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                  />
                </div>
                <div className="form-group">
                  <label>Mobile Number *</label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    pattern="[0-9]{10}"
                    title="Please provide a 10-digit mobile number"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="10-digit mobile number"
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Street Address / Flat / Landmark *</label>
                <input
                  type="text"
                  name="address"
                  required
                  value={formData.address}
                  onChange={handleChange}
                  placeholder="Apartment, suite, street"
                />
              </div>

              <div className="form-grid-3">
                <div className="form-group">
                  <label>City *</label>
                  <input
                    type="text"
                    name="city"
                    required
                    value={formData.city}
                    onChange={handleChange}
                  />
                </div>
                <div className="form-group">
                  <label>State *</label>
                  <input
                    type="text"
                    name="state"
                    required
                    value={formData.state}
                    onChange={handleChange}
                  />
                </div>
                <div className="form-group">
                  <label>Pincode *</label>
                  <input
                    type="text"
                    name="pincode"
                    required
                    pattern="[0-9]{6}"
                    title="Please provide a 6-digit PIN code"
                    value={formData.pincode}
                    onChange={handleChange}
                    placeholder="6-digit PIN code"
                  />
                </div>
              </div>
            </div>

            {/* Payment Method Section */}
            <div className="form-section">
              <h3 className="form-section-title">2. Choose Payment Method</h3>
              <div className="payment-options-grid">
                <label
                  className={`payment-option ${
                    formData.paymentMethod === 'upi' ? 'selected' : ''
                  }`}
                >
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="upi"
                    checked={formData.paymentMethod === 'upi'}
                    onChange={handleChange}
                  />
                  <div className="payment-option-body">
                    <strong>UPI (Instant &amp; Zero Fee)</strong>
                    <span>Google Pay, PhonePe, Paytm, BHIM</span>
                  </div>
                </label>

                <label
                  className={`payment-option ${
                    formData.paymentMethod === 'card' ? 'selected' : ''
                  }`}
                >
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="card"
                    checked={formData.paymentMethod === 'card'}
                    onChange={handleChange}
                  />
                  <div className="payment-option-body">
                    <strong>Credit / Debit Card</strong>
                    <span>RuPay, Visa, Mastercard, AMEX</span>
                  </div>
                </label>

                <label
                  className={`payment-option ${
                    formData.paymentMethod === 'cod' ? 'selected' : ''
                  }`}
                >
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="cod"
                    checked={formData.paymentMethod === 'cod'}
                    onChange={handleChange}
                  />
                  <div className="payment-option-body">
                    <strong>Cash on Delivery (COD)</strong>
                    <span>Pay cash at doorstep</span>
                  </div>
                </label>
              </div>

              {/* Dynamic Payment Method Inspector */}
              {formData.paymentMethod === 'upi' && (
                <div className="payment-method-details-box upi-details-box">
                  <div className="upi-qr-preview">
                    <div className="qr-box-simulated">
                      <div className="qr-pixel-grid">
                        <div className="qr-corner top-left"></div>
                        <div className="qr-corner top-right"></div>
                        <div className="qr-corner bottom-left"></div>
                        <div className="qr-center-node">Q</div>
                      </div>
                    </div>
                    <div className="upi-info-col">
                      <span className="upi-id-label">Dynamic Quantum UPI VPA:</span>
                      <strong className="upi-vpa">quantara.node@icici</strong>
                      <span className="upi-instant-pill">⚡ Auto-Verified Zero-Fee Dispatch</span>
                    </div>
                  </div>
                </div>
              )}

              {formData.paymentMethod === 'card' && (
                <div className="payment-method-details-box card-details-box">
                  <div className="card-mock-row">
                    <input
                      type="text"
                      className="card-mock-input"
                      placeholder="Card Number: 4532 •••• •••• 8890"
                      defaultValue="4532 8920 1204 8890"
                      readOnly
                    />
                    <div className="card-sub-grid">
                      <input
                        type="text"
                        className="card-mock-input"
                        placeholder="MM/YY: 12/28"
                        defaultValue="12/28"
                        readOnly
                      />
                      <input
                        type="password"
                        className="card-mock-input"
                        placeholder="CVV: 890"
                        defaultValue="890"
                        readOnly
                      />
                    </div>
                  </div>
                  <span className="card-security-badge">
                    <IconShield size={12} /> 256-Bit Quantum Tokenized (RuPay / Visa / Mastercard)
                  </span>
                </div>
              )}

              {formData.paymentMethod === 'cod' && (
                <div className="payment-method-details-box cod-details-box">
                  <span className="cod-notice-text">
                    📦 Cash on Delivery active. Please keep exact cash of ₹{(cartSummary?.grandTotal ?? 0).toLocaleString('en-IN')} or scan delivery agent QR at doorstep.
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Checkout Footer & Submit */}
          <div className="checkout-summary-footer">
            <div className="checkout-total-col">
              <span className="total-hint">Total Payable:</span>
              <strong className="total-val">
                ₹{(cartSummary?.grandTotal ?? 0).toLocaleString('en-IN')}
              </strong>
            </div>
            <button
              type="submit"
              className="btn-confirm-order"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <span>Processing Order...</span>
              ) : (
                <span>
                  Confirm &amp; Place Order (₹
                  {(cartSummary?.grandTotal ?? 0).toLocaleString('en-IN')})
                </span>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
