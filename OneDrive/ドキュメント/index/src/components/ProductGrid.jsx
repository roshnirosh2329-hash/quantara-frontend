import { useShop } from '../context/useShop';
import ProductCard from './ProductCard';
import { IconSearch } from './Icons';

export default function ProductGrid() {
  const { filteredProducts, searchQuery, resetAllFilters, setSearchQuery } = useShop();

  if (filteredProducts.length === 0) {
    return (
      <div className="empty-products-wrapper">
        <div className="empty-products-card">
          <div className="empty-search-icon">
            <IconSearch size={44} />
          </div>
          <h3 className="empty-title">No Matching Quantum Drops Found</h3>
          <p className="empty-description">
            {searchQuery
              ? `We couldn't find items matching "${searchQuery}". Check for spelling differences or try broader terms.`
              : 'No items match your selected category, price range, or stock filter.'}
          </p>

          <div className="empty-suggested-tags">
            <span>Try searching:</span>
            {['Headphones', 'Watch', 'Saree', 'Ghee', 'Fryer'].map((term) => (
              <button
                key={term}
                type="button"
                className="empty-tag-pill"
                onClick={() => setSearchQuery(term)}
              >
                {term}
              </button>
            ))}
          </div>

          <div className="empty-products-actions">
            <button
              type="button"
              className="btn-reset-filters"
              onClick={resetAllFilters}
            >
              Reset All Filters
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="products-grid">
      {filteredProducts.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
