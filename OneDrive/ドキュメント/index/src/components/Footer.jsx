import { useShop } from '../context/useShop';
import { CATEGORIES } from '../data/products';
import { IconOrbitalQ, IconRotate } from './Icons';

const CURRENT_YEAR = 2026;

export default function Footer() {
  const { setSelectedCategory, setCurrentPage, resetDemoInventory } = useShop();

  const handleCategoryNav = (catId) => {
    setSelectedCategory(catId);
    setCurrentPage('home');
    const el = document.getElementById('products-section');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="site-footer">
      <div className="footer-container">
        {/* Brand Column */}
        <div className="footer-col brand-col">
          <div className="footer-logo">
            <IconOrbitalQ size={28} />
            <div className="footer-brand-text">
              <span className="footer-brand-title">QUANTARA</span>
              <span className="footer-brand-tagline">BEYOND SHOPPING</span>
            </div>
          </div>
          <p className="footer-about">
            An international futuristic luxury e-commerce ecosystem converging quantum electronics, architectural fashion, artisanal reserves, and autonomous living.
          </p>
          <div className="footer-badges-list">
            <span className="f-badge">⚡ Real-Time Stock</span>
            <span className="f-badge">🛡️ Verified Authenticity</span>
            <span className="f-badge">💳 Instant UPI &amp; Cards</span>
          </div>

          <button
            type="button"
            className="footer-reset-btn"
            onClick={resetDemoInventory}
            title="Reset demo stock and cart back to factory specification"
          >
            <IconRotate size={13} />
            <span>Reset Demo Inventory</span>
          </button>
        </div>

        {/* Categories Column */}
        <div className="footer-col">
          <h4 className="footer-heading">Top Categories</h4>
          <ul className="footer-links">
            {CATEGORIES.filter((c) => c.id !== 'all').map((cat) => (
              <li key={cat.id}>
                <button
                  type="button"
                  className="footer-link-btn"
                  onClick={() => handleCategoryNav(cat.id)}
                >
                  {cat.name}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Hackathon Features Column */}
        <div className="footer-col">
          <h4 className="footer-heading">Hackathon Features</h4>
          <ul className="footer-feature-list">
            <li>✓ Responsive React Single Page Application</li>
            <li>✓ Real-Time Search &amp; Category Filters</li>
            <li>✓ Dynamic Cart with Stock Check &amp; Steppers</li>
            <li>✓ Indian Rupee (₹) Price Calculations</li>
            <li>✓ Coupon Promo Codes (QUANTARA50 / 10)</li>
            <li>✓ Mock UPI, Card &amp; COD Checkout Flow</li>
          </ul>
        </div>

        {/* Customer Help Column */}
        <div className="footer-col">
          <h4 className="footer-heading">Customer Assistance</h4>
          <p className="footer-contact-line">
            <strong>Customer Care:</strong> 1800-QUANTARA (Toll Free)
          </p>
          <p className="footer-contact-line">
            <strong>Email Support:</strong> support@quantara-store.com
          </p>
          <p className="footer-contact-line">
            <strong>Operating Hours:</strong> 24x7 Customer Support
          </p>
          <div className="payment-icons-row">
            <span className="pay-tag">UPI</span>
            <span className="pay-tag">RuPay</span>
            <span className="pay-tag">Visa</span>
            <span className="pay-tag">Mastercard</span>
            <span className="pay-tag">COD</span>
          </div>
        </div>
      </div>

      {/* Bottom Copyright */}
      <div className="footer-bottom">
        <div className="footer-bottom-inner">
          <p>
            © {CURRENT_YEAR} QUANTARA — BEYOND SHOPPING. Designed for Hackathon Demonstration.
          </p>
          <div className="footer-tech-stack">
            <span>Powered by React 19 + Vite + Modern CSS</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
