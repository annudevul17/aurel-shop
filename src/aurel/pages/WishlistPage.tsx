import React from 'react';
import { Heart, Plus } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { Link, usePageMeta } from '../router';
import { useAurelStore } from '../store/useAurelStore';
import { ProductCard } from '../components/ProductCard';
import { Reveal } from '../components/Reveal';

export const WishlistPage: React.FC = () => {
  usePageMeta('Wishlist — AUREL', 'Your saved objects from the Aurel collection.');
  const { wishlist, addToCart, showToast } = useAurelStore();

  const savedProducts = PRODUCTS.filter((p) => wishlist.includes(p.id));

  const moveAllToBag = () => {
    savedProducts.forEach((p, idx) =>
      addToCart(p, { openDrawer: idx === savedProducts.length - 1 })
    );
    showToast('Saved objects added to your bag.');
  };

  return (
    <div className="min-h-screen bg-[#090909] pt-28 pb-24 text-[#F3F0E9] md:pt-36">
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
        <Reveal className="flex flex-col justify-between gap-6 border-b border-[#292929] pb-12 md:flex-row md:items-end">
          <div>
            <p className="text-[11px] tracking-[0.24em] text-[#B99B72] uppercase">
              Personal Selection
            </p>
            <h1 className="aurel-serif mt-4 text-[clamp(2.5rem,5vw,4.25rem)] font-light leading-[1.02]">
              Wishlist
            </h1>
          </div>
          {savedProducts.length > 0 && (
            <button
              type="button"
              onClick={moveAllToBag}
              className="inline-flex items-center gap-2 border border-[#F3F0E9] px-7 py-3.5 text-[11px] tracking-[0.2em] text-[#F3F0E9] uppercase transition-colors hover:bg-[#F3F0E9] hover:text-[#090909]"
            >
              <Plus className="h-3.5 w-3.5" strokeWidth={1.5} />
              Add All to Bag ({savedProducts.length})
            </button>
          )}
        </Reveal>

        {savedProducts.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-28 text-center">
            <Heart className="h-8 w-8 text-[#292929]" strokeWidth={1.2} />
            <h2 className="aurel-serif mt-6 text-3xl font-light text-[#F3F0E9]">
              Your wishlist is empty.
            </h2>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-[#92908B]">
              Select the heart icon on any timepiece, leather bag, fragrance, or accessory to curate your personal archive.
            </p>
            <Link
              to="/demo/aurel/shop"
              className="mt-8 border border-[#F3F0E9] px-8 py-3.5 text-[11px] tracking-[0.2em] text-[#F3F0E9] uppercase transition-colors hover:bg-[#F3F0E9] hover:text-[#090909]"
            >
              Explore the Catalog
            </Link>
          </div>
        ) : (
          <div className="mt-14 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 xl:gap-x-8">
            {savedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
