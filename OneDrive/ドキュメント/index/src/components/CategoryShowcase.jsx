import { useShop } from '../context/useShop';
import { CATEGORY_SHOWCASE } from '../data/products';

export default function CategoryShowcase() {
  const { setSelectedCategory, setCurrentPage } = useShop();

  const handleSelectCategory = (categoryId) => {
    setSelectedCategory(categoryId);
    setCurrentPage('home');
    const el = document.getElementById('products-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="category-showcase-section">
      {/* Editorial Category Section Header inspired by the design */}
      <div className="showcase-header">
        <span className="showcase-eyebrow">CURATED COLLECTIONS</span>
        <h2 className="showcase-title">Shop by Category</h2>
        <div className="showcase-divider">
          <span className="divider-line"></span>
          <span className="divider-monogram">Q</span>
          <span className="divider-line"></span>
        </div>
      </div>

      {/* Grid of Minimalist Studio Tiles */}
      <div className="showcase-grid">
        {CATEGORY_SHOWCASE.map((item) => (
          <div
            key={item.id}
            className="showcase-card"
            onClick={() => handleSelectCategory(item.id)}
            role="button"
            tabIndex={0}
          >
            <div className="showcase-image-wrapper">
              <img
                src={item.image}
                alt={item.title}
                className="showcase-image"
                loading="lazy"
              />
              <div className="showcase-overlay"></div>
              {item.badge && (
                <span className="showcase-badge">{item.badge}</span>
              )}
            </div>

            <div className="showcase-content">
              <span className="showcase-cat-subtitle">{item.subtitle}</span>
              <h3 className="showcase-cat-title">{item.title}</h3>
              <div className="showcase-action-link">
                <span>View Products</span>
                <span className="link-arrow">→</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
