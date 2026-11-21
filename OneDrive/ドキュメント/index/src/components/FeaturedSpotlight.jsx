import { useState } from 'react';
import { useShop } from '../context/useShop';
import { IconCart, IconHeart, IconEye, IconStar, IconCheck, IconPlus, IconMinus } from './Icons';

export default function FeaturedSpotlight() {
  const {
    inventory,
    addToCart,
    updateQuantity,
    getCartQuantity,
    getRemainingStock,
    wishlist,
    toggleWishlist,
    setQuickViewProduct,
  } = useShop();

  const [activeSpecTab, setActiveSpecTab] = useState('acoustic');

  // Find flagship product ID 1, or fall back to first product
  const flagship = (Array.isArray(inventory) ? inventory : []).find((p) => p.id === 1) || inventory[0];

  if (!flagship) return null;

  const inCartQty = getCartQuantity(flagship.id);
  const remainingStock = getRemainingStock(flagship);
  const isWishlisted = Array.isArray(wishlist) && wishlist.includes(flagship.id);
  const isOutOfStock = (flagship.stock ?? 0) <= 0;

  const priceVal = Number(flagship.price) || 0;
  const origPriceVal = Number(flagship.originalPrice) || priceVal;
  const discountPercent = origPriceVal > priceVal ? Math.round(((origPriceVal - priceVal) / origPriceVal) * 100) : 0;

  return (
    <section className="featured-spotlight-section">
      <div className="spotlight-header">
        <span className="spotlight-eyebrow">ENGINEERING SPOTLIGHT</span>
        <h2 className="spotlight-headline">THE FLAGSHIP OF ACOUSTIC LUXURY</h2>
        <p className="spotlight-subtext">
          Precision-machined titanium architecture engineered for deep immersion and uncompromising clarity.
        </p>
      </div>

      <div className="spotlight-container">
        {/* Left Column: Visual Presentation with Holographic Halo */}
        <div className="spotlight-visual-col">
          <div className="spotlight-halo-ring"></div>
          <div className="spotlight-image-card">
            <img
              src={flagship.image}
              alt={flagship.name}
              className="spotlight-image"
              loading="lazy"
            />
            <span className="spotlight-badge-floating">
              ★ FLAGSHIP DROP #01
            </span>
            <div className="spotlight-soundwave">
              <span className="bar bar-1"></span>
              <span className="bar bar-2"></span>
              <span className="bar bar-3"></span>
              <span className="bar bar-4"></span>
              <span className="bar bar-5"></span>
            </div>
          </div>
        </div>

        {/* Right Column: Interactive Details, Specs & Actions */}
        <div className="spotlight-info-col">
          <div className="spotlight-meta-line">
            <span className="spotlight-brand-tag">{flagship.brand || 'QUANTARA LABS'}</span>
            <div className="spotlight-rating-badge">
              <IconStar size={13} />
              <span>{flagship.rating} / 5</span>
              <span className="spotlight-reviews">({flagship.reviewsCount} Reviews)</span>
            </div>
          </div>

          <h3 className="spotlight-title">{flagship.name}</h3>

          <div className="spotlight-price-row">
            <span className="spotlight-current-price">₹{priceVal.toLocaleString('en-IN')}</span>
            {origPriceVal > priceVal && (
              <span className="spotlight-original-price">₹{origPriceVal.toLocaleString('en-IN')}</span>
            )}
            {discountPercent > 0 && (
              <span className="spotlight-discount-badge">{discountPercent}% OFF</span>
            )}
            <span className="spotlight-tax-hint">Inclusive of all taxes</span>
          </div>

          {/* Real-time Stock Gauge */}
          <div className="spotlight-stock-box">
            {isOutOfStock ? (
              <span className="stock-pill depleted">
                <span className="dot red"></span> Out of Stock
              </span>
            ) : remainingStock <= 3 ? (
              <span className="stock-pill low">
                <span className="dot amber"></span> Critical Stock • Only {remainingStock} units remain in vault
              </span>
            ) : (
              <span className="stock-pill in-stock">
                <span className="dot green"></span> Live Telemetry • {remainingStock} units ready for immediate dispatch
              </span>
            )}
          </div>

          <p className="spotlight-description">{flagship.description}</p>

          {/* Interactive Specification Tabs */}
          <div className="spotlight-specs-wrapper">
            <div className="spec-tab-buttons">
              <button
                type="button"
                className={`spec-tab-btn ${activeSpecTab === 'acoustic' ? 'active' : ''}`}
                onClick={() => setActiveSpecTab('acoustic')}
              >
                Acoustics
              </button>
              <button
                type="button"
                className={`spec-tab-btn ${activeSpecTab === 'hardware' ? 'active' : ''}`}
                onClick={() => setActiveSpecTab('hardware')}
              >
                Hardware
              </button>
              <button
                type="button"
                className={`spec-tab-btn ${activeSpecTab === 'telemetry' ? 'active' : ''}`}
                onClick={() => setActiveSpecTab('telemetry')}
              >
                Battery &amp; Sync
              </button>
            </div>

            <div className="spec-tab-content">
              {activeSpecTab === 'acoustic' && (
                <ul className="spec-bullets">
                  <li><IconCheck size={14} /> 40dB Adaptive Active Noise Cancellation with inverse wave cancellation</li>
                  <li><IconCheck size={14} /> Custom 40mm titanium-sputtered composite diaphragms</li>
                  <li><IconCheck size={14} /> 360-degree spatial gyroscopic head-tracking acoustic field</li>
                </ul>
              )}
              {activeSpecTab === 'hardware' && (
                <ul className="spec-bullets">
                  <li><IconCheck size={14} /> Aircraft-grade anodized titanium and memory alloy headband</li>
                  <li><IconCheck size={14} /> Acoustic memory foam cushions with breathable microfiber weave</li>
                  <li><IconCheck size={14} /> Haptic digital crown for precision attenuation</li>
                </ul>
              )}
              {activeSpecTab === 'telemetry' && (
                <ul className="spec-bullets">
                  <li><IconCheck size={14} /> 45-hour continuous ultra-low drain playback</li>
                  <li><IconCheck size={14} /> Type-C HyperCharge: 10 minutes equals 6 hours of playback</li>
                  <li><IconCheck size={14} /> Dual-stream multipoint Bluetooth 5.4 with 38ms latency</li>
                </ul>
              )}
            </div>
          </div>

          {/* Action Row */}
          <div className="spotlight-actions-row">
            {isOutOfStock ? (
              <button className="spotlight-btn-disabled" disabled>
                Depleted / Sold Out
              </button>
            ) : inCartQty > 0 ? (
              <div className="spotlight-stepper-box">
                <button
                  type="button"
                  className="spotlight-stepper-btn"
                  onClick={() => updateQuantity(flagship.id, -1)}
                  aria-label="Decrease quantity"
                >
                  <IconMinus size={15} />
                </button>
                <span className="spotlight-stepper-value">In Cart: {inCartQty}</span>
                <button
                  type="button"
                  className="spotlight-stepper-btn"
                  onClick={() => updateQuantity(flagship.id, 1)}
                  disabled={remainingStock <= 0}
                  aria-label="Increase quantity"
                >
                  <IconPlus size={15} />
                </button>
              </div>
            ) : (
              <button
                type="button"
                className="spotlight-btn-add"
                onClick={() => addToCart(flagship, 1)}
                disabled={remainingStock <= 0}
              >
                <IconCart size={18} />
                <span>Add Flagship to Bag</span>
              </button>
            )}

            <button
              type="button"
              className="spotlight-btn-inspect"
              onClick={() => setQuickViewProduct(flagship)}
              title="Inspect specifications"
            >
              <IconEye size={18} />
              <span>Full Specs</span>
            </button>

            <button
              type="button"
              className={`spotlight-btn-wishlist ${isWishlisted ? 'favorited' : ''}`}
              onClick={() => toggleWishlist(flagship.id)}
              aria-label="Add to wishlist"
            >
              <IconHeart size={18} filled={isWishlisted} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
