import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Search, X } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { COLLECTIONS } from '../data/collections';
import { Link, useRouter } from '../router';
import { useAurelStore } from '../store/useAurelStore';
import { formatPrice } from '../utils';
import { EditorialImage } from './EditorialImage';

export const SearchOverlay: React.FC = () => {
  const { isSearchOpen, closeSearch } = useAurelStore();
  const { navigate } = useRouter();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!isSearchOpen) {
      setQuery('');
      return;
    }
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const focusTimer = window.setTimeout(() => inputRef.current?.focus(), 60);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeSearch();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', onKey);
    };
  }, [isSearchOpen, closeSearch]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PRODUCTS.filter((p) => p.bestseller).slice(0, 4);
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q) ||
        p.origin.toLowerCase().includes(q)
    ).slice(0, 8);
  }, [query]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = query.trim();
    closeSearch();
    navigate(q ? `/demo/aurel/shop?q=${encodeURIComponent(q)}` : '/demo/aurel/shop');
  };

  return (
    <AnimatePresence>
      {isSearchOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50"
          role="dialog"
          aria-modal="true"
          aria-label="Search Aurel"
        >
          <div
            className="absolute inset-0 bg-[#090909]/85 backdrop-blur-md"
            onClick={closeSearch}
            aria-hidden="true"
          />

          <motion.div
            initial={{ y: -24, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -24, opacity: 0 }}
            transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
            className="relative max-h-[88vh] overflow-y-auto border-b border-[#292929] bg-[#0F0F0F]"
          >
            <div className="mx-auto max-w-[1440px] px-6 py-10 md:px-10 lg:px-14">
              <div className="flex items-center justify-between gap-4 border-b border-[#292929] pb-5">
                <form onSubmit={handleSubmit} className="flex flex-1 items-center gap-4">
                  <Search className="h-5 w-5 shrink-0 text-[#B99B72]" strokeWidth={1.4} />
                  <input
                    ref={inputRef}
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search timepieces, leather bags, extrait, footwear..."
                    className="aurel-serif w-full bg-transparent text-2xl font-light text-[#F3F0E9] placeholder-[#92908B]/60 focus:outline-none md:text-3xl"
                  />
                </form>
                <button
                  type="button"
                  onClick={closeSearch}
                  aria-label="Close search"
                  className="flex h-10 w-10 shrink-0 items-center justify-center text-[#92908B] transition-colors hover:text-[#F3F0E9]"
                >
                  <X className="h-5 w-5" strokeWidth={1.5} />
                </button>
              </div>

              <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12">
                <div className="lg:col-span-3">
                  <p className="text-[11px] tracking-[0.2em] text-[#92908B] uppercase">
                    Curated Editions
                  </p>
                  <ul className="mt-4 space-y-2.5 text-sm">
                    {COLLECTIONS.map((col) => (
                      <li key={col.slug}>
                        <Link
                          to={`/demo/aurel/collections/${col.slug}`}
                          onClick={closeSearch}
                          className="aurel-link-underline text-[#F3F0E9]/85 hover:text-[#B99B72]"
                        >
                          {col.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="lg:col-span-9">
                  <div className="flex items-center justify-between">
                    <p className="text-[11px] tracking-[0.2em] text-[#92908B] uppercase">
                      {query.trim()
                        ? `Results for "${query.trim()}" (${results.length})`
                        : 'Most Requested'}
                    </p>
                    <button
                      type="button"
                      onClick={handleSubmit}
                      className="flex items-center gap-1.5 text-[11px] tracking-[0.18em] text-[#B99B72] uppercase hover:text-[#F3F0E9]"
                    >
                      View all in catalog
                      <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                    </button>
                  </div>

                  {results.length === 0 ? (
                    <p className="py-12 text-sm text-[#92908B]">
                      No objects match your query. Try searching for watches, leather, extrait, or bronze.
                    </p>
                  ) : (
                    <div className="mt-5 grid grid-cols-2 gap-5 md:grid-cols-4">
                      {results.map((product) => (
                        <Link
                          key={product.id}
                          to={`/demo/aurel/product/${product.slug}`}
                          onClick={closeSearch}
                          className="group block"
                        >
                          <div className="aspect-[4/5] overflow-hidden bg-[#181818]">
                            <EditorialImage
                              preset={product.gallery[0]}
                              className="h-full w-full"
                              hoverZoom
                            />
                          </div>
                          <p className="mt-3 text-sm text-[#F3F0E9] transition-colors group-hover:text-[#B99B72]">
                            {product.name}
                          </p>
                          <p className="aurel-tabular mt-1 text-xs text-[#92908B]">
                            {formatPrice(product.price)}
                          </p>
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
