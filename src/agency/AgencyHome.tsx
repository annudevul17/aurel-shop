import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { AUREL_IMAGES, createPreset } from '../aurel/assets';
import { EditorialImage } from '../aurel/components/EditorialImage';
import { Link, usePageMeta } from '../aurel/router';

/**
 * Isolated Agency Host Route (`/`).
 * Demonstrates clean separation between the existing agency portfolio host
 * and the mounted `/demo/aurel` flagship ecommerce experience.
 */
export const AgencyHome: React.FC = () => {
  usePageMeta(
    'Agency Portfolio — Featured Case Study: AUREL',
    'Digital product showcase hosting the isolated AUREL luxury ecommerce demonstration at /demo/aurel.'
  );

  return (
    <div className="flex min-h-screen flex-col bg-[#090909] text-[#F3F0E9]">
      <header className="border-b border-[#292929]">
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-8 px-6 md:px-10 lg:px-14">
          <span className="text-xs font-medium tracking-[0.28em] text-[#F3F0E9] uppercase whitespace-nowrap shrink-0">
            Studio Archive
          </span>
          <nav className="hidden items-center gap-8 text-[12px] tracking-[0.18em] text-[#92908B] uppercase md:flex">
            <Link to="/demo/aurel" className="transition-colors hover:text-[#F3F0E9] whitespace-nowrap">
              Flagship
            </Link>
            <Link to="/demo/aurel/shop" className="transition-colors hover:text-[#F3F0E9] whitespace-nowrap">
              Catalog
            </Link>
            <Link to="/demo/aurel/collections" className="transition-colors hover:text-[#F3F0E9] whitespace-nowrap">
              Collections
            </Link>
            <Link to="/demo/aurel/about" className="transition-colors hover:text-[#F3F0E9] whitespace-nowrap">
              About
            </Link>
          </nav>
          <Link
            to="/demo/aurel"
            className="inline-flex items-center gap-2 border border-[#F3F0E9]/35 px-5 py-2 text-[11px] tracking-[0.2em] text-[#F3F0E9] uppercase transition-colors hover:border-[#B99B72] hover:text-[#B99B72] whitespace-nowrap shrink-0"
          >
            Open Demo
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
          </Link>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-[1440px] flex-1 items-center px-6 py-16 md:px-10 lg:px-14">
        <div className="grid w-full grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="text-[11px] tracking-[0.24em] text-[#B99B72] uppercase">
              Selected Case Study · /demo/aurel
            </p>
            <h1 className="aurel-serif mt-5 text-[clamp(3rem,6vw,5rem)] font-light leading-[0.96] text-[#F3F0E9]">
              AUREL
            </h1>
            <p className="mt-5 max-w-md text-sm leading-[1.8] text-[#92908B] md:text-[15px]">
              An editorial dark-luxury ecommerce flagship featuring 24 curated objects across five disciplines, GSAP scroll choreography, persistent cart &amp; wishlist state, and a simulated checkout flow—isolated cleanly on its own route.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                to="/demo/aurel"
                className="inline-flex items-center gap-3 bg-[#F3F0E9] px-8 py-4 text-[11px] font-medium tracking-[0.22em] text-[#090909] uppercase transition-colors hover:bg-[#B99B72]"
              >
                Launch AUREL Flagship
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.6} />
              </Link>
              <Link
                to="/demo/aurel/shop"
                className="inline-flex items-center border border-[#292929] px-8 py-4 text-[11px] tracking-[0.22em] text-[#F3F0E9] uppercase transition-colors hover:border-[#B99B72] hover:text-[#B99B72]"
              >
                Browse Catalog
              </Link>
            </div>

            <div className="mt-12 grid grid-cols-3 gap-6 border-t border-[#292929] pt-8 text-xs">
              <div>
                <p className="aurel-tabular text-lg text-[#F3F0E9]">24</p>
                <p className="mt-1 text-[#92908B]">Objects</p>
              </div>
              <div>
                <p className="aurel-tabular text-lg text-[#F3F0E9]">4</p>
                <p className="mt-1 text-[#92908B]">Collections</p>
              </div>
              <div>
                <p className="aurel-tabular text-lg text-[#F3F0E9]">9</p>
                <p className="mt-1 text-[#92908B]">Live Routes</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <Link
              to="/demo/aurel"
              className="group block overflow-hidden border border-[#292929] bg-[#141414]"
            >
              <div className="aspect-[16/10] overflow-hidden">
                <EditorialImage
                  preset={createPreset(
                    AUREL_IMAGES.hero,
                    'Preview of AUREL dark-luxury ecommerce flagship campaign'
                  )}
                  className="h-full w-full"
                  hoverZoom
                  priority
                />
              </div>
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
};
