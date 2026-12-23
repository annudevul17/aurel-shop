import React, { useEffect, useMemo, useState } from 'react';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { PRODUCT_CATEGORIES, PRODUCTS } from '../data/products';
import { usePageMeta, useRouter } from '../router';
import { ProductCategory } from '../types';
import { cn } from '../utils';
import { ProductCard } from '../components/ProductCard';
import { Reveal } from '../components/Reveal';

type SortKey = 'featured' | 'popular' | 'newest' | 'price-asc' | 'price-desc';
type PriceBand = 'all' | 'under-500' | '500-1500' | 'over-1500';

const PRICE_BANDS: Array<{ id: PriceBand; label: string }> = [
  { id: 'all', label: 'All Prices' },
  { id: 'under-500', label: 'Under $500' },
  { id: '500-1500', label: '$500 – $1,500' },
  { id: 'over-1500', label: '$1,500+' },
];

export const ShopPage: React.FC = () => {
  usePageMeta(
    'Shop All Objects — AUREL',
    'Browse the complete Aurel catalog across watches, architectural leather bags, handcrafted footwear, haute parfumerie, and sculptural accessories.'
  );

  const { search } = useRouter();
  const params = useMemo(() => new URLSearchParams(search), [search]);

  const [category, setCategory] = useState<'All' | ProductCategory>('All');
  const [priceBand, setPriceBand] = useState<PriceBand>('all');
  const [sortBy, setSortBy] = useState<SortKey>('featured');
  const [query, setQuery] = useState('');
  const [onlyNew, setOnlyNew] = useState(false);
  const [onlySale, setOnlySale] = useState(false);
  const [showFilters, setShowFilters] = useState(false);

  // Sync URL query params into initial state
  useEffect(() => {
    const urlCat = params.get('category');
    if (urlCat && PRODUCT_CATEGORIES.includes(urlCat as ProductCategory)) {
      setCategory(urlCat as ProductCategory);
    } else if (!urlCat) {
      setCategory('All');
    }
    const urlSort = params.get('sort') as SortKey | null;
    if (urlSort && ['featured', 'popular', 'newest', 'price-asc', 'price-desc'].includes(urlSort)) {
      setSortBy(urlSort);
    }
    const urlQ = params.get('q');
    if (urlQ !== null) setQuery(urlQ);
    const urlFilter = params.get('filter');
    setOnlyNew(urlFilter === 'new');
    setOnlySale(urlFilter === 'sale');
  }, [params]);

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = [...PRODUCTS];

    if (category !== 'All') {
      list = list.filter((p) => p.category === category);
    }
    if (onlyNew) {
      list = list.filter((p) => p.newArrival);
    }
    if (onlySale) {
      list = list.filter((p) => Boolean(p.originalPrice && p.originalPrice > p.price));
    }
    if (priceBand === 'under-500') {
      list = list.filter((p) => p.price < 500);
    } else if (priceBand === '500-1500') {
      list = list.filter((p) => p.price >= 500 && p.price <= 1500);
    } else if (priceBand === 'over-1500') {
      list = list.filter((p) => p.price > 1500);
    }
    if (q) {
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.shortDescription.toLowerCase().includes(q) ||
          p.origin.toLowerCase().includes(q)
      );
    }

    switch (sortBy) {
      case 'popular':
        list.sort((a, b) => b.reviewCount - a.reviewCount);
        break;
      case 'newest':
        list.sort((a, b) => Number(b.newArrival) - Number(a.newArrival) || b.rating - a.rating);
        break;
      case 'price-asc':
        list.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        list.sort((a, b) => b.price - a.price);
        break;
      default:
        list.sort((a, b) => Number(b.featured) - Number(a.featured) || Number(b.bestseller) - Number(a.bestseller));
    }

    return list;
  }, [category, priceBand, sortBy, query, onlyNew, onlySale]);

  const activeFilterCount =
    (category !== 'All' ? 1 : 0) +
    (priceBand !== 'all' ? 1 : 0) +
    (onlyNew ? 1 : 0) +
    (onlySale ? 1 : 0) +
    (query.trim() ? 1 : 0);

  const resetFilters = () => {
    setCategory('All');
    setPriceBand('all');
    setSortBy('featured');
    setQuery('');
    setOnlyNew(false);
    setOnlySale(false);
  };

  return (
    <div className="min-h-screen bg-[#090909] pt-28 pb-24 text-[#F3F0E9] md:pt-36">
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
        {/* Header */}
        <Reveal className="border-b border-[#292929] pb-12">
          <p className="text-[11px] tracking-[0.24em] text-[#B99B72] uppercase">
            Complete Archive
          </p>
          <div className="mt-4 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <h1 className="aurel-serif text-[clamp(2.5rem,5vw,4.25rem)] font-light leading-[1.02]">
              {category === 'All' ? 'All Objects' : category}
            </h1>
            <p className="aurel-tabular text-xs tracking-[0.18em] text-[#92908B] uppercase">
              Showing {filteredProducts.length} of {PRODUCTS.length} Editions
            </p>
          </div>
        </Reveal>

        {/* Category Tabs & Search Toolbar */}
        <div className="border-b border-[#292929] py-6">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-center gap-6 overflow-x-auto pb-1 lg:pb-0">
              {(['All', ...PRODUCT_CATEGORIES] as const).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={cn(
                    'border-b pb-1.5 text-[12px] tracking-[0.2em] uppercase transition-colors whitespace-nowrap shrink-0',
                    category === cat
                      ? 'border-[#B99B72] text-[#F3F0E9]'
                      : 'border-transparent text-[#92908B] hover:text-[#F3F0E9]'
                  )}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-4">
              {/* Search input */}
              <div className="relative flex items-center border-b border-[#292929] pb-1.5 focus-within:border-[#B99B72]">
                <Search className="mr-2.5 h-3.5 w-3.5 text-[#92908B]" strokeWidth={1.5} />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search objects..."
                  aria-label="Search catalog"
                  className="w-44 bg-transparent text-xs tracking-[0.06em] text-[#F3F0E9] placeholder-[#92908B]/70 focus:outline-none sm:w-52"
                />
              </div>

              {/* Filter toggle */}
              <button
                type="button"
                onClick={() => setShowFilters((v) => !v)}
                className="flex items-center gap-2 border border-[#292929] px-4 py-2 text-[11px] tracking-[0.18em] text-[#F3F0E9] uppercase transition-colors hover:border-[#B99B72]"
              >
                <SlidersHorizontal className="h-3.5 w-3.5" strokeWidth={1.5} />
                Filters
                {activeFilterCount > 0 && (
                  <span className="aurel-tabular text-[#B99B72]">({activeFilterCount})</span>
                )}
              </button>

              {/* Sort dropdown */}
              <label className="sr-only" htmlFor="shop-sort">
                Sort products
              </label>
              <select
                id="shop-sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortKey)}
                className="border border-[#292929] bg-[#111111] px-4 py-2 text-[11px] tracking-[0.16em] text-[#F3F0E9] uppercase focus:border-[#B99B72] focus:outline-none"
              >
                <option value="featured">Sort: Featured</option>
                <option value="popular">Sort: Popularity</option>
                <option value="newest">Sort: New Arrivals</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>

          {/* Expandable filter panel */}
          {showFilters && (
            <div className="mt-6 grid grid-cols-1 gap-8 border-t border-[#292929] pt-6 md:grid-cols-3">
              <div>
                <p className="text-[11px] tracking-[0.2em] text-[#92908B] uppercase">
                  Price Range
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {PRICE_BANDS.map((band) => (
                    <button
                      key={band.id}
                      type="button"
                      onClick={() => setPriceBand(band.id)}
                      className={cn(
                        'border px-3.5 py-2 text-[11px] tracking-[0.12em] uppercase transition-colors',
                        priceBand === band.id
                          ? 'border-[#F3F0E9] bg-[#F3F0E9] text-[#090909]'
                          : 'border-[#292929] text-[#92908B] hover:border-[#92908B] hover:text-[#F3F0E9]'
                      )}
                    >
                      {band.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-[11px] tracking-[0.2em] text-[#92908B] uppercase">
                  Edition Flags
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setOnlyNew((v) => !v)}
                    className={cn(
                      'border px-3.5 py-2 text-[11px] tracking-[0.12em] uppercase transition-colors',
                      onlyNew
                        ? 'border-[#F3F0E9] bg-[#F3F0E9] text-[#090909]'
                        : 'border-[#292929] text-[#92908B] hover:border-[#92908B] hover:text-[#F3F0E9]'
                    )}
                  >
                    New Arrivals
                  </button>
                  <button
                    type="button"
                    onClick={() => setOnlySale((v) => !v)}
                    className={cn(
                      'border px-3.5 py-2 text-[11px] tracking-[0.12em] uppercase transition-colors',
                      onlySale
                        ? 'border-[#B99B72] bg-[#B99B72] text-[#090909]'
                        : 'border-[#292929] text-[#92908B] hover:border-[#B99B72] hover:text-[#F3F0E9]'
                    )}
                  >
                    Archive Sale
                  </button>
                </div>
              </div>

              <div className="flex items-end md:justify-end">
                {activeFilterCount > 0 && (
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="inline-flex items-center gap-2 text-[11px] tracking-[0.18em] text-[#B99B72] uppercase hover:text-[#F3F0E9]"
                  >
                    <X className="h-3.5 w-3.5" strokeWidth={1.5} />
                    Reset All Filters
                  </button>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Grid */}
        {filteredProducts.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-28 text-center">
            <h2 className="aurel-serif text-3xl font-light text-[#F3F0E9]">
              No matching objects found.
            </h2>
            <p className="mt-3 max-w-md text-sm text-[#92908B]">
              Adjust your category, price range, or search keyword to explore the complete Aurel archive.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-8 border border-[#F3F0E9] px-8 py-3.5 text-[11px] tracking-[0.2em] text-[#F3F0E9] uppercase transition-colors hover:bg-[#F3F0E9] hover:text-[#090909]"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="mt-14 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 xl:gap-x-8">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
