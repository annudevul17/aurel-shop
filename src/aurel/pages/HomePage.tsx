import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { AUREL_IMAGES, createPreset } from '../assets';
import { COLLECTIONS } from '../data/collections';
import { PRODUCTS } from '../data/products';
import { Link, usePageMeta } from '../router';
import { useAurelStore } from '../store/useAurelStore';
import { EditorialImage } from '../components/EditorialImage';
import { ProductCard } from '../components/ProductCard';
import { Reveal } from '../components/Reveal';

gsap.registerPlugin(ScrollTrigger);

export const HomePage: React.FC = () => {
  usePageMeta(
    'AUREL — Beyond the Ordinary',
    'An expression of timeless design. Discover objects crafted for those who appreciate the extraordinary.'
  );

  const heroRef = useRef<HTMLDivElement | null>(null);
  const campaignImgRef = useRef<HTMLDivElement | null>(null);
  const { showToast } = useAurelStore();
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterDone, setNewsletterDone] = useState(false);
  const [newsletterError, setNewsletterError] = useState('');

  const bestsellers = PRODUCTS.filter((p) => p.bestseller).slice(0, 4);
  const newArrivals = PRODUCTS.filter((p) => p.newArrival).slice(0, 4);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.fromTo(
        '.aurel-hero-media',
        { scale: 1.09, opacity: 0.7 },
        { scale: 1, opacity: 1, duration: 1.4, ease: 'power2.out' }
      )
        .fromTo(
          '.aurel-hero-stagger',
          { y: 32, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.95, stagger: 0.12, clearProps: 'transform' },
          '-=0.95'
        );

      if (campaignImgRef.current) {
        gsap.fromTo(
          campaignImgRef.current,
          { yPercent: -6 },
          {
            yPercent: 6,
            ease: 'none',
            scrollTrigger: {
              trigger: campaignImgRef.current.parentElement,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      }
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(newsletterEmail.trim())) {
      setNewsletterError('Please provide a valid email address.');
      return;
    }
    setNewsletterError('');
    setNewsletterDone(true);
    setNewsletterEmail('');
    showToast('Subscribed to the Aurel Private Dispatch.');
  };

  return (
    <div ref={heroRef} className="bg-[#090909] text-[#F3F0E9]">
      {/* ─── 3. FULL-SCREEN CINEMATIC HERO ──────────────────────────────────── */}
      <section className="relative flex min-h-[92vh] w-full items-end overflow-hidden bg-[#090909] md:min-h-screen">
        <div className="aurel-hero-media absolute inset-0">
          <EditorialImage
            preset={createPreset(
              AUREL_IMAGES.hero,
              'Aurel obsidian mechanical chronograph beside smoked glass flacon and leather roll on basalt slab',
              { objectPosition: '68% 54%' }
            )}
            className="h-full w-full"
            priority
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#090909]/92 via-[#090909]/58 to-[#090909]/18" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090909] via-transparent to-[#090909]/40" />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 pb-20 pt-36 md:px-10 md:pb-24 lg:px-14 lg:pb-28">
          <p className="aurel-hero-stagger text-[11px] tracking-[0.26em] text-[#B99B72] uppercase">
            Maison Aurel · Autumn / Winter Collection
          </p>
          <h1
            className="aurel-hero-stagger aurel-serif mt-5 max-w-3xl text-[clamp(3rem,7.2vw,6.25rem)] font-light leading-[0.94] tracking-[0.01em] text-[#F3F0E9]"
            style={{ textWrap: 'balance' }}
          >
            Beyond the Ordinary.
          </h1>
          <p className="aurel-hero-stagger mt-7 max-w-lg text-[15px] leading-[1.7] text-[#F3F0E9]/80 md:text-base">
            An expression of timeless design. Discover objects crafted for those who appreciate the extraordinary.
          </p>

          <div className="aurel-hero-stagger mt-10 flex flex-wrap items-center gap-4 sm:gap-6">
            <Link
              to="/demo/aurel/shop"
              className="inline-flex items-center gap-3 bg-[#F3F0E9] px-8 py-4 text-[11px] font-medium tracking-[0.22em] text-[#090909] uppercase transition-colors duration-300 hover:bg-[#B99B72] whitespace-nowrap"
            >
              Discover Collection
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.6} />
            </Link>
            <Link
              to="/demo/aurel/about"
              className="inline-flex items-center gap-2 border border-[#F3F0E9]/35 px-8 py-4 text-[11px] font-medium tracking-[0.22em] text-[#F3F0E9] uppercase transition-colors duration-300 hover:border-[#B99B72] hover:text-[#B99B72] whitespace-nowrap"
            >
              Explore Aurel
            </Link>
          </div>
        </div>
      </section>

      {/* ─── 4. EDITORIAL BRAND INTRODUCTION ────────────────────────────────── */}
      <section className="border-t border-[#292929] bg-[#090909]">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-10 px-6 py-24 md:px-10 lg:grid-cols-12 lg:items-end lg:px-14 lg:py-32">
          <Reveal className="lg:col-span-3">
            <p className="text-[11px] tracking-[0.24em] text-[#B99B72] uppercase">
              01. The House
            </p>
            <p className="mt-3 text-xs tracking-[0.14em] text-[#92908B] uppercase">
              Geneva · Milan · Grasse
            </p>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-9">
            <h2
              className="aurel-serif text-[clamp(2rem,4vw,3.5rem)] font-light leading-[1.16] tracking-[0.01em] text-[#F3F0E9]"
              style={{ textWrap: 'balance' }}
            >
              Restraint is the highest register of luxury. Every object in the Aurel archive is sculpted from enduring materials, stripped of excess, and produced in deliberately small numbers.
            </h2>
            <div className="mt-10 flex flex-wrap items-center gap-8 border-t border-[#292929] pt-8 text-sm text-[#92908B]">
              <span>24 Permanent & Seasonal Objects</span>
              <span aria-hidden="true">·</span>
              <span>Small-Batch European & Japanese Ateliers</span>
              <span aria-hidden="true">·</span>
              <Link
                to="/demo/aurel/about"
                className="aurel-link-underline text-[#F3F0E9] transition-colors hover:text-[#B99B72]"
              >
                Read the Monograph
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ─── 5. FEATURED COLLECTIONS ────────────────────────────────────────── */}
      <section className="border-t border-[#292929] bg-[#111111]">
        <div className="mx-auto max-w-[1440px] px-6 py-24 md:px-10 lg:px-14 lg:py-32">
          <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-[11px] tracking-[0.24em] text-[#B99B72] uppercase">
                02. Curated Editions
              </p>
              <h2 className="aurel-serif mt-3 text-[clamp(2.25rem,4vw,3.5rem)] font-light leading-[1.06]">
                Featured Collections
              </h2>
            </div>
            <Link
              to="/demo/aurel/collections"
              className="aurel-link-underline inline-flex items-center gap-2 text-[11px] tracking-[0.22em] text-[#F3F0E9] uppercase transition-colors hover:text-[#B99B72]"
            >
              View All Editions
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
            </Link>
          </Reveal>

          <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-12">
            {COLLECTIONS.map((col, index) => {
              const spanClass =
                index === 0
                  ? 'md:col-span-7'
                  : index === 1
                  ? 'md:col-span-5'
                  : index === 2
                  ? 'md:col-span-5'
                  : 'md:col-span-7';
              const aspectClass =
                index === 0 || index === 3 ? 'aspect-[16/10]' : 'aspect-[4/3] md:aspect-[4/3.6]';

              return (
                <Reveal key={col.slug} delay={index * 0.08} className={spanClass}>
                  <Link
                    to={`/demo/aurel/collections/${col.slug}`}
                    className="group block h-full"
                  >
                    <div className={`relative overflow-hidden bg-[#181818] ${aspectClass}`}>
                      <EditorialImage
                        preset={col.heroImage}
                        className="h-full w-full"
                        hoverZoom
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090909]/85 via-[#090909]/25 to-transparent" />
                      <div className="absolute inset-x-0 bottom-0 p-7 md:p-9">
                        <p className="text-[11px] tracking-[0.22em] text-[#B99B72] uppercase">
                          {col.eyebrow} · {col.editionLabel}
                        </p>
                        <div className="mt-2 flex items-end justify-between gap-4">
                          <div>
                            <h3 className="aurel-serif text-3xl font-light text-[#F3F0E9] md:text-4xl">
                              {col.name}
                            </h3>
                            <p className="mt-2 max-w-md text-sm text-[#F3F0E9]/75">
                              {col.tagline}
                            </p>
                          </div>
                          <ArrowUpRight
                            className="h-5 w-5 shrink-0 text-[#F3F0E9] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#B99B72]"
                            strokeWidth={1.5}
                          />
                        </div>
                      </div>
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── 6. BESTSELLING PRODUCTS ────────────────────────────────────────── */}
      <section className="border-t border-[#292929] bg-[#090909]">
        <div className="mx-auto max-w-[1440px] px-6 py-24 md:px-10 lg:px-14 lg:py-32">
          <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-[11px] tracking-[0.24em] text-[#B99B72] uppercase">
                03. House Favorites
              </p>
              <h2 className="aurel-serif mt-3 text-[clamp(2.25rem,4vw,3.5rem)] font-light leading-[1.06]">
                Most Coveted Objects
              </h2>
            </div>
            <Link
              to="/demo/aurel/shop?sort=popular"
              className="aurel-link-underline inline-flex items-center gap-2 text-[11px] tracking-[0.22em] text-[#F3F0E9] uppercase transition-colors hover:text-[#B99B72]"
            >
              Shop Bestsellers
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
            </Link>
          </Reveal>

          <div className="mt-14 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-8">
            {bestsellers.map((product, i) => (
              <Reveal key={product.id} delay={i * 0.06}>
                <ProductCard product={product} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 7. FULL-WIDTH CAMPAIGN BANNER ──────────────────────────────────── */}
      <section className="relative h-[68vh] min-h-[460px] w-full overflow-hidden border-y border-[#292929] bg-[#111111]">
        <div
          ref={campaignImgRef}
          className="absolute -inset-y-12 inset-x-0 will-change-transform"
        >
          <EditorialImage
            preset={createPreset(
              AUREL_IMAGES.fragrance,
              'Extrait de Parfum smoked glass flacon illuminated on dark travertine slab',
              { objectPosition: 'center center', scale: 1.06 }
            )}
            className="h-full w-full"
          />
          <div className="pointer-events-none absolute inset-0 bg-[#090909]/55" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090909]/85 via-transparent to-[#090909]/40" />
        </div>

        <div className="relative z-10 mx-auto flex h-full max-w-[1440px] flex-col items-center justify-center px-6 text-center md:px-10">
          <Reveal>
            <p className="text-[11px] tracking-[0.28em] text-[#B99B72] uppercase">
              Haute Parfumerie · Grasse
            </p>
            <h2
              className="aurel-serif mt-4 max-w-3xl text-[clamp(2.5rem,5.5vw,4.75rem)] font-light leading-[1.02] text-[#F3F0E9]"
              style={{ textWrap: 'balance' }}
            >
              Architecture Distilled into Scent.
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-[#F3F0E9]/80 md:text-base">
              Macerated in small batches at 32% pure extrait concentration. Aged cedar, smoked iris, and mineral amber housed in weighted obsidian glass.
            </p>
            <Link
              to="/demo/aurel/shop?category=Fragrances"
              className="mt-9 inline-flex items-center gap-3 border border-[#F3F0E9] px-9 py-4 text-[11px] font-medium tracking-[0.22em] text-[#F3F0E9] uppercase transition-colors duration-300 hover:bg-[#F3F0E9] hover:text-[#090909]"
            >
              Explore Fragrances
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ─── 8. NEW ARRIVALS ────────────────────────────────────────────────── */}
      <section className="bg-[#090909]">
        <div className="mx-auto max-w-[1440px] px-6 py-24 md:px-10 lg:px-14 lg:py-32">
          <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-[11px] tracking-[0.24em] text-[#B99B72] uppercase">
                04. Seasonal Study
              </p>
              <h2 className="aurel-serif mt-3 text-[clamp(2.25rem,4vw,3.5rem)] font-light leading-[1.06]">
                New Arrivals
              </h2>
            </div>
            <Link
              to="/demo/aurel/shop?filter=new"
              className="aurel-link-underline inline-flex items-center gap-2 text-[11px] tracking-[0.22em] text-[#F3F0E9] uppercase transition-colors hover:text-[#B99B72]"
            >
              View New Releases
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
            </Link>
          </Reveal>

          <div className="mt-14 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-8">
            {newArrivals.map((product, i) => (
              <Reveal key={product.id} delay={i * 0.06}>
                <ProductCard product={product} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 9. BRAND PHILOSOPHY ────────────────────────────────────────────── */}
      <section className="border-t border-[#292929] bg-[#111111]">
        <div className="mx-auto max-w-[1440px] px-6 py-24 md:px-10 lg:px-14 lg:py-32">
          <Reveal>
            <p className="text-[11px] tracking-[0.24em] text-[#B99B72] uppercase">
              05. Philosophy
            </p>
            <h2 className="aurel-serif mt-3 max-w-2xl text-[clamp(2.25rem,4vw,3.5rem)] font-light leading-[1.08]">
              Three Principles of Permanence
            </h2>
          </Reveal>

          <div className="mt-16 grid grid-cols-1 gap-12 border-t border-[#292929] pt-12 md:grid-cols-3 md:gap-10">
            {[
              {
                num: 'I',
                title: 'Material Honesty',
                body: 'Full-grain Tuscan bull hide, grade-5 dark titanium, unlacquered architectural bronze, and cured Japanese acetate—chosen strictly for how they age over decades.',
              },
              {
                num: 'II',
                title: 'Measured Production',
                body: 'Each reference is built in numbered atelier runs without seasonal overproduction. When an edition closes, molds and dies return to our archive.',
              },
              {
                num: 'III',
                title: 'Quiet Utility',
                body: 'Luxury should never announce itself across a room. Every clasp, crown, and stitch rewards close inspection while remaining serene in silhouette.',
              },
            ].map((pillar, idx) => (
              <Reveal key={pillar.num} delay={idx * 0.08} className="space-y-4">
                <span className="aurel-serif text-xl text-[#B99B72]">{pillar.num}</span>
                <h3 className="aurel-serif text-2xl font-light text-[#F3F0E9]">
                  {pillar.title}
                </h3>
                <p className="text-sm leading-[1.75] text-[#92908B]">{pillar.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 10. EDITORIAL PHOTOGRAPHY TRIPTYCH ─────────────────────────────── */}
      <section className="border-t border-[#292929] bg-[#090909]">
        <div className="mx-auto max-w-[1440px] px-6 py-24 md:px-10 lg:px-14 lg:py-32">
          <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-12 md:gap-8">
            <Reveal className="md:col-span-5">
              <div className="flex h-full flex-col justify-between gap-8">
                <div className="aspect-[4/5] overflow-hidden bg-[#141414]">
                  <EditorialImage
                    preset={createPreset(
                      AUREL_IMAGES.footwear,
                      'Handcrafted Italian Chelsea boots on dark concrete blocks',
                      { objectPosition: '36% 55%', scale: 1.1 }
                    )}
                    className="h-full w-full"
                    hoverZoom
                  />
                </div>
                <div className="max-w-sm">
                  <p className="text-[11px] tracking-[0.2em] text-[#92908B] uppercase">
                    Marche · Leather Atelier
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#F3F0E9]/80">
                    Seventy-two hours on sculpted beechwood lasts before the sole edge is hand-burnished with warm beeswax.
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="md:col-span-7 md:pt-14">
              <div className="aspect-[4/3] overflow-hidden bg-[#141414]">
                <EditorialImage
                  preset={createPreset(
                    AUREL_IMAGES.accessory,
                    'Editorial flat-lay of matte acetate sunglasses, brushed bronze cuff, and pebbled cardholder',
                    { objectPosition: 'center center' }
                  )}
                  className="h-full w-full"
                  hoverZoom
                />
              </div>
              <div className="mt-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <p className="max-w-md text-sm leading-relaxed text-[#92908B]">
                  Objects designed in dialogue with one another—matte obsidian, raw slate, and warm brushed bronze across every category.
                </p>
                <Link
                  to="/demo/aurel/shop?category=Accessories"
                  className="aurel-link-underline text-[11px] tracking-[0.2em] text-[#F3F0E9] uppercase hover:text-[#B99B72] whitespace-nowrap"
                >
                  Explore Accessories
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ─── 11. NEWSLETTER SUBSCRIPTION ────────────────────────────────────── */}
      <section className="border-t border-[#292929] bg-[#111111]">
        <div className="mx-auto max-w-2xl px-6 py-24 text-center md:py-32">
          <Reveal>
            <p className="text-[11px] tracking-[0.26em] text-[#B99B72] uppercase">
              Private Dispatch
            </p>
            <h2
              className="aurel-serif mt-4 text-[clamp(2.25rem,4vw,3.5rem)] font-light leading-[1.08] text-[#F3F0E9]"
              style={{ textWrap: 'balance' }}
            >
              Receive Early Access to Numbered Editions.
            </h2>
            <p className="mx-auto mt-5 max-w-md text-sm leading-relaxed text-[#92908B]">
              Seasonal monographs, salon appointments, and private previews delivered quietly once each quarter.
            </p>

            {newsletterDone ? (
              <p className="mt-10 border border-[#B99B72]/40 bg-[#181818] px-6 py-4 text-sm text-[#B99B72]">
                Thank you. Your address has been added to the Aurel private registry.
              </p>
            ) : (
              <form
                onSubmit={handleNewsletter}
                className="mx-auto mt-10 flex max-w-md flex-col gap-4 sm:flex-row sm:gap-0"
                noValidate
              >
                <input
                  type="email"
                  value={newsletterEmail}
                  onChange={(e) => {
                    setNewsletterEmail(e.target.value);
                    if (newsletterError) setNewsletterError('');
                  }}
                  placeholder="Enter your email address"
                  aria-label="Email address"
                  className="flex-1 border border-[#292929] bg-[#090909] px-5 py-4 text-sm text-[#F3F0E9] placeholder-[#92908B]/70 focus:border-[#B99B72] focus:outline-none sm:border-r-0"
                />
                <button
                  type="submit"
                  className="bg-[#F3F0E9] px-8 py-4 text-[11px] font-medium tracking-[0.22em] text-[#090909] uppercase transition-colors hover:bg-[#B99B72] whitespace-nowrap"
                >
                  Subscribe
                </button>
              </form>
            )}
            {newsletterError && (
              <p className="mt-3 text-xs text-[#C97B63]">{newsletterError}</p>
            )}
          </Reveal>
        </div>
      </section>
    </div>
  );
};
