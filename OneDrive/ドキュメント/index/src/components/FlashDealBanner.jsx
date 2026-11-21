import { useState, useEffect } from 'react';
import { useShop } from '../context/useShop';
import { IconTag, IconTruck, IconCheck } from './Icons';

export default function FlashDealBanner() {
  const { applyCoupon, appliedCoupon } = useShop();

  // Simulated countdown timer (starts at 3h 48m 20s and ticks down every second)
  const [timeLeft, setTimeLeft] = useState(13700); // in seconds

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 14400));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const hours = Math.floor(timeLeft / 3600);
  const minutes = Math.floor((timeLeft % 3600) / 60);
  const seconds = timeLeft % 60;

  const padZero = (n) => String(n).padStart(2, '0');

  const isApplied = appliedCoupon?.code === 'QUANTARA10';

  const handleClaim = () => {
    applyCoupon('QUANTARA10');
    const el = document.getElementById('products-section');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="flash-deal-banner-section">
      <div className="flash-deal-card">
        <div className="flash-deal-glow"></div>
        <div className="flash-deal-left">
          <div className="flash-pill-badge">
            <span className="flash-live-dot"></span>
            <span>LIMITED TIME DROP</span>
          </div>
          <h2 className="flash-deal-title">
            QUANTUM FLASH DROP <span className="text-citron">• 10% OFF</span>
          </h2>
          <p className="flash-deal-desc">
            Algorithmic discount active across Electronics, Fashion, Artisanal Groceries &amp; Beauty. Use code <strong className="code-highlight">QUANTARA10</strong> at checkout.
          </p>
          <div className="flash-perks-row">
            <span className="flash-perk">
              <IconTruck size={14} /> Complimentary Delivery above ₹499
            </span>
            <span className="flash-perk">
              <IconCheck size={14} /> Instant UPI &amp; Cards
            </span>
          </div>
        </div>

        <div className="flash-deal-right">
          <div className="countdown-container">
            <span className="countdown-label">DROP CLOSES IN</span>
            <div className="countdown-timer-boxes">
              <div className="time-box">
                <span className="time-val">{padZero(hours)}</span>
                <span className="time-unit">HOURS</span>
              </div>
              <span className="time-separator">:</span>
              <div className="time-box">
                <span className="time-val">{padZero(minutes)}</span>
                <span className="time-unit">MINS</span>
              </div>
              <span className="time-separator">:</span>
              <div className="time-box">
                <span className="time-val citron">{padZero(seconds)}</span>
                <span className="time-unit">SECS</span>
              </div>
            </div>
          </div>

          <button
            type="button"
            className={`flash-claim-btn ${isApplied ? 'applied' : ''}`}
            onClick={handleClaim}
          >
            <IconTag size={16} />
            <span>{isApplied ? 'Code Applied ✓ (10% Off)' : 'Claim 10% Discount'}</span>
          </button>
        </div>
      </div>
    </section>
  );
}
