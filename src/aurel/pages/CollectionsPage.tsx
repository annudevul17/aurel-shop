import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { COLLECTIONS } from '../data/collections';
import { getProductsByCollection } from '../data/products';
import { Link, usePageMeta } from '../router';
import { EditorialImage } from '../components/EditorialImage';
import { Reveal } from '../components/Reveal';

export const CollectionsPage: React.FC = () => {
  usePageMeta(
    'Curated Collections — AUREL',
    'Explore Timeless Objects, Modern Essentials, The Signature Edit, and New Perspectives.'
  );

  return (
    <div className="min-h-screen bg-[#090909] pt-28 pb-24 text-[#F3F0E9] md:pt-36">
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
        <Reveal className="border-b border-[#292929] pb-14">
          <p className="text-[11px] tracking-[0.24em] text-[#B99B72] uppercase">
            Editorial Editions
          </p>
          <h1 className="aurel-serif mt-4 max-w-3xl text-[clamp(2.5rem,5vw,4.5rem)] font-light leading-[1.02]">
            Curated Collections
          </h1>
          <p className="mt-5 max-w-xl text-sm leading-relaxed text-[#92908B] md:text-base">
            Four thematic chapters guiding the Aurel universe—each assembled around a distinct discipline of form, texture, and longevity.
          </p>
        </Reveal>

        <div className="divide-y divide-[#292929]">
          {COLLECTIONS.map((col, idx) => {
            const count = getProductsByCollection(col.slug).length;
            const reversed = idx % 2 === 1;

            return (
              <Reveal key={col.slug} className="py-20 lg:py-24">
                <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
                  <div
                    className={`lg:col-span-7 ${reversed ? 'lg:order-2' : ''}`}
                  >
                    <Link
                      to={`/demo/aurel/collections/${col.slug}`}
                      className="group block overflow-hidden bg-[#141414]"
                    >
                      <div className="aspect-[16/10] overflow-hidden">
                        <EditorialImage
                          preset={col.heroImage}
                          className="h-full w-full"
                          hoverZoom
                        />
                      </div>
                    </Link>
                  </div>

                  <div
                    className={`flex flex-col lg:col-span-5 ${reversed ? 'lg:order-1' : ''}`}
                  >
                    <p className="text-[11px] tracking-[0.22em] text-[#B99B72] uppercase">
                      {col.eyebrow} · {col.editionLabel}
                    </p>
                    <h2 className="aurel-serif mt-3 text-[clamp(2rem,3.6vw,3.25rem)] font-light leading-[1.06] text-[#F3F0E9]">
                      {col.name}
                    </h2>
                    <p className="mt-4 text-base text-[#F3F0E9]/85">
                      {col.tagline}
                    </p>
                    <p className="mt-5 text-sm leading-[1.8] text-[#92908B]">
                      {col.narrative}
                    </p>
                    <div className="mt-8 flex items-center justify-between border-t border-[#292929] pt-6">
                      <span className="aurel-tabular text-xs tracking-[0.16em] text-[#92908B] uppercase">
                        {count} Curated Objects
                      </span>
                      <Link
                        to={`/demo/aurel/collections/${col.slug}`}
                        className="aurel-link-underline inline-flex items-center gap-2 text-[11px] tracking-[0.22em] text-[#F3F0E9] uppercase hover:text-[#B99B72]"
                      >
                        Explore Edition
                        <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                      </Link>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </div>
  );
};
