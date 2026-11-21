import { useShop } from '../context/useShop';
import { CATEGORIES } from '../data/products';
import { IconCategory, IconClose, IconSearch, IconRotate } from './Icons';

const SEARCH_SUGGESTIONS = [
  'ANC Headphones',
  'AMOLED Watch',
  'Silk Saree',
  'Gir Cow Ghee',
  'Air Fryer',
  'Amber Oud',
  'Knit Runners',
];

const PRICE_TIERS = [
  { id: 'all', label: 'All Prices' },
  { id: 'under2k', label: 'Under ₹2,000' },
  { id: '2k-5k', label: '₹2,000 – ₹5,000' },
  { id: 'above5k', label: 'Above ₹5,000' },
];

export default function CategoryFilter() {
  const {
    selectedCategory,
    setSelectedCategory,
    sortBy,
    setSortBy,
    inStockOnly,
    setInStockOnly,
    priceRange,
    setPriceRange,
    searchQuery,
    setSearchQuery,
    filteredProducts,
    inventory,
    resetAllFilters,
  } = useShop();

  const allProducts = Array.isArray(inventory) ? inventory : [];

  // Compute item count per category
  const getCategoryCount = (catId) => {
    if (catId === 'all') return allProducts.length;
    return allProducts.filter((p) => p.category === catId).length;
  };

  const hasActiveFilters =
    selectedCategory !== 'all' ||
    searchQuery.trim() !== '' ||
    inStockOnly ||
    priceRange !== 'all' ||
    sortBy !== 'featured';

  return (
    <section className="category-filter-section" id="products-section">
      {/* Catalog Section Header */}
      <div className="section-header-row">
        <div>
          <span className="catalog-eyebrow">CURATED INVENTORY</span>
          <h2 className="section-title">
            {selectedCategory === 'all'
              ? 'Featured Products & Catalog'
              : `${selectedCategory} Collection`}
          </h2>
          <p className="section-subtitle">
            Displaying <strong>{filteredProducts.length}</strong> authenticated luxury items in Indian Rupees (₹)
          </p>
        </div>

        {/* Clear Filters Reset Button */}
        {hasActiveFilters && (
          <button
            type="button"
            className="btn-clear-all-filters"
            onClick={resetAllFilters}
            title="Reset all active filters"
          >
            <IconRotate size={14} />
            <span>Clear All Filters</span>
          </button>
        )}
      </div>

      {/* Embedded Smart Search Input Bar */}
      <div className="catalog-search-bar-row">
        <div className="catalog-search-input-wrapper">
          <IconSearch size={18} className="search-bar-icon" />
          <input
            type="text"
            className="catalog-search-input"
            placeholder="Search by product name, category, brand, code, or specifications..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          {searchQuery && (
            <button
              type="button"
              className="search-clear-inline"
              onClick={() => setSearchQuery('')}
              aria-label="Clear search query"
            >
              <IconClose size={14} />
            </button>
          )}
        </div>

        {/* Instant Search Suggestions */}
        <div className="catalog-suggestions-scroll">
          <span className="sugg-tag-label">Popular:</span>
          {SEARCH_SUGGESTIONS.map((tag, idx) => (
            <button
              key={idx}
              type="button"
              className={`sugg-tag-btn ${searchQuery.toLowerCase() === tag.toLowerCase() ? 'active' : ''}`}
              onClick={() => setSearchQuery(tag)}
            >
              {tag}
            </button>
          ))}
        </div>
      </div>

      {/* Category Pills Bar */}
      <div className="category-pills-bar">
        {CATEGORIES.map((cat) => {
          const isActive = selectedCategory === cat.id;
          const count = getCategoryCount(cat.id);
          return (
            <button
              key={cat.id}
              className={`category-pill-btn ${isActive ? 'active' : ''}`}
              onClick={() => setSelectedCategory(cat.id)}
            >
              <IconCategory name={cat.icon} size={16} className="cat-icon" />
              <span>{cat.name}</span>
              <span className="cat-count-badge">{count}</span>
            </button>
          );
        })}
      </div>

      {/* Filter and Sorting Subcontrols Bar */}
      <div className="filter-subcontrols-bar">
        {/* Price Range Pills */}
        <div className="price-tiers-group">
          <span className="subcontrol-label">Price Range:</span>
          <div className="price-tiers-scroll">
            {PRICE_TIERS.map((tier) => (
              <button
                key={tier.id}
                type="button"
                className={`price-tier-btn ${priceRange === tier.id ? 'active' : ''}`}
                onClick={() => setPriceRange(tier.id)}
              >
                {tier.label}
              </button>
            ))}
          </div>
        </div>

        {/* In-Stock Only + Sort Select */}
        <div className="right-subcontrols">
          <label className={`instock-toggle-pill ${inStockOnly ? 'active' : ''}`}>
            <input
              type="checkbox"
              checked={inStockOnly}
              onChange={(e) => setInStockOnly(e.target.checked)}
            />
            <span className="dot"></span>
            <span>In-Stock Only</span>
          </label>

          <div className="sort-dropdown-wrapper">
            <label htmlFor="sort-select" className="sort-label">
              Sort:
            </label>
            <select
              id="sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="sort-select"
            >
              <option value="featured">Featured &amp; Trending</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Highest Customer Rating</option>
              <option value="stock">Stock Availability</option>
            </select>
          </div>
        </div>
      </div>

      {/* Active Filter Chips Summary */}
      {hasActiveFilters && (
        <div className="active-filters-chips-row">
          <span className="active-filter-label">Active Filters:</span>
          {searchQuery && (
            <span className="active-chip">
              Search: &quot;{searchQuery}&quot;
              <button type="button" onClick={() => setSearchQuery('')}>✕</button>
            </span>
          )}
          {selectedCategory !== 'all' && (
            <span className="active-chip">
              Category: {selectedCategory}
              <button type="button" onClick={() => setSelectedCategory('all')}>✕</button>
            </span>
          )}
          {priceRange !== 'all' && (
            <span className="active-chip">
              Price: {PRICE_TIERS.find((t) => t.id === priceRange)?.label}
              <button type="button" onClick={() => setPriceRange('all')}>✕</button>
            </span>
          )}
          {inStockOnly && (
            <span className="active-chip">
              In-Stock Only
              <button type="button" onClick={() => setInStockOnly(false)}>✕</button>
            </span>
          )}
          {sortBy !== 'featured' && (
            <span className="active-chip">
              Sorted
              <button type="button" onClick={() => setSortBy('featured')}>✕</button>
            </span>
          )}
        </div>
      )}
    </section>
  );
}
