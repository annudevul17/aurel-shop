import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Heart, X } from 'lucide-react';
import { Link } from '../router';
import { useAurelStore } from '../store/useAurelStore';
import { cn, formatPrice } from '../utils';
import { EditorialImage } from './EditorialImage';

export const QuickViewModal: React.FC = () => {
  const {
    quickViewProduct: product,
    closeQuickView,
    addToCart,
    toggleWishlist,
    isWishlisted,
  } = useAurelStore();

  const [selectedVariantIdx, setSelectedVariantIdx] = useState(0);
  const [selectedSize, setSelectedSize] = useState<string | undefined>(undefined);

  useEffect(() => {
    if (product) {
      setSelectedVariantIdx(0);
      setSelectedSize(product.sizes?.[0]);
    }
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeQuickView();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [product, closeQuickView]);

  return (
    <AnimatePresence>
      {product && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={`Quick view ${product.name}`}
        >
          <div
            className="absolute inset-0 bg-[#090909]/82 backdrop-blur-sm"
            onClick={closeQuickView}
            aria-hidden="true"
          />

          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="relative grid w-full max-w-4xl grid-cols-1 overflow-hidden border border-[#292929] bg-[#111111] md:grid-cols-2"
          >
            <button
              type="button"
              onClick={closeQuickView}
              aria-label="Close quick view"
              className="absolute top-4 right-4 z-10 flex h-10 w-10 items-center justify-center bg-[#090909]/70 text-[#F3F0E9] transition-colors hover:text-[#B99B72]"
            >
              <X className="h-4 w-4" strokeWidth={1.5} />
            </button>

            <div className="aspect-[4/3] bg-[#181818] md:aspect-auto md:min-h-[480px]">
              <EditorialImage
                preset={product.gallery[0]}
                extraFilterClass={product.variants[selectedVariantIdx]?.filterClass}
                className="h-full w-full"
              />
            </div>

            <div className="flex flex-col justify-between p-7 md:p-10">
              <div>
                <p className="text-[11px] tracking-[0.2em] text-[#92908B] uppercase">
                  {product.category} · {product.origin}
                </p>
                <h2 className="aurel-serif mt-2 text-3xl font-light text-[#F3F0E9]">
                  {product.name}
                </h2>
                <div className="aurel-tabular mt-3 flex items-baseline gap-3 text-lg">
                  <span className="text-[#F3F0E9]">{formatPrice(product.price)}</span>
                  {product.originalPrice && (
                    <span className="text-sm text-[#92908B] line-through">
                      {formatPrice(product.originalPrice)}
                    </span>
                  )}
                </div>
                <p className="mt-5 text-sm leading-relaxed text-[#92908B]">
                  {product.shortDescription}
                </p>

                {/* Variant swatches */}
                <div className="mt-6">
                  <p className="text-[11px] tracking-[0.18em] text-[#92908B] uppercase">
                    Finish —{' '}
                    <span className="text-[#F3F0E9]">
                      {product.variants[selectedVariantIdx]?.label}
                    </span>
                  </p>
                  <div className="mt-3 flex items-center gap-3">
                    {product.variants.map((variant, idx) => (
                      <button
                        key={variant.id}
                        type="button"
                        onClick={() => setSelectedVariantIdx(idx)}
                        aria-label={variant.label}
                        className={cn(
                          'flex h-8 w-8 items-center justify-center border transition-colors',
                          selectedVariantIdx === idx
                            ? 'border-[#B99B72]'
                            : 'border-[#292929] hover:border-[#92908B]'
                        )}
                      >
                        <span
                          className="h-5 w-5"
                          style={{ backgroundColor: variant.swatch }}
                        />
                      </button>
                    ))}
                  </div>
                </div>

                {/* Size selector */}
                {product.sizes && product.sizes.length > 0 && (
                  <div className="mt-6">
                    <p className="text-[11px] tracking-[0.18em] text-[#92908B] uppercase">
                      Size
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {product.sizes.map((size) => (
                        <button
                          key={size}
                          type="button"
                          onClick={() => setSelectedSize(size)}
                          className={cn(
                            'border px-3.5 py-2 text-xs tracking-[0.1em] transition-colors',
                            selectedSize === size
                              ? 'border-[#F3F0E9] bg-[#F3F0E9] text-[#090909]'
                              : 'border-[#292929] text-[#F3F0E9]/85 hover:border-[#92908B]'
                          )}
                        >
                          {size}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className="mt-8 space-y-3">
                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      addToCart(product, {
                        variant: product.variants[selectedVariantIdx],
                        size: selectedSize,
                      });
                      closeQuickView();
                    }}
                    className="flex-1 bg-[#F3F0E9] py-3.5 text-[11px] font-medium tracking-[0.22em] text-[#090909] uppercase transition-colors hover:bg-[#B99B72]"
                  >
                    Add to Bag
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleWishlist(product)}
                    aria-label="Toggle wishlist"
                    className="flex h-12 w-12 items-center justify-center border border-[#292929] text-[#F3F0E9] transition-colors hover:border-[#B99B72] hover:text-[#B99B72]"
                  >
                    <Heart
                      className={cn(
                        'h-4 w-4',
                        isWishlisted(product.id) && 'fill-[#B99B72] text-[#B99B72]'
                      )}
                      strokeWidth={1.5}
                    />
                  </button>
                </div>

                <Link
                  to={`/demo/aurel/product/${product.slug}`}
                  onClick={closeQuickView}
                  className="flex items-center justify-center gap-2 py-2 text-[11px] tracking-[0.2em] text-[#92908B] uppercase transition-colors hover:text-[#F3F0E9]"
                >
                  View Full Object Details
                  <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                </Link>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
