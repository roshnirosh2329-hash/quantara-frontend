import { useEffect, useMemo, useState } from 'react';
import { useShop } from '../context/useShop';
import { getRecommendations } from '../services/api';
import {
  IconCart,
  IconEye,
  IconStar,
  IconCheck
} from './Icons';

export default function RecentlyViewedAndRecommended() {
  const {
    inventory,
    recentlyViewed,
    setQuickViewProduct,
    addToCart,
    getCartQuantity,
    getRemainingStock
  } = useShop();

  const [backendRecommendations, setBackendRecommendations] = useState([]);
  const [recommendationLoading, setRecommendationLoading] = useState(true);
  const [recommendationError, setRecommendationError] = useState('');

  // Get recommendations from the Node.js backend
  useEffect(() => {
    let isActive = true;

    const fetchRecommendations = async () => {
      if (!Array.isArray(inventory) || inventory.length === 0) {
        setRecommendationLoading(false);
        return;
      }

      setRecommendationLoading(true);
      setRecommendationError('');

      try {
        const data = await getRecommendations({
          category: 'Electronics',
          preferredTags: ['audio', 'wireless', 'technology'],
          maxBudget: 5000,
          products: inventory
        });

        if (isActive) {
          setBackendRecommendations(
            Array.isArray(data.recommendations)
              ? data.recommendations
              : []
          );
        }
      } catch (error) {
        console.error('Recommendation error:', error);

        if (isActive) {
          setRecommendationError(
            'Unable to load smart recommendations right now.'
          );
        }
      } finally {
        if (isActive) {
          setRecommendationLoading(false);
        }
      }
    };

    fetchRecommendations();

    return () => {
      isActive = false;
    };
  }, [inventory]);

  // Match backend results with original store products
  const recommendedProducts = useMemo(() => {
    const allProducts = Array.isArray(inventory) ? inventory : [];

    if (backendRecommendations.length > 0) {
      return backendRecommendations
        .map(recommendation =>
          allProducts.find(product => product.id === recommendation.id)
        )
        .filter(Boolean)
        .slice(0, 4);
    }

    // Fallback recommendations if backend is unavailable
    return [...allProducts]
      .sort((a, b) => (Number(b.rating) || 0) - (Number(a.rating) || 0))
      .slice(0, 4);
  }, [backendRecommendations, inventory]);

  // Recently viewed products
  const viewedProducts = useMemo(() => {
    if (!Array.isArray(recentlyViewed)) return [];

    const allProducts = Array.isArray(inventory) ? inventory : [];

    return recentlyViewed
      .map(id => allProducts.find(product => product.id === id))
      .filter(Boolean)
      .slice(0, 4);
  }, [recentlyViewed, inventory]);

  // Product card
  const renderProductCard = (product, isRecommended = false) => {
    const remainingStock = getRemainingStock(product.id);
    const cartQuantity = getCartQuantity(product.id);

    return (
      <article className="discovery-product-card" key={product.id}>
        <div
          className="discovery-product-image"
          onClick={() => setQuickViewProduct(product)}
          role="button"
          tabIndex={0}
          onKeyDown={event => {
            if (event.key === 'Enter') {
              setQuickViewProduct(product);
            }
          }}
        >
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
          />

          {product.badge && (
            <span className="product-badge">
              {product.badge}
            </span>
          )}

          {isRecommended && (
            <span className="shelf-badge">
              <IconCheck size={12} /> AI Pick
            </span>
          )}
        </div>

        <div className="discovery-product-info">
          <span className="product-category">
            {product.category}
          </span>

          <h4>{product.name}</h4>

          <div className="product-rating">
            <IconStar size={14} />
            <span>{product.rating || 'New'}</span>
            <span>
              ({product.reviewsCount || 0} reviews)
            </span>
          </div>

          <div className="product-price">
            <strong>₹{Number(product.price).toLocaleString('en-IN')}</strong>

            {product.originalPrice && (
              <del>
                ₹{Number(product.originalPrice).toLocaleString('en-IN')}
              </del>
            )}
          </div>

          <p className="product-stock">
            {remainingStock > 0
              ? `${remainingStock} available`
              : 'Out of stock'}
          </p>

          <div className="discovery-product-actions">
            <button
              type="button"
              onClick={() => setQuickViewProduct(product)}
              className="quick-view-btn"
            >
              <IconEye size={16} />
              View
            </button>

            <button
              type="button"
              onClick={() => addToCart(product)}
              disabled={remainingStock <= 0}
              className="add-to-cart-btn"
            >
              <IconCart size={16} />
              {cartQuantity > 0
                ? `Add (${cartQuantity})`
                : 'Add to Cart'}
            </button>
          </div>
        </div>
      </article>
    );
  };

  return (
    <section className="discovery-shelves-section">

      {/* AI Recommendations */}
      <div className="discovery-shelf">
        <div className="shelf-header">
          <div>
            <span className="shelf-eyebrow">
              AI POWERED DISCOVERY
            </span>

            <h3 className="shelf-title">
              Personalized Recommendations
            </h3>

            <p>
              Smart product matching powered by QUANTARA.
            </p>
          </div>

          <span className="shelf-badge">
            <IconCheck size={12} />
            Quantum Neural Engine
          </span>
        </div>

        {recommendationLoading && (
          <p>Finding your best product matches...</p>
        )}

        {!recommendationLoading && recommendationError && (
          <p>{recommendationError} Showing popular products instead.</p>
        )}

        {!recommendationLoading && recommendedProducts.length === 0 && (
          <p>No recommendations available yet.</p>
        )}

        <div className="shelf-grid">
          {recommendedProducts.map(product =>
            renderProductCard(product, true)
          )}
        </div>
      </div>

      {/* Recently Viewed */}
      {viewedProducts.length > 0 && (
        <div className="discovery-shelf">
          <div className="shelf-header">
            <div>
              <span className="shelf-eyebrow">
                YOUR SHOPPING JOURNEY
              </span>

              <h3 className="shelf-title">
                Recently Viewed Products
              </h3>
            </div>
          </div>

          <div className="shelf-grid">
            {viewedProducts.map(product =>
              renderProductCard(product)
            )}
          </div>
        </div>
      )}

    </section>
  );
}