import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { CartItem, DemoOrder, Product, ProductVariant } from '../types';
import { FREE_SHIPPING_THRESHOLD } from '../utils';

const STORAGE_KEYS = {
  cart: 'aurel_cart_v1',
  wishlist: 'aurel_wishlist_v1',
  orders: 'aurel_orders_v1',
  announcement: 'aurel_announcement_dismissed_v1',
};

interface AurelStoreValue {
  cart: CartItem[];
  wishlist: string[];
  orders: DemoOrder[];
  cartCount: number;
  cartSubtotal: number;
  freeShippingRemaining: number;
  isCartOpen: boolean;
  isSearchOpen: boolean;
  quickViewProduct: Product | null;
  toastMessage: string | null;
  announcementDismissed: boolean;
  addToCart: (
    product: Product,
    options?: { variant?: ProductVariant; size?: string; quantity?: number; openDrawer?: boolean }
  ) => void;
  removeFromCart: (key: string) => void;
  updateQuantity: (key: string, quantity: number) => void;
  clearCart: () => void;
  toggleWishlist: (product: Product) => void;
  isWishlisted: (productId: string) => boolean;
  openCart: () => void;
  closeCart: () => void;
  openSearch: () => void;
  closeSearch: () => void;
  openQuickView: (product: Product) => void;
  closeQuickView: () => void;
  dismissAnnouncement: () => void;
  showToast: (message: string) => void;
  recordOrder: (order: DemoOrder) => void;
}

const AurelStoreContext = createContext<AurelStoreValue | null>(null);

const readJSON = <T,>(key: string, fallback: T): T => {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
};

export const AurelStoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<CartItem[]>(() => readJSON<CartItem[]>(STORAGE_KEYS.cart, []));
  const [wishlist, setWishlist] = useState<string[]>(() =>
    readJSON<string[]>(STORAGE_KEYS.wishlist, [])
  );
  const [orders, setOrders] = useState<DemoOrder[]>(() =>
    readJSON<DemoOrder[]>(STORAGE_KEYS.orders, [])
  );
  const [announcementDismissed, setAnnouncementDismissed] = useState<boolean>(() =>
    readJSON<boolean>(STORAGE_KEYS.announcement, false)
  );
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.wishlist, JSON.stringify(wishlist));
    } catch {
      // Ignore storage quota errors
    }
  }, [wishlist]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(orders));
    } catch {
      // Ignore storage quota errors
    }
  }, [orders]);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2800);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const addToCart = useCallback<AurelStoreValue['addToCart']>(
    (product, options = {}) => {
      const variant = options.variant ?? product.variants[0];
      const size = options.size ?? product.sizes?.[0];
      const quantity = Math.max(1, options.quantity ?? 1);
      const key = `${product.id}__${variant.id}__${size ?? 'std'}`;

      setCart((prev) => {
        const existing = prev.find((item) => item.key === key);
        if (existing) {
          return prev.map((item) =>
            item.key === key ? { ...item, quantity: Math.min(10, item.quantity + quantity) } : item
          );
        }
        return [
          ...prev,
          {
            key,
            productId: product.id,
            slug: product.slug,
            name: product.name,
            category: product.category,
            price: product.price,
            originalPrice: product.originalPrice,
            quantity,
            variantLabel: variant.label,
            variantSwatch: variant.swatch,
            size,
            image: product.gallery[0],
          },
        ];
      });

      showToast(`${product.name} added to your bag`);
      if (options.openDrawer !== false) {
        setIsCartOpen(true);
      }
    },
    [showToast]
  );

  const removeFromCart = useCallback((key: string) => {
    setCart((prev) => prev.filter((item) => item.key !== key));
  }, []);

  const updateQuantity = useCallback((key: string, quantity: number) => {
    if (quantity <= 0) {
      setCart((prev) => prev.filter((item) => item.key !== key));
      return;
    }
    setCart((prev) =>
      prev.map((item) => (item.key === key ? { ...item, quantity: Math.min(10, quantity) } : item))
    );
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const toggleWishlist = useCallback(
    (product: Product) => {
      setWishlist((prev) => {
        const exists = prev.includes(product.id);
        if (exists) {
          showToast(`${product.name} removed from wishlist`);
          return prev.filter((id) => id !== product.id);
        }
        showToast(`${product.name} saved to wishlist`);
        return [...prev, product.id];
      });
    },
    [showToast]
  );

  const isWishlisted = useCallback((productId: string) => wishlist.includes(productId), [wishlist]);

  const dismissAnnouncement = useCallback(() => {
    setAnnouncementDismissed(true);
    try {
      window.localStorage.setItem(STORAGE_KEYS.announcement, 'true');
    } catch {
      // Ignore
    }
  }, []);

  const recordOrder = useCallback((order: DemoOrder) => {
    setOrders((prev) => [order, ...prev]);
    setCart([]);
  }, []);

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const cartSubtotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [cart]
  );

  const freeShippingRemaining = Math.max(0, FREE_SHIPPING_THRESHOLD - cartSubtotal);

  const value = useMemo<AurelStoreValue>(
    () => ({
      cart,
      wishlist,
      orders,
      cartCount,
      cartSubtotal,
      freeShippingRemaining,
      isCartOpen,
      isSearchOpen,
      quickViewProduct,
      toastMessage,
      announcementDismissed,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      toggleWishlist,
      isWishlisted,
      openCart: () => setIsCartOpen(true),
      closeCart: () => setIsCartOpen(false),
      openSearch: () => setIsSearchOpen(true),
      closeSearch: () => setIsSearchOpen(false),
      openQuickView: (product) => setQuickViewProduct(product),
      closeQuickView: () => setQuickViewProduct(null),
      dismissAnnouncement,
      showToast,
      recordOrder,
    }),
    [
      cart,
      wishlist,
      orders,
      cartCount,
      cartSubtotal,
      freeShippingRemaining,
      isCartOpen,
      isSearchOpen,
      quickViewProduct,
      toastMessage,
      announcementDismissed,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      toggleWishlist,
      isWishlisted,
      dismissAnnouncement,
      showToast,
      recordOrder,
    ]
  );

  return <AurelStoreContext.Provider value={value}>{children}</AurelStoreContext.Provider>;
};

export const useAurelStore = (): AurelStoreValue => {
  const ctx = useContext(AurelStoreContext);
  if (!ctx) {
    throw new Error('useAurelStore must be used inside AurelStoreProvider');
  }
  return ctx;
};
