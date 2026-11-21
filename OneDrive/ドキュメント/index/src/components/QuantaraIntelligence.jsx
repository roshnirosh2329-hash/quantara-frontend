import { useState, useMemo } from 'react';
import { useShop } from '../context/useShop';
import { IconClose, IconAiBrain, IconCart, IconEye, IconCheck, IconStar } from './Icons';
import { AI_SUGGESTIONS } from '../data/products';

export default function QuantaraIntelligence() {
  const {
    inventory,
    aiAssistantOpen,
    setAiAssistantOpen,
    addToCart,
    setQuickViewProduct,
    getRemainingStock,
  } = useShop();

  const [inputQuery, setInputQuery] = useState('');
  const [activeQuery, setActiveQuery] = useState('headphones audio noise cancellation');
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  // Compute algorithmic recommendations
  const matchedProducts = useMemo(() => {
    if (!activeQuery.trim()) return [];
    const tokens = activeQuery.toLowerCase().split(/\s+/).filter(Boolean);

    const scored = inventory.map((product) => {
      let score = 0;
      const combinedText = `${product.name} ${product.category} ${product.brand} ${product.description} ${(product.aiTags || []).join(' ')}`.toLowerCase();

      tokens.forEach((t) => {
        if (product.name.toLowerCase().includes(t)) score += 40;
        if (product.category.toLowerCase().includes(t)) score += 30;
        if ((product.aiTags || []).some((tag) => tag.includes(t))) score += 25;
        if (product.description.toLowerCase().includes(t)) score += 15;
        if (combinedText.includes(t)) score += 10;
      });

      // boost for high ratings and in-stock
      if (product.stock > 0) score += 10;
      if (product.rating >= 4.8) score += 5;

      const confidence = Math.min(99, Math.max(78, Math.round(75 + score / 3)));
      return { ...product, confidence, score };
    });

    return scored
      .filter((p) => p.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 4);
  }, [inventory, activeQuery]);

  const handleRunSearch = (queryText) => {
    setIsAnalyzing(true);
    setActiveQuery(queryText);
    setTimeout(() => {
      setIsAnalyzing(false);
    }, 400);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (inputQuery.trim()) {
      handleRunSearch(inputQuery);
      setInputQuery('');
    }
  };

  if (!aiAssistantOpen) {
    return (
      <button
        type="button"
        className="ai-floating-trigger"
        onClick={() => setAiAssistantOpen(true)}
        aria-label="Launch QUANTARA Intelligence"
        title="QUANTARA Intelligence — Neural Co-Pilot"
      >
        <div className="ai-trigger-pulse"></div>
        <div className="ai-trigger-core">
          <IconAiBrain size={22} />
        </div>
        <span className="ai-trigger-label">QUANTARA AI</span>
      </button>
    );
  }

  return (
    <div
      className="modal-backdrop ai-modal-backdrop"
      onClick={() => setAiAssistantOpen(false)}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="ai-assistant-modal"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header telemetry */}
        <div className="ai-modal-header">
          <div className="ai-header-left">
            <div className="ai-pulse-indicator">
              <span className="ai-dot"></span>
              <span className="ai-ping"></span>
            </div>
            <div>
              <div className="ai-title-row">
                <h3 className="ai-title">QUANTARA INTELLIGENCE</h3>
                <span className="ai-version-badge">v2.6 NEURAL CORE</span>
              </div>
              <p className="ai-subtitle">
                Algorithmic product discovery and real-time inventory intelligence
              </p>
            </div>
          </div>
          <button
            type="button"
            className="ai-close-btn"
            onClick={() => setAiAssistantOpen(false)}
            aria-label="Close QUANTARA Intelligence"
          >
            <IconClose size={20} />
          </button>
        </div>

        {/* Input Bar */}
        <form onSubmit={handleSubmit} className="ai-input-form">
          <div className="ai-input-wrapper">
            <IconAiBrain size={18} className="ai-input-icon" />
            <input
              type="text"
              className="ai-search-input"
              placeholder="Ask anything (e.g. 'high-end audio for long flights', 'luxury skincare with gold', 'fastest laptop charger')..."
              value={inputQuery}
              onChange={(e) => setInputQuery(e.target.value)}
              autoFocus
            />
            <button type="submit" className="ai-run-btn">
              Analyze
            </button>
          </div>
        </form>

        {/* Suggestion Chips */}
        <div className="ai-prompts-bar">
          <span className="ai-prompts-label">Neural Presets:</span>
          <div className="ai-chips-scroll">
            {AI_SUGGESTIONS.map((sugg, idx) => (
              <button
                key={idx}
                type="button"
                className={`ai-chip ${activeQuery === sugg.query ? 'active' : ''}`}
                onClick={() => handleRunSearch(sugg.query)}
              >
                <span>{sugg.title}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Results Stream */}
        <div className="ai-results-area">
          <div className="ai-results-header">
            <span className="ai-results-count">
              {isAnalyzing
                ? 'Synthesizing catalog telemetry...'
                : `Found ${matchedProducts.length} high-confidence quantum matches`}
            </span>
            <span className="ai-active-filter">Target: &quot;{activeQuery}&quot;</span>
          </div>

          {isAnalyzing ? (
            <div className="ai-loading-state">
              <div className="ai-scanner-line"></div>
              <p>Analyzing telemetry, specs, and real-time stock levels...</p>
            </div>
          ) : matchedProducts.length === 0 ? (
            <div className="ai-empty-state">
              <p>No direct neural matches for that query. Try broader keywords like &quot;audio&quot;, &quot;silk&quot;, &quot;organic&quot;, or &quot;fryer&quot;.</p>
            </div>
          ) : (
            <div className="ai-products-grid">
              {matchedProducts.map((product) => {
                const remainingStock = getRemainingStock(product);
                const isOutOfStock = product.stock <= 0;

                return (
                  <div key={product.id} className="ai-product-card">
                    <div className="ai-card-image-box">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="ai-card-image"
                      />
                      <span className="ai-confidence-badge">
                        <IconCheck size={12} /> {product.confidence}% Match
                      </span>
                    </div>

                    <div className="ai-card-details">
                      <div className="ai-meta-row">
                        <span className="ai-category-tag">{product.category}</span>
                        <div className="ai-rating">
                          <IconStar size={12} /> {product.rating}
                        </div>
                      </div>

                      <h4
                        className="ai-card-title"
                        onClick={() => {
                          setQuickViewProduct(product);
                          setAiAssistantOpen(false);
                        }}
                      >
                        {product.name}
                      </h4>

                      <p className="ai-card-desc">{product.description}</p>

                      <div className="ai-card-footer">
                        <div className="ai-price-group">
                          <span className="ai-price">
                            ₹{(Number(product.price) || 0).toLocaleString('en-IN')}
                          </span>
                          <span className="ai-stock-hint">
                            {isOutOfStock
                              ? 'Out of Stock'
                              : `${remainingStock} available`}
                          </span>
                        </div>

                        <div className="ai-action-btns">
                          <button
                            type="button"
                            className="ai-btn-inspect"
                            onClick={() => {
                              setQuickViewProduct(product);
                              setAiAssistantOpen(false);
                            }}
                            title="Inspect specifications"
                          >
                            <IconEye size={15} />
                          </button>
                          <button
                            type="button"
                            className="ai-btn-add"
                            onClick={() => addToCart(product, 1)}
                            disabled={isOutOfStock || remainingStock <= 0}
                          >
                            <IconCart size={15} />
                            <span>Add</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
