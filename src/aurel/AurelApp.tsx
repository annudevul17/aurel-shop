import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useRouter } from './router';
import { AurelStoreProvider } from './store/useAurelStore';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { QuickViewModal } from './components/QuickViewModal';
import { SearchOverlay } from './components/SearchOverlay';
import { Toast } from './components/Toast';
import { HomePage } from './pages/HomePage';
import { ShopPage } from './pages/ShopPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { CollectionsPage } from './pages/CollectionsPage';
import { CollectionDetailPage } from './pages/CollectionDetailPage';
import { WishlistPage } from './pages/WishlistPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';

const AurelRoutes: React.FC = () => {
  const { pathname } = useRouter();
  const normalized = pathname.replace(/\/+$/, '') || '/demo/aurel';

  let content: React.ReactNode;
  if (normalized === '/demo/aurel') {
    content = <HomePage />;
  } else if (normalized === '/demo/aurel/shop') {
    content = <ShopPage />;
  } else if (normalized.startsWith('/demo/aurel/product/')) {
    const slug = normalized.replace('/demo/aurel/product/', '');
    content = <ProductDetailPage slug={slug} />;
  } else if (normalized === '/demo/aurel/collections') {
    content = <CollectionsPage />;
  } else if (normalized.startsWith('/demo/aurel/collections/')) {
    const slug = normalized.replace('/demo/aurel/collections/', '');
    content = <CollectionDetailPage slug={slug} />;
  } else if (normalized === '/demo/aurel/wishlist') {
    content = <WishlistPage />;
  } else if (normalized === '/demo/aurel/checkout') {
    content = <CheckoutPage />;
  } else if (normalized === '/demo/aurel/about') {
    content = <AboutPage />;
  } else if (normalized === '/demo/aurel/contact') {
    content = <ContactPage />;
  } else {
    content = <HomePage />;
  }

  return (
    <div className="aurel-scope flex min-h-screen flex-col bg-[#090909] text-[#F3F0E9]">
      <Header />
      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={normalized}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          >
            {content}
          </motion.div>
        </AnimatePresence>
      </main>
      <Footer />
      <CartDrawer />
      <QuickViewModal />
      <SearchOverlay />
      <Toast />
    </div>
  );
};

export const AurelApp: React.FC = () => (
  <AurelStoreProvider>
    <AurelRoutes />
  </AurelStoreProvider>
);
