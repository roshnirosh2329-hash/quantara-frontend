import { useState, useMemo, useEffect } from 'react';
import { ShopContext } from './ShopContextInstance';
import { PRODUCTS, PROMO_CODES } from '../data/products';

export function ShopProvider({ children }) {
  // Live Inventory State (persisted in localStorage with defensive merging)
  const [inventory, setInventory] = useState(() => {
    try {
      const saved = localStorage.getItem('quantara_inventory');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed.map((item) => {
            const def = PRODUCTS.find((p) => p.id === item?.id) || PRODUCTS[0];
            return {
              ...def,
              ...item,
              price: typeof item?.price === 'number' ? item.price : def.price,
              stock: typeof item?.stock === 'number' ? item.stock : def.stock,
            };
          });
        }
      }
    } catch {
      // fallback
    }
    return PRODUCTS;
  });

  // Save inventory to localStorage whenever it changes
  useEffect(() => {
    try {
      if (Array.isArray(inventory)) {
        localStorage.setItem('quantara_inventory', JSON.stringify(inventory));
      }
    } catch {
      // ignore
    }
  }, [inventory]);

  // Cart State (persisted in localStorage with defensive validation)
  const [cart, setCart] = useState(() => {
    try {
      const saved = localStorage.getItem('quantara_cart');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed.filter(Boolean).map((item) => {
            const def = PRODUCTS.find((p) => p.id === item?.id) || PRODUCTS[0];
            return {
              ...def,
              ...item,
              price: typeof item?.price === 'number' ? item.price : def.price,
              quantity: Math.max(1, Number(item?.quantity) || 1),
            };
          });
        }
      }
    } catch {
      // fallback
    }
    return [{ ...PRODUCTS[0], quantity: 1 }];
  });

  useEffect(() => {
    try {
      if (Array.isArray(cart)) {
        localStorage.setItem('quantara_cart', JSON.stringify(cart));
      }
    } catch {
      // ignore
    }
  }, [cart]);

  // Wishlist State (persisted in localStorage)
  const [wishlist, setWishlist] = useState(() => {
    try {
      const saved = localStorage.getItem('quantara_wishlist');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed.filter((id) => typeof id === 'number');
      }
    } catch {
      // fallback
    }
    return [PRODUCTS[1]?.id ?? 2];
  });

  useEffect(() => {
    try {
      if (Array.isArray(wishlist)) {
        localStorage.setItem('quantara_wishlist', JSON.stringify(wishlist));
      }
    } catch {
      // ignore
    }
  }, [wishlist]);

  // Recently Viewed Products
  const [recentlyViewed, setRecentlyViewed] = useState(() => {
    try {
      const saved = localStorage.getItem('quantara_recently_viewed');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed.filter((id) => typeof id === 'number');
      }
    } catch {
      // fallback
    }
    return [PRODUCTS[0]?.id ?? 1, PRODUCTS[1]?.id ?? 2];
  });

  useEffect(() => {
    try {
      if (Array.isArray(recentlyViewed)) {
        localStorage.setItem('quantara_recently_viewed', JSON.stringify(recentlyViewed));
      }
    } catch {
      // ignore
    }
  }, [recentlyViewed]);

  // Navigation & Page state: 'home' | 'cart'
  const [currentPage, setCurrentPage] = useState('home');

  // Filter & Search states
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('featured');
  const [inStockOnly, setInStockOnly] = useState(false);
  const [priceRange, setPriceRange] = useState('all'); // 'all' | 'under2k' | '2k-5k' | 'above5k'

  // Quick View Product Modal
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  // QUANTARA Intelligence modal open state
  const [aiAssistantOpen, setAiAssistantOpen] = useState(false);

  // Checkout modal
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [orderConfirmed, setOrderConfirmed] = useState(null);

  // Promo code
  const [couponCode, setCouponCode] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState(null);

  // Toast notifications
  const [toasts, setToasts] = useState([]);

  const addToast = (message, type = 'success') => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3800);
  };

  const removeToast = (id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Track product view in recently viewed list
  const trackProductView = (productId) => {
    if (!productId) return;
    setRecentlyViewed((prev) => {
      const current = Array.isArray(prev) ? prev : [];
      const filtered = current.filter((id) => id !== productId);
      return [productId, ...filtered].slice(0, 8);
    });
  };

  // Open product modal with auto-tracking
  const openProductModal = (product) => {
    setQuickViewProduct(product);
    if (product?.id) {
      trackProductView(product.id);
    }
  };

  // Helper: get current quantity in cart for a specific product
  const getCartQuantity = (productId) => {
    if (!Array.isArray(cart)) return 0;
    const item = cart.find((i) => i?.id === productId);
    return item ? (Number(item.quantity) || 0) : 0;
  };

  // Helper: get product live stock from inventory
  const getProductStock = (productId) => {
    const list = Array.isArray(inventory) ? inventory : PRODUCTS;
    const prod = list.find((p) => p?.id === productId);
    return prod ? (Number(prod.stock) || 0) : 0;
  };

  // Helper: get remaining stock for a product considering cart
  const getRemainingStock = (product) => {
    if (!product) return 0;
    const currentStock = getProductStock(product.id);
    const inCart = getCartQuantity(product.id);
    return Math.max(0, currentStock - inCart);
  };

  // Add to cart with real live stock check
  const addToCart = (product, qtyToAdd = 1) => {
    if (!product) return false;
    const currentStock = getProductStock(product.id);
    if (currentStock <= 0) {
      addToast(`"${product.name || 'Product'}" is depleted / sold out.`, 'warning');
      return false;
    }

    const currentQty = getCartQuantity(product.id);
    const newQty = currentQty + qtyToAdd;

    if (newQty > currentStock) {
      addToast(`Inventory limit reached! Only ${currentStock} units available in stock.`, 'warning');
      return false;
    }

    setCart((prevCart) => {
      const currentCart = Array.isArray(prevCart) ? prevCart : [];
      const existing = currentCart.find((item) => item?.id === product.id);
      if (existing) {
        return currentCart.map((item) =>
          item?.id === product.id ? { ...item, quantity: (Number(item.quantity) || 0) + qtyToAdd } : item
        );
      } else {
        return [...currentCart, { ...product, quantity: qtyToAdd }];
      }
    });

    trackProductView(product.id);
    addToast(`Added "${product.name}" to cart • Node Synced`, 'success');
    return true;
  };

  // Update item quantity in cart
  const updateQuantity = (productId, delta) => {
    const currentStock = getProductStock(productId);

    setCart((prevCart) => {
      const currentCart = Array.isArray(prevCart) ? prevCart : [];
      const item = currentCart.find((i) => i?.id === productId);
      if (!item) return currentCart;

      const newQty = (Number(item.quantity) || 0) + delta;

      if (newQty <= 0) {
        addToast(`Removed "${item.name}" from cart.`, 'info');
        return currentCart.filter((i) => i?.id !== productId);
      }

      if (newQty > currentStock) {
        addToast(`Stock limit reached! Only ${currentStock} units available.`, 'warning');
        return currentCart;
      }

      return currentCart.map((i) =>
        i?.id === productId ? { ...i, quantity: newQty } : i
      );
    });
  };

  // Remove single item completely from cart
  const removeFromCart = (productId) => {
    const currentCart = Array.isArray(cart) ? cart : [];
    const item = currentCart.find((i) => i?.id === productId);
    if (item) {
      setCart((prev) => (Array.isArray(prev) ? prev.filter((i) => i?.id !== productId) : []));
      addToast(`Removed "${item.name}" from cart.`, 'info');
    }
  };

  // Clear all items from cart
  const clearCart = () => {
    setCart([]);
    addToast('Cart cleared • All nodes released.', 'info');
  };

  // Wishlist toggle
  const toggleWishlist = (productId) => {
    if (!productId) return;
    setWishlist((prev) => {
      const current = Array.isArray(prev) ? prev : [];
      const exists = current.includes(productId);
      const list = Array.isArray(inventory) ? inventory : PRODUCTS;
      const product = list.find((p) => p?.id === productId) || PRODUCTS[0];
      const name = product ? product.name : 'Product';
      if (exists) {
        addToast(`Removed "${name}" from Wishlist.`, 'info');
        return current.filter((id) => id !== productId);
      } else {
        addToast(`Added "${name}" to Wishlist ⚡`, 'success');
        return [...current, productId];
      }
    });
  };

  // Apply Coupon
  const applyCoupon = (code) => {
    const cleanCode = (code || '').trim().toUpperCase();
    if (!cleanCode) return;

    const promo = PROMO_CODES[cleanCode];
    if (promo) {
      setAppliedCoupon({ code: cleanCode, ...promo });
      setCouponCode('');
      addToast(`Promo Code "${cleanCode}" applied: ${promo.label} ⚡`, 'success');
    } else {
      addToast(`Invalid code. Try "QUANTARA50" or "QUANTARA10"`, 'warning');
    }
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
    addToast('Coupon code removed.', 'info');
  };

  // Reset inventory back to factory defaults
  const resetDemoInventory = () => {
    setInventory(PRODUCTS);
    setCart([{ ...PRODUCTS[0], quantity: 1 }]);
    setWishlist([PRODUCTS[1]?.id ?? 2]);
    try {
      localStorage.removeItem('quantara_inventory');
      localStorage.removeItem('quantara_cart');
      localStorage.removeItem('quantara_wishlist');
      localStorage.removeItem('quantara_recently_viewed');
    } catch {
      // ignore
    }
    addToast('Inventory reset to factory specifications ⚡', 'info');
  };

  // Automatic Cart Price Calculations (Safe fallback to 0)
  const cartSummary = useMemo(() => {
    const validCart = Array.isArray(cart) ? cart.filter((i) => i && typeof i === 'object') : [];
    const itemsCount = validCart.reduce((sum, item) => sum + (Number(item?.quantity) || 0), 0);
    const subtotal = validCart.reduce(
      (sum, item) => sum + (Number(item?.price) || 0) * (Number(item?.quantity) || 0),
      0
    );
    const totalMRP = validCart.reduce(
      (sum, item) =>
        sum + (Number(item?.originalPrice) || Number(item?.price) || 0) * (Number(item?.quantity) || 0),
      0
    );
    const retailDiscount = Math.max(0, totalMRP - subtotal);

    const freeDeliveryThreshold = 499;
    let deliveryFee = subtotal >= freeDeliveryThreshold || subtotal === 0 ? 0 : 49;

    let couponDiscount = 0;
    if (appliedCoupon) {
      const couponAmt = Number(appliedCoupon.amount) || 0;
      if (appliedCoupon.discountType === 'percent') {
        couponDiscount = Math.round((subtotal * couponAmt) / 100);
      } else if (appliedCoupon.discountType === 'fixed') {
        couponDiscount = Math.min(subtotal, couponAmt);
      } else if (appliedCoupon.discountType === 'free_delivery') {
        deliveryFee = 0;
      }
    }

    const platformFee = subtotal > 0 ? 9 : 0;
    const grandTotal = Math.max(0, subtotal - couponDiscount + deliveryFee + platformFee);

    return {
      itemsCount,
      subtotal,
      totalMRP,
      retailDiscount,
      deliveryFee,
      freeDeliveryThreshold,
      couponDiscount,
      platformFee,
      grandTotal,
    };
  }, [cart, appliedCoupon]);

  // Filtered & Sorted Products List (completely safe fallback)
  const filteredProducts = useMemo(() => {
    const list = Array.isArray(inventory) ? inventory : PRODUCTS;
    return list.filter((product) => {
      if (!product || typeof product !== 'object') return false;
      if (selectedCategory !== 'all' && product.category !== selectedCategory) {
        return false;
      }

      if (inStockOnly && (Number(product.stock) || 0) <= 0) {
        return false;
      }

      if (priceRange === 'under2k' && (Number(product.price) || 0) >= 2000) {
        return false;
      }
      if (priceRange === '2k-5k' && ((Number(product.price) || 0) < 2000 || (Number(product.price) || 0) > 5000)) {
        return false;
      }
      if (priceRange === 'above5k' && (Number(product.price) || 0) <= 5000) {
        return false;
      }

      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const matchesName = (product.name || '').toLowerCase().includes(q);
        const matchesCategory = (product.category || '').toLowerCase().includes(q);
        const matchesBrand = (product.brand || '').toLowerCase().includes(q);
        const matchesDesc = (product.description || '').toLowerCase().includes(q);
        const matchesCode = (product.code || '').toLowerCase().includes(q);
        const matchesAiTags =
          Array.isArray(product.aiTags) && product.aiTags.some((t) => (t || '').toLowerCase().includes(q));
        if (!matchesName && !matchesCategory && !matchesBrand && !matchesDesc && !matchesCode && !matchesAiTags) {
          return false;
        }
      }

      return true;
    }).sort((a, b) => {
      if (sortBy === 'price-low') return (Number(a.price) || 0) - (Number(b.price) || 0);
      if (sortBy === 'price-high') return (Number(b.price) || 0) - (Number(a.price) || 0);
      if (sortBy === 'rating') return (Number(b.rating) || 0) - (Number(a.rating) || 0);
      if (sortBy === 'stock') return (Number(b.stock) || 0) - (Number(a.stock) || 0);
      return (Number(a.id) || 0) - (Number(b.id) || 0);
    });
  }, [inventory, selectedCategory, inStockOnly, priceRange, searchQuery, sortBy]);

  // Reset all active filters
  const resetAllFilters = () => {
    setSearchQuery('');
    setSelectedCategory('all');
    setSortBy('featured');
    setInStockOnly(false);
    setPriceRange('all');
  };

  // Complete Order & DYNAMICALLY DEDUCT INVENTORY!
  const completeOrder = (orderDetails) => {
    const orderId = 'QNTR-' + Math.floor(100000 + Math.random() * 900000);
    const newOrder = {
      orderId,
      items: Array.isArray(cart) ? [...cart] : [],
      summary: { ...cartSummary },
      details: orderDetails,
      date: new Date().toLocaleString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }),
    };

    // Live inventory deduction for every purchased unit!
    setInventory((prevInventory) => {
      const currentList = Array.isArray(prevInventory) ? prevInventory : PRODUCTS;
      const updated = currentList.map((prod) => {
        const cartItem = (Array.isArray(cart) ? cart : []).find((c) => c?.id === prod?.id);
        if (cartItem) {
          const newStock = Math.max(0, (Number(prod.stock) || 0) - (Number(cartItem.quantity) || 1));
          return { ...prod, stock: newStock };
        }
        return prod;
      });
      try {
        localStorage.setItem('quantara_inventory', JSON.stringify(updated));
      } catch {
        // ignore
      }
      return updated;
    });

    setOrderConfirmed(newOrder);
    setCart([]);
    setAppliedCoupon(null);
    setIsCheckoutOpen(false);
    addToast(`Order Confirmed • Node ID ${orderId} • Stock Deducted`, 'success');
  };

  const value = {
    inventory,
    cart,
    wishlist,
    recentlyViewed,
    currentPage,
    setCurrentPage,
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    sortBy,
    setSortBy,
    inStockOnly,
    setInStockOnly,
    priceRange,
    setPriceRange,
    resetAllFilters,
    quickViewProduct,
    setQuickViewProduct: openProductModal,
    aiAssistantOpen,
    setAiAssistantOpen,
    isCheckoutOpen,
    setIsCheckoutOpen,
    orderConfirmed,
    setOrderConfirmed,
    couponCode,
    setCouponCode,
    appliedCoupon,
    applyCoupon,
    removeCoupon,
    toasts,
    addToast,
    removeToast,
    getCartQuantity,
    getProductStock,
    getRemainingStock,
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart,
    toggleWishlist,
    trackProductView,
    resetDemoInventory,
    cartSummary,
    filteredProducts,
    completeOrder,
  };

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
}

export default ShopProvider;
