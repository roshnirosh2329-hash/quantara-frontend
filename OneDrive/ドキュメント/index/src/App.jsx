import { useEffect, useState } from 'react';
import { ShopProvider } from './context/ShopProvider';
import { useShop } from './context/useShop';
import { checkBackend } from './services/api';

import Navbar from './components/Navbar';
import HeroBanner from './components/HeroBanner';
import FlashDealBanner from './components/FlashDealBanner';
import CategoryShowcase from './components/CategoryShowcase';
import FeaturedSpotlight from './components/FeaturedSpotlight';
import CategoryFilter from './components/CategoryFilter';
import ProductGrid from './components/ProductGrid';
import RecentlyViewedAndRecommended from './components/RecentlyViewedAndRecommended';
import CartPage from './components/CartPage';
import ProductModal from './components/ProductModal';
import CheckoutModal from './components/CheckoutModal';
import QuantaraIntelligence from './components/QuantaraIntelligence';
import Toast from './components/Toast';
import Footer from './components/Footer';
import ErrorBoundary from './components/ErrorBoundary';

import './App.css';

function MainShopContent() {
  const { currentPage } = useShop();

  const [backendStatus, setBackendStatus] = useState('Checking...');

  useEffect(() => {
    checkBackend()
      .then((data) => {
        setBackendStatus(
          data?.status === 'healthy' ? 'Connected' : 'Disconnected'
        );
      })
      .catch(() => {
        setBackendStatus('Disconnected');
      });
  }, []);

  return (
    <>
      <div
        style={{
          padding: '8px',
          textAlign: 'center',
          background:
            backendStatus === 'Connected' ? '#d1fae5' : '#fee2e2',
          color: '#111',
          fontSize: '14px',
        }}
      >
        Backend Status: {backendStatus}
      </div>

      <main className="main-content-area">
        {currentPage === 'home' ? (
          <>
            <HeroBanner />
            <FlashDealBanner />

            <div className="store-container">
              <CategoryShowcase />
              <FeaturedSpotlight />
              <CategoryFilter />
              <ProductGrid />
              <RecentlyViewedAndRecommended />
            </div>
          </>
        ) : (
          <div className="store-container">
            <CartPage />
          </div>
        )}
      </main>
    </>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ShopProvider>
        <Navbar />
        <MainShopContent />
        <QuantaraIntelligence />
        <ProductModal />
        <CheckoutModal />
        <Toast />
        <Footer />
      </ShopProvider>
    </ErrorBoundary>
  );
}

export default App;