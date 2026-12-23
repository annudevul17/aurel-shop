import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Heart, Menu, Search, ShoppingBag, X } from 'lucide-react';
import { Link, useRouter } from '../router';
import { useAurelStore } from '../store/useAurelStore';
import { cn } from '../utils';

const NAV_LINKS = [
  { label: 'Shop', to: '/demo/aurel/shop' },
  { label: 'Collections', to: '/demo/aurel/collections' },
  { label: 'About', to: '/demo/aurel/about' },
  { label: 'Contact', to: '/demo/aurel/contact' },
];

export const Header: React.FC = () => {
  const { pathname } = useRouter();
  const {
    cartCount,
    wishlist,
    openCart,
    openSearch,
    announcementDismissed,
    dismissAnnouncement,
  } = useAurelStore();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const isHome = pathname === '/demo/aurel' || pathname === '/demo/aurel/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [mobileOpen]);

  return (
    <>
      <div className="fixed inset-x-0 top-0 z-40">
        {/* Slim dismissible Announcement Bar */}
        {!announcementDismissed && (
          <div className="relative flex h-8 items-center justify-center border-b border-[#292929]/80 bg-[#090909] px-10 text-[11px] tracking-[0.18em] text-[#F3F0E9]/85 uppercase">
            <span className="truncate">
              Complimentary express courier on orders over $450
            </span>
            <button
              type="button"
              onClick={dismissAnnouncement}
              aria-label="Dismiss announcement"
              className="absolute right-3 flex h-7 w-7 items-center justify-center text-[#92908B] transition-colors hover:text-[#F3F0E9]"
            >
              <X className="h-3.5 w-3.5" strokeWidth={1.5} />
            </button>
          </div>
        )}

        {/* Strict 3-zone Top Navigation Bar */}
        <header
          className={cn(
            'transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]',
            scrolled || !isHome
              ? 'border-b border-[#292929] bg-[#090909]/92 backdrop-blur-md'
              : 'border-b border-transparent bg-gradient-to-b from-[#090909]/70 to-transparent'
          )}
        >
          <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-8 px-6 md:h-[72px] md:px-10 lg:px-14">
            {/* Zone 1: Single-line Brand Wordmark */}
            <div className="flex items-center gap-4 shrink-0">
              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                aria-label="Open navigation menu"
                className="flex h-10 w-10 -ml-2 items-center justify-center text-[#F3F0E9] transition-colors hover:text-[#B99B72] md:hidden"
              >
                <Menu className="h-5 w-5" strokeWidth={1.5} />
              </button>
              <Link
                to="/demo/aurel"
                className="aurel-serif text-[22px] font-normal tracking-[0.28em] text-[#F3F0E9] whitespace-nowrap shrink-0 transition-colors hover:text-[#B99B72] md:text-[24px]"
              >
                AUREL
              </Link>
            </div>

            {/* Zone 2: Concise single-line nav links */}
            <nav
              aria-label="Primary"
              className="hidden items-center gap-9 md:flex lg:gap-11"
            >
              {NAV_LINKS.map((item) => {
                const active =
                  pathname === item.to || pathname.startsWith(`${item.to}/`);
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    className={cn(
                      'aurel-link-underline text-[12px] tracking-[0.2em] uppercase whitespace-nowrap shrink-0 transition-colors',
                      active
                        ? 'text-[#B99B72]'
                        : 'text-[#F3F0E9]/85 hover:text-[#F3F0E9]'
                    )}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            {/* Zone 3: Functional commerce actions */}
            <div className="flex items-center gap-1 shrink-0 md:gap-2">
              <button
                type="button"
                onClick={openSearch}
                aria-label="Search catalog"
                className="flex h-10 w-10 items-center justify-center text-[#F3F0E9]/85 transition-colors hover:text-[#B99B72]"
              >
                <Search className="h-[18px] w-[18px]" strokeWidth={1.4} />
              </button>
              <Link
                to="/demo/aurel/wishlist"
                aria-label={`Wishlist (${wishlist.length} saved)`}
                className="relative hidden h-10 w-10 items-center justify-center text-[#F3F0E9]/85 transition-colors hover:text-[#B99B72] sm:flex"
              >
                <Heart className="h-[18px] w-[18px]" strokeWidth={1.4} />
                {wishlist.length > 0 && (
                  <span className="aurel-tabular absolute top-1.5 right-1 text-[10px] font-medium text-[#B99B72]">
                    {wishlist.length}
                  </span>
                )}
              </Link>
              <button
                type="button"
                onClick={openCart}
                aria-label={`Shopping bag (${cartCount} items)`}
                className="flex h-10 items-center gap-2 pl-2 pr-1 text-[12px] tracking-[0.16em] text-[#F3F0E9] uppercase transition-colors hover:text-[#B99B72] whitespace-nowrap shrink-0"
              >
                <ShoppingBag className="h-[18px] w-[18px]" strokeWidth={1.4} />
                <span className="aurel-tabular hidden sm:inline">
                  Bag ({cartCount})
                </span>
                <span className="aurel-tabular sm:hidden">{cartCount}</span>
              </button>
            </div>
          </div>
        </header>
      </div>

      {/* Mobile full-height navigation drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 md:hidden"
          >
            <div
              className="absolute inset-0 bg-[#090909]/80 backdrop-blur-sm"
              onClick={() => setMobileOpen(false)}
              aria-hidden="true"
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="relative flex h-full w-full max-w-sm flex-col justify-between border-r border-[#292929] bg-[#090909] p-8"
              aria-label="Mobile navigation"
            >
              <div>
                <div className="flex items-center justify-between border-b border-[#292929] pb-6">
                  <Link
                    to="/demo/aurel"
                    className="aurel-serif text-[22px] tracking-[0.28em] text-[#F3F0E9]"
                  >
                    AUREL
                  </Link>
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    aria-label="Close navigation menu"
                    className="flex h-11 w-11 items-center justify-center text-[#F3F0E9]"
                  >
                    <X className="h-5 w-5" strokeWidth={1.5} />
                  </button>
                </div>

                <nav className="mt-10 flex flex-col gap-6">
                  {[
                    { label: 'Home', to: '/demo/aurel' },
                    ...NAV_LINKS,
                    { label: `Wishlist (${wishlist.length})`, to: '/demo/aurel/wishlist' },
                  ].map((item) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      className="aurel-serif text-3xl font-light tracking-[0.04em] text-[#F3F0E9] transition-colors hover:text-[#B99B72]"
                    >
                      {item.label}
                    </Link>
                  ))}
                </nav>
              </div>

              <div className="space-y-4 border-t border-[#292929] pt-6">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    openSearch();
                  }}
                  className="flex w-full items-center gap-3 py-2 text-xs tracking-[0.2em] text-[#92908B] uppercase hover:text-[#F3F0E9]"
                >
                  <Search className="h-4 w-4" strokeWidth={1.5} />
                  Search Objects
                </button>
                <p className="text-[11px] tracking-[0.14em] text-[#92908B] uppercase">
                  Geneva · Milan · Paris · Tokyo
                </p>
                <Link
                  to="/"
                  className="block pt-1 text-[11px] tracking-[0.16em] text-[#B99B72] uppercase"
                >
                  Return to Agency Portfolio
                </Link>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
