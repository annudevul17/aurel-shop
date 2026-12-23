import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { COLLECTIONS, getCollectionBySlug } from '../data/collections';
import { getProductsByCollection } from '../data/products';
import { Link, usePageMeta } from '../router';
import { EditorialImage } from '../components/EditorialImage';
import { ProductCard } from '../components/ProductCard';
import { Reveal } from '../components/Reveal';

interface CollectionDetailPageProps {
  slug: string;
}

export const CollectionDetailPage: React.FC<CollectionDetailPageProps> = ({ slug }) => {
  const collection = getCollectionBySlug(slug);
  const products = collection ? getProductsByCollection(collection.slug) : [];

  usePageMeta(
    collection ? `${collection.name} — AUREL` : 'Collection Not Found — AUREL',
    collection?.tagline ?? 'Curated luxury collections by Aurel.'
  );

  if (!collection) {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center bg-[#090909] px-6 pt-32 text-center">
        <h1 className="aurel-serif text-4xl font-light text-[#F3F0E9]">
          Collection not found.
        </h1>
        <Link
          to="/demo/aurel/collections"
          className="mt-8 border border-[#F3F0E9] px-8 py-3.5 text-[11px] tracking-[0.2em] text-[#F3F0E9] uppercase hover:bg-[#F3F0E9] hover:text-[#090909]"
        >
          View All Collections
        </Link>
      </div>
    );
  }

  const others = COLLECTIONS.filter((c) => c.slug !== collection.slug);

  return (
    <div className="min-h-screen bg-[#090909] text-[#F3F0E9]">
      {/* Hero Banner */}
      <section className="relative flex min-h-[62vh] items-end overflow-hidden border-b border-[#292929] pt-28">
        <div className="absolute inset-0">
          <EditorialImage
            preset={collection.heroImage}
            className="h-full w-full"
            priority
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090909] via-[#090909]/60 to-[#090909]/35" />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 pb-16 md:px-10 lg:px-14">
          <Link
            to="/demo/aurel/collections"
            className="mb-8 inline-flex items-center gap-2 text-[11px] tracking-[0.2em] text-[#F3F0E9]/80 uppercase hover:text-[#B99B72]"
          >
            <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.5} />
            All Editions
          </Link>
          <p className="text-[11px] tracking-[0.24em] text-[#B99B72] uppercase">
            {collection.eyebrow} · {collection.accentNote}
          </p>
          <h1 className="aurel-serif mt-3 max-w-3xl text-[clamp(2.75rem,6vw,5rem)] font-light leading-[0.98]">
            {collection.name}
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#F3F0E9]/80">
            {collection.narrative}
          </p>
        </div>
      </section>

      {/* Product Selection */}
      <section className="mx-auto max-w-[1440px] px-6 py-20 md:px-10 lg:px-14 lg:py-24">
        <div className="flex items-center justify-between border-b border-[#292929] pb-6">
          <span className="text-[11px] tracking-[0.2em] text-[#92908B] uppercase">
            Curated Selection
          </span>
          <span className="aurel-tabular text-xs tracking-[0.16em] text-[#92908B] uppercase">
            {products.length} Objects
          </span>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 xl:gap-x-8">
          {products.map((p, i) => (
            <Reveal key={p.id} delay={i * 0.04}>
              <ProductCard product={p} />
            </Reveal>
          ))}
        </div>

        {/* Cross-navigation to other editions */}
        <div className="mt-28 border-t border-[#292929] pt-16">
          <p className="text-[11px] tracking-[0.24em] text-[#B99B72] uppercase">
            Continue Exploring
          </p>
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {others.map((other) => (
              <Link
                key={other.slug}
                to={`/demo/aurel/collections/${other.slug}`}
                className="group border border-[#292929] bg-[#111111] p-7 transition-colors hover:border-[#B99B72]/60"
              >
                <p className="text-[11px] tracking-[0.2em] text-[#92908B] uppercase">
                  {other.eyebrow}
                </p>
                <h3 className="aurel-serif mt-2 text-2xl font-light text-[#F3F0E9] transition-colors group-hover:text-[#B99B72]">
                  {other.name}
                </h3>
                <p className="mt-2 text-xs text-[#92908B]">{other.tagline}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
