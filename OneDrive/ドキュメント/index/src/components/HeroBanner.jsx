import { useState, useEffect } from 'react';
import { useShop } from '../context/useShop';
import { IconTruck, IconShield, IconRotate, IconTag, IconStar, IconAiBrain } from './Icons';

const HERO_SLIDES = [
  {
    id: 1,
    eyebrow: 'QUANTARA EDITORIAL • AUTUMN / WINTER',
    title: 'Browse & Buy The Extraordinary',
    description: 'Explore hand-selected luxury across Electronics, Fashion, Artisanal Groceries, Smart Home, and Clean Beauty.',
    cta: 'Explore Catalog',
    category: 'all',
    theme: 'luxury-neutral',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&auto=format&fit=crop&q=80',
    floatingItems: [
      { name: 'Artisan Knit Runners', price: '₹2,499', tag: 'Fashion' },
      { name: 'Verdant Gold Jar', price: '₹1,299', tag: 'Beauty' },
      { name: 'ANC Pro Audio', price: '₹3,499', tag: 'Tech' },
    ]
  },
  {
    id: 2,
    eyebrow: 'NICHE BEAUTY & FRAGRANCE',
    title: 'Radiance in Botanical Formulations',
    description: 'Gold-infused elixirs, concentrated Amber Oud parfums, and stabilized 10% Vitamin C serums for timeless radiance.',
    cta: 'Shop Beauty',
    category: 'Beauty',
    theme: 'luxury-gold',
    image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=800&auto=format&fit=crop&q=80',
    floatingItems: [
      { name: 'Amber Oud Parfum', price: '₹1,899', tag: 'Fragrance' },
      { name: 'Verdant Elixir', price: '₹1,299', tag: 'Skincare' },
    ]
  },
  {
    id: 3,
    eyebrow: 'PRECISION ELECTRONICS',
    title: 'Acoustic Clarity & Connected Living',
    description: 'Studio-tuned Active Noise Cancellation, vibrant AMOLED smartwatches, and 65W GaN ultra-fast charging devices.',
    cta: 'Explore Tech',
    category: 'Electronics',
    theme: 'luxury-slate',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&auto=format&fit=crop&q=80',
    floatingItems: [
      { name: 'Quantara Pro ANC', price: '₹3,499', tag: 'Sound' },
      { name: 'NeoSmart AMOLED', price: '₹2,199', tag: 'Watch' },
    ]
  }
];

export default function HeroBanner() {
  const { setSelectedCategory, applyCoupon, setAiAssistantOpen } = useShop();
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 7000);
    return () => clearInterval(timer);
  }, []);

  const slide = HERO_SLIDES[currentSlide] || HERO_SLIDES[0];

  const handleCtaClick = (category) => {
    if (category && category !== 'all') {
      setSelectedCategory(category);
    }
    const productsSection = document.getElementById('products-section');
    if (productsSection) {
      productsSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="hero-banner-section">
      <div className={`hero-banner-card theme-${slide.theme || 'luxury-neutral'}`}>
        <div className="hero-content">
          <div className="hero-eyebrow-badge">
            <span className="eyebrow-dot"></span>
            <span>QUANTARA — BEYOND SHOPPING • NEXT-GEN COMMERCE</span>
          </div>

          <h1 className="hero-title">THE FUTURE OF SHOPPING IS HERE.</h1>
          <p className="hero-description">
            Converging quantum-grade electronics, architectural fashion silhouettes, artisanal Vedic reserves, and neural shopping intelligence into an elevated luxury ecosystem.
          </p>

          <div className="hero-cta-group">
            <button
              className="hero-primary-btn"
              onClick={() => handleCtaClick(slide.category)}
            >
              <span>Explore Collection</span>
              <span className="btn-arrow">→</span>
            </button>

            <button
              type="button"
              className="hero-secondary-btn"
              onClick={() => setAiAssistantOpen(true)}
            >
              <IconAiBrain size={16} />
              <span>QUANTARA AI</span>
            </button>

            <button
              type="button"
              className="hero-coupon-chip"
              onClick={() => applyCoupon('QUANTARA50')}
              title="Click to apply ₹50 discount"
            >
              <IconTag size={15} />
              <span>Code: <strong>QUANTARA50</strong></span>
            </button>
          </div>

          {/* Slide Indicator Dots */}
          <div className="hero-dots">
            {HERO_SLIDES.map((_, idx) => (
              <button
                key={idx}
                className={`hero-dot ${idx === currentSlide ? 'active' : ''}`}
                onClick={() => setCurrentSlide(idx)}
                aria-label={`Go to slide ${idx + 1}`}
              >
                <span className="dot-fill"></span>
              </button>
            ))}
          </div>
        </div>

        {/* Hero Visual Mockup inspired by reference image */}
        <div className="hero-visual-showcase">
          <div className="device-mockup-frame">
            <div className="device-screen">
              <img
                src={slide.image}
                alt={slide.title}
                className="device-screen-img"
              />
              <div className="device-gradient-vignette"></div>
              <div className="device-inner-badge">
                <span className="inner-badge-label">QUANTARA CURATED</span>
                <span className="inner-badge-stars">
                  <IconStar size={11} /> 4.9 Rating
                </span>
              </div>
            </div>

            {/* Floating 3D product pills around the mockup */}
            {slide.floatingItems.map((item, idx) => (
              <div
                key={idx}
                className={`floating-product-pill pill-pos-${idx + 1}`}
              >
                <span className="pill-tag">{item.tag}</span>
                <span className="pill-name">{item.name}</span>
                <span className="pill-price">{item.price}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Trust & Guarantee Highlights Bar */}
      <div className="trust-features-bar">
        <div className="trust-feature-item">
          <div className="feature-icon-circle">
            <IconTruck size={20} />
          </div>
          <div className="feature-text">
            <strong>Complimentary Delivery</strong>
            <span>Free express delivery over ₹499</span>
          </div>
        </div>

        <div className="trust-feature-item">
          <div className="feature-icon-circle">
            <IconShield size={20} />
          </div>
          <div className="feature-text">
            <strong>Guaranteed Authenticity</strong>
            <span>100% verified original products</span>
          </div>
        </div>

        <div className="trust-feature-item">
          <div className="feature-icon-circle">
            <IconRotate size={20} />
          </div>
          <div className="feature-text">
            <strong>7-Day Returns</strong>
            <span>Hassle-free instant refund</span>
          </div>
        </div>

        <div className="trust-feature-item">
          <div className="feature-icon-circle">
            <IconTag size={20} />
          </div>
          <div className="feature-text">
            <strong>Instant UPI &amp; Cards</strong>
            <span>Secure 256-bit encrypted checkout</span>
          </div>
        </div>
      </div>
    </section>
  );
}
