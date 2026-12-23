import React from 'react';
import { Eye, Heart, Plus } from 'lucide-react';
import { Product } from '../types';
import { Link } from '../router';
import { useAurelStore } from '../store/useAurelStore';
import { cn, formatPrice } from '../utils';
import { EditorialImage } from './EditorialImage';

interface ProductCardProps {
  product: Product;
  aspectClass?: string;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  aspectClass = 'aspect-[4/5]',
}) => {
  const { addToCart, toggleWishlist, isWishlisted, openQuickView } = useAurelStore();
  const saved = isWishlisted(product.id);
  const isSale = Boolean(product.originalPrice && product.originalPrice > product.price);
  const secondaryImage = product.gallery[1];

  return (
    <article className="group flex flex-col">
      <div className={cn('relative overflow-hidden bg-[#141414]', aspectClass)}>
        <Link
          to={`/demo/aurel/product/${product.slug}`}
          className="block h-full w-full"
          aria-label={`View ${product.name}`}
        >
          <EditorialImage
            preset={product.gallery[0]}
            className="h-full w-full"
            hoverZoom={!secondaryImage}
          />
          {secondaryImage && (
            <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:opacity-100">
              <EditorialImage preset={secondaryImage} className="h-full w-full" />
            </div>
          )}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090909]/45 via-transparent to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-80" />
        </Link>

        {/* Quiet single-label text tag (zero pill spam) */}
        {(isSale || product.newArrival) && (
          <span
            className={cn(
              'pointer-events-none absolute top-4 left-4 text-[11px] tracking-[0.2em] uppercase',
              isSale ? 'text-[#B99B72]' : 'text-[#F3F0E9]/85'
            )}
          >
            {isSale ? 'Archive Sale' : 'New'}
          </span>
        )}

        {/* Wishlist toggle */}
        <button
          type="button"
          onClick={() => toggleWishlist(product)}
          aria-label={saved ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
          className="absolute top-3 right-3 flex h-10 w-10 items-center justify-center text-[#F3F0E9]/80 transition-colors duration-200 hover:text-[#B99B72]"
        >
          <Heart
            className={cn('h-4 w-4 transition-all', saved && 'fill-[#B99B72] text-[#B99B72]')}
            strokeWidth={1.5}
          />
        </button>

        {/* Hover / touch quick action bar */}
        <div className="absolute inset-x-0 bottom-0 flex translate-y-2 items-center border-t border-[#F3F0E9]/15 bg-[#090909]/85 opacity-0 backdrop-blur-sm transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100">
          <button
            type="button"
            onClick={() => addToCart(product)}
            className="flex flex-1 items-center justify-center gap-2 py-3 text-[11px] font-medium tracking-[0.18em] text-[#F3F0E9] uppercase transition-colors hover:bg-[#F3F0E9] hover:text-[#090909] whitespace-nowrap"
          >
            <Plus className="h-3.5 w-3.5" strokeWidth={1.5} />
            Add to Bag
          </button>
          <span className="h-5 w-px bg-[#292929]" aria-hidden="true" />
          <button
            type="button"
            onClick={() => openQuickView(product)}
            aria-label={`Quick view ${product.name}`}
            className="flex items-center justify-center px-4 py-3 text-[#F3F0E9]/85 transition-colors hover:text-[#B99B72]"
          >
            <Eye className="h-4 w-4" strokeWidth={1.5} />
          </button>
        </div>
      </div>

      {/* Clean aligned editorial metadata */}
      <div className="flex flex-1 flex-col pt-4">
        <div className="flex items-center justify-between gap-2 text-[11px] tracking-[0.16em] text-[#92908B] uppercase">
          <span className="truncate">{product.category}</span>
          <span className="shrink-0 truncate">{product.origin.split(',')[0]}</span>
        </div>

        <Link
          to={`/demo/aurel/product/${product.slug}`}
          className="mt-1.5 text-[15px] font-medium tracking-[0.02em] text-[#F3F0E9] transition-colors hover:text-[#B99B72]"
        >
          {product.name}
        </Link>

        <div className="mt-auto flex items-baseline gap-2.5 pt-2 aurel-tabular text-sm">
          <span className="text-[#F3F0E9]">{formatPrice(product.price)}</span>
          {isSale && product.originalPrice && (
            <span className="text-[#92908B] line-through">
              {formatPrice(product.originalPrice)}
            </span>
          )}
        </div>
      </div>
    </article>
  );
};
