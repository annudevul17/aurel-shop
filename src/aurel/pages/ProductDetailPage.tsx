import React, { useEffect, useState } from 'react';
import { ArrowLeft, ChevronDown, Heart, Minus, Plus, Star } from 'lucide-react';
import { getProductBySlug, getRelatedProducts } from '../data/products';
import { Link, usePageMeta } from '../router';
import { useAurelStore } from '../store/useAurelStore';
import { cn, formatPrice } from '../utils';
import { EditorialImage } from '../components/EditorialImage';
import { ProductCard } from '../components/ProductCard';

interface ProductDetailPageProps {
  slug: string;
}

export const ProductDetailPage: React.FC<ProductDetailPageProps> = ({ slug }) => {
  const product = getProductBySlug(slug);
  const { addToCart, toggleWishlist, isWishlisted } = useAurelStore();

  const [activeImage, setActiveImage] = useState(0);
  const [selectedVariantIdx, setSelectedVariantIdx] = useState(0);
  const [selectedSize, setSelectedSize] = useState<string | undefined>(undefined);
  const [quantity, setQuantity] = useState(1);
  const [openAccordion, setOpenAccordion] = useState<'specs' | 'shipping' | 'care' | null>('specs');

  usePageMeta(
    product ? `${product.name} — AUREL` : 'Object Not Found — AUREL',
    product?.shortDescription ?? 'Explore the Aurel luxury archive.'
  );

  useEffect(() => {
    if (product) {
      setActiveImage(0);
      setSelectedVariantIdx(0);
      setSelectedSize(product.sizes?.[0]);
      setQuantity(1);
      setOpenAccordion('specs');
    }
  }, [slug, product]);

  if (!product) {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center bg-[#090909] px-6 pt-32 text-center">
        <h1 className="aurel-serif text-4xl font-light text-[#F3F0E9]">
          Object not found.
        </h1>
        <p className="mt-3 text-sm text-[#92908B]">
          This reference may have moved or exited our current archive.
        </p>
        <Link
          to="/demo/aurel/shop"
          className="mt-8 border border-[#F3F0E9] px-8 py-3.5 text-[11px] tracking-[0.2em] text-[#F3F0E9] uppercase hover:bg-[#F3F0E9] hover:text-[#090909]"
        >
          Return to Catalog
        </Link>
      </div>
    );
  }

  const saved = isWishlisted(product.id);
  const related = getRelatedProducts(product, 4);
  const currentVariant = product.variants[selectedVariantIdx] ?? product.variants[0];
  const isSale = Boolean(product.originalPrice && product.originalPrice > product.price);

  return (
    <div className="min-h-screen bg-[#090909] pt-28 pb-24 text-[#F3F0E9] md:pt-36">
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
        {/* Breadcrumb */}
        <div className="mb-10 flex items-center gap-3 text-[11px] tracking-[0.18em] text-[#92908B] uppercase">
          <Link
            to="/demo/aurel/shop"
            className="inline-flex items-center gap-2 transition-colors hover:text-[#F3F0E9]"
          >
            <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.5} />
            Shop
          </Link>
          <span aria-hidden="true">/</span>
          <Link
            to={`/demo/aurel/shop?category=${encodeURIComponent(product.category)}`}
            className="transition-colors hover:text-[#F3F0E9]"
          >
            {product.category}
          </Link>
          <span aria-hidden="true">/</span>
          <span className="truncate text-[#F3F0E9]">{product.name}</span>
        </div>

        {/* Contiguous Gallery + Purchase Module */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: Gallery */}
          <div className="space-y-4 lg:col-span-7">
            <div className="aspect-[4/3] overflow-hidden bg-[#141414] md:aspect-[4/3.6]">
              <EditorialImage
                preset={product.gallery[activeImage] ?? product.gallery[0]}
                extraFilterClass={currentVariant.filterClass}
                className="h-full w-full"
                priority
              />
            </div>

            {product.gallery.length > 1 && (
              <div className="grid grid-cols-4 gap-3 md:gap-4">
                {product.gallery.map((img, idx) => (
                  <button
                    key={`${img.label ?? idx}`}
                    type="button"
                    onClick={() => setActiveImage(idx)}
                    aria-label={img.label ?? `View image ${idx + 1}`}
                    className={cn(
                      'relative aspect-[4/3] overflow-hidden border bg-[#141414] transition-colors',
                      activeImage === idx
                        ? 'border-[#B99B72]'
                        : 'border-[#292929] opacity-65 hover:opacity-100'
                    )}
                  >
                    <EditorialImage
                      preset={img}
                      extraFilterClass={currentVariant.filterClass}
                      className="h-full w-full"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right: Sticky Purchase Module */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <div className="flex items-center justify-between gap-4 text-[11px] tracking-[0.2em] text-[#92908B] uppercase">
                <span>
                  {product.category} · {product.origin}
                </span>
                <span className="aurel-tabular">{product.sku}</span>
              </div>

              <h1 className="aurel-serif mt-3 text-[clamp(2.25rem,3.6vw,3.25rem)] font-light leading-[1.06] text-[#F3F0E9]">
                {product.name}
              </h1>

              {/* Price & Rating */}
              <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-b border-[#292929] pb-6">
                <div className="aurel-tabular flex items-baseline gap-3 text-xl">
                  <span className="text-[#F3F0E9]">{formatPrice(product.price)}</span>
                  {isSale && product.originalPrice && (
                    <span className="text-sm text-[#92908B] line-through">
                      {formatPrice(product.originalPrice)}
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-2 text-xs text-[#92908B]">
                  <Star className="h-3.5 w-3.5 fill-[#B99B72] text-[#B99B72]" strokeWidth={1.2} />
                  <span className="aurel-tabular text-[#F3F0E9]">{product.rating.toFixed(1)}</span>
                  <span>({product.reviewCount} reviews)</span>
                </div>
              </div>

              <p className="mt-6 text-[15px] leading-[1.75] text-[#F3F0E9]/82">
                {product.description}
              </p>

              {/* Variants */}
              <div className="mt-8">
                <p className="text-[11px] tracking-[0.2em] text-[#92908B] uppercase">
                  Finish — <span className="text-[#F3F0E9]">{currentVariant.label}</span>
                </p>
                <div className="mt-3 flex items-center gap-3">
                  {product.variants.map((variant, idx) => (
                    <button
                      key={variant.id}
                      type="button"
                      onClick={() => setSelectedVariantIdx(idx)}
                      aria-label={variant.label}
                      className={cn(
                        'flex h-9 w-9 items-center justify-center border transition-colors',
                        selectedVariantIdx === idx
                          ? 'border-[#B99B72]'
                          : 'border-[#292929] hover:border-[#92908B]'
                      )}
                    >
                      <span
                        className="h-6 w-6"
                        style={{ backgroundColor: variant.swatch }}
                      />
                    </button>
                  ))}
                </div>
              </div>

              {/* Sizes */}
              {product.sizes && product.sizes.length > 0 && (
                <div className="mt-7">
                  <p className="text-[11px] tracking-[0.2em] text-[#92908B] uppercase">
                    Size / Format
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {product.sizes.map((size) => (
                      <button
                        key={size}
                        type="button"
                        onClick={() => setSelectedSize(size)}
                        className={cn(
                          'min-w-[64px] border px-4 py-2.5 text-xs tracking-[0.12em] transition-colors',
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

              {/* Quantity & Actions */}
              <div className="mt-9 space-y-3">
                <div className="flex gap-3">
                  <div className="flex items-center border border-[#292929]">
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      aria-label="Decrease quantity"
                      className="flex h-12 w-11 items-center justify-center text-[#92908B] hover:text-[#F3F0E9]"
                    >
                      <Minus className="h-3.5 w-3.5" strokeWidth={1.5} />
                    </button>
                    <span className="aurel-tabular w-10 text-center text-sm text-[#F3F0E9]">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                      aria-label="Increase quantity"
                      className="flex h-12 w-11 items-center justify-center text-[#92908B] hover:text-[#F3F0E9]"
                    >
                      <Plus className="h-3.5 w-3.5" strokeWidth={1.5} />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      addToCart(product, {
                        variant: currentVariant,
                        size: selectedSize,
                        quantity,
                      })
                    }
                    className="flex-1 bg-[#F3F0E9] py-3.5 text-[11px] font-medium tracking-[0.22em] text-[#090909] uppercase transition-colors hover:bg-[#B99B72]"
                  >
                    Add to Bag — {formatPrice(product.price * quantity)}
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => toggleWishlist(product)}
                  className="flex w-full items-center justify-center gap-2 border border-[#292929] py-3.5 text-[11px] tracking-[0.2em] text-[#F3F0E9] uppercase transition-colors hover:border-[#B99B72] hover:text-[#B99B72]"
                >
                  <Heart
                    className={cn(
                      'h-4 w-4',
                      saved && 'fill-[#B99B72] text-[#B99B72]'
                    )}
                    strokeWidth={1.5}
                  />
                  {saved ? 'Saved in Wishlist' : 'Save to Wishlist'}
                </button>

                <p className="pt-1 text-xs text-[#92908B]">
                  {product.stockCount <= 5
                    ? `Limited atelier availability — ${product.stockCount} pieces remaining.`
                    : 'In stock — dispatches within 24–48 business hours in archival packaging.'}
                </p>
              </div>

              {/* Accordions */}
              <div className="mt-10 divide-y divide-[#292929] border-y border-[#292929]">
                {[
                  {
                    id: 'specs' as const,
                    title: 'Specifications & Materials',
                    content: (
                      <div className="space-y-5 pb-6 text-sm text-[#92908B]">
                        <ul className="space-y-1.5">
                          {product.materials.map((m) => (
                            <li key={m} className="text-[#F3F0E9]/80">
                              — {m}
                            </li>
                          ))}
                        </ul>
                        <dl className="grid grid-cols-2 gap-x-4 gap-y-3 border-t border-[#292929] pt-4 text-xs">
                          {product.details.map((d) => (
                            <div key={d.label}>
                              <dt className="tracking-[0.14em] text-[#92908B] uppercase">
                                {d.label}
                              </dt>
                              <dd className="mt-1 text-[#F3F0E9]">{d.value}</dd>
                            </div>
                          ))}
                        </dl>
                      </div>
                    ),
                  },
                  {
                    id: 'shipping' as const,
                    title: 'Shipping & Complimentary Returns',
                    content: (
                      <div className="space-y-3 pb-6 text-sm leading-relaxed text-[#92908B]">
                        <p>
                          Complimentary insured express courier on all orders exceeding $450. Dispatched worldwide in signature matte-obsidian archival presentation boxes.
                        </p>
                        <p>
                          Returns and exchanges are accepted within 30 days of delivery for unworn objects with original seals intact.
                        </p>
                      </div>
                    ),
                  },
                  {
                    id: 'care' as const,
                    title: 'Care & Atelier Service',
                    content: (
                      <p className="pb-6 text-sm leading-relaxed text-[#92908B]">
                        Every Aurel creation qualifies for lifetime atelier inspection, leather conditioning, watch calibration, and bronze repatination through our Geneva, Milan, and Paris salons.
                      </p>
                    ),
                  },
                ].map((section) => {
                  const open = openAccordion === section.id;
                  return (
                    <div key={section.id}>
                      <button
                        type="button"
                        onClick={() => setOpenAccordion(open ? null : section.id)}
                        className="flex w-full items-center justify-between py-5 text-left text-[11px] tracking-[0.2em] text-[#F3F0E9] uppercase transition-colors hover:text-[#B99B72]"
                        aria-expanded={open}
                      >
                        {section.title}
                        <ChevronDown
                          className={cn(
                            'h-4 w-4 text-[#92908B] transition-transform duration-300',
                            open && 'rotate-180 text-[#B99B72]'
                          )}
                          strokeWidth={1.5}
                        />
                      </button>
                      {open && section.content}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Related Objects */}
        {related.length > 0 && (
          <section className="mt-28 border-t border-[#292929] pt-20">
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="text-[11px] tracking-[0.24em] text-[#B99B72] uppercase">
                  Curated Pairing
                </p>
                <h2 className="aurel-serif mt-2 text-3xl font-light text-[#F3F0E9] md:text-4xl">
                  You May Also Consider
                </h2>
              </div>
              <Link
                to="/demo/aurel/shop"
                className="aurel-link-underline text-[11px] tracking-[0.2em] text-[#92908B] uppercase hover:text-[#F3F0E9]"
              >
                View All
              </Link>
            </div>
            <div className="mt-12 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-8">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};
