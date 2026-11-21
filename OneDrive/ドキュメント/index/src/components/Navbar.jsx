import { useState } from 'react';
import { useShop } from '../context/useShop';
import { IconSearch, IconCart, IconHeart, IconClose, IconOrbitalQ, IconAiBrain } from './Icons';
import { CATEGORIES } from '../data/products';

export default function Navbar() {
  const {
    cartSummary,
    wishlist,
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    currentPage,
    setCurrentPage,
    setAiAssistantOpen,
  } = useShop();

  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (currentPage !== 'home') {
      setCurrentPage('home');
    }
    const el = document.getElementById('products-section');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleCategoryClick = (catId) => {
    setSelectedCategory(catId);
    if (currentPage !== 'home') {
      setCurrentPage('home');
    }
    setMobileMenuOpen(false);
    const el = document.getElementById('products-section');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="navbar-wrapper">
      {/* Editorial Announcement Bar */}
      <div className="top-banner">
        <div className="top-banner-inner">
          <span className="badge-pill">HACKATHON EXCLUSIVE</span>
          <span className="banner-text">
            Complimentary Pan-India Delivery on orders above ₹499 • Use code <strong>QUANTARA50</strong> for ₹50 Off
          </span>
          <span className="banner-contact">Concierge: 1800-QUANTARA</span>
        </div>
      </div>

      {/* Main Luxury Navigation Bar */}
      <nav className="main-navbar">
        <div className="navbar-container">
          {/* Left Actions: Shopping Bag & Search trigger */}
          <div className="nav-left-group">
            <button
              type="button"
              className={`nav-icon-link ${currentPage === 'cart' ? 'active' : ''}`}
              onClick={() => {
                setCurrentPage('cart');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              title="Shopping Bag"
              aria-label="View Shopping Cart"
            >
              <div className="icon-with-badge">
                <IconCart size={22} />
                {(cartSummary?.itemsCount ?? 0) > 0 && (
                  <span className="counter-badge cart-badge">
                    {cartSummary.itemsCount}
                  </span>
                )}
              </div>
              <span className="nav-text-hide-mobile">Bag</span>
            </button>

            <button
              type="button"
              className={`nav-icon-link ${searchOpen ? 'active' : ''}`}
              onClick={() => setSearchOpen(!searchOpen)}
              title="Search catalog"
              aria-label="Toggle search bar"
            >
              <IconSearch size={20} />
              <span className="nav-text-hide-mobile">Search</span>
            </button>
          </div>

          {/* Center Brand Identity (Editorial Typography) */}
          <div
            className="brand-logo"
            onClick={() => {
              setCurrentPage('home');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            role="button"
            tabIndex={0}
          >
            <div className="brand-monogram">
              <IconOrbitalQ size={32} />
            </div>
            <div className="brand-text-group">
              <span className="brand-name">QUANTARA</span>
              <span className="brand-tagline">BEYOND SHOPPING</span>
            </div>
          </div>

          {/* Right Actions: Wishlist, Store Link, Cart Total, Menu */}
          <div className="nav-right-group">
            <button
              type="button"
              className="nav-ai-pill-btn"
              onClick={() => setAiAssistantOpen(true)}
              title="Launch QUANTARA Intelligence"
            >
              <IconAiBrain size={16} />
              <span>AI Co-Pilot</span>
            </button>

            <button
              type="button"
              className={`nav-action-pill ${currentPage === 'home' ? 'active' : ''}`}
              onClick={() => {
                setCurrentPage('home');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            >
              Catalog
            </button>

            <button
              type="button"
              className="nav-icon-link"
              onClick={() => {
                setCurrentPage('home');
                const el = document.getElementById('products-section');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              title={`Saved Items (${wishlist?.length ?? 0})`}
              aria-label="Wishlist"
            >
              <div className="icon-with-badge">
                <IconHeart
                  size={20}
                  filled={(wishlist?.length ?? 0) > 0}
                  className={(wishlist?.length ?? 0) > 0 ? 'text-gold' : ''}
                />
                {(wishlist?.length ?? 0) > 0 && (
                  <span className="counter-badge gold-badge">
                    {wishlist.length}
                  </span>
                )}
              </div>
            </button>

            {/* Quick Cart Pill */}
            <button
              type="button"
              className="quick-cart-pill"
              onClick={() => {
                setCurrentPage('cart');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            >
              <span className="pill-cart-label">Cart</span>
              <span className="pill-cart-total">
                ₹{(cartSummary?.grandTotal ?? 0).toLocaleString('en-IN')}
              </span>
            </button>

            {/* Mobile Hamburger Menu Toggle */}
            <button
              type="button"
              className="mobile-hamburger-btn"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle navigation menu"
            >
              <div className={`hamburger-bar ${mobileMenuOpen ? 'open' : ''}`}></div>
            </button>
          </div>
        </div>

        {/* Search Bar Drawer / Dropdown */}
        <div className={`nav-search-bar-drawer ${searchOpen ? 'open' : ''}`}>
          <div className="search-drawer-inner">
            <form className="nav-search-form" onSubmit={handleSearchSubmit}>
              <IconSearch size={18} className="search-icon" />
              <input
                type="text"
                className="search-input"
                placeholder="Search across electronics, fashion, groceries, home appliances, beauty..."
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  if (currentPage !== 'home') setCurrentPage('home');
                }}
                autoFocus={searchOpen}
              />
              {searchQuery && (
                <button
                  type="button"
                  className="search-clear-btn"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                >
                  <IconClose size={16} />
                </button>
              )}
              <button type="submit" className="search-submit-btn">
                Search
              </button>
            </form>
          </div>
        </div>

        {/* Category Navigation Bar */}
        <div className={`categories-subnav ${mobileMenuOpen ? 'mobile-open' : ''}`}>
          <div className="categories-subnav-inner">
            <span className="subnav-label">Categories:</span>
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                className={`category-nav-link ${selectedCategory === cat.id ? 'active' : ''}`}
                onClick={() => handleCategoryClick(cat.id)}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>
      </nav>
    </header>
  );
}
