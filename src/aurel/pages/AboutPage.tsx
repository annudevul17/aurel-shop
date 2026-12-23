import React from 'react';
import { ArrowRight } from 'lucide-react';
import { AUREL_IMAGES, createPreset } from '../assets';
import { Link, usePageMeta } from '../router';
import { EditorialImage } from '../components/EditorialImage';
import { Reveal } from '../components/Reveal';

export const AboutPage: React.FC = () => {
  usePageMeta(
    'Brand Story — AUREL',
    'Founded on the conviction that enduring objects outlast every season. Discover the Aurel ateliers across Geneva, Milan, Grasse, and Sabae.'
  );

  return (
    <div className="min-h-screen bg-[#090909] text-[#F3F0E9]">
      {/* Opening Spread */}
      <section className="mx-auto max-w-[1440px] px-6 pt-32 pb-20 md:px-10 md:pt-40 lg:px-14">
        <Reveal>
          <p className="text-[11px] tracking-[0.26em] text-[#B99B72] uppercase">
            Maison Monograph
          </p>
          <h1
            className="aurel-serif mt-5 max-w-4xl text-[clamp(2.75rem,6vw,5.25rem)] font-light leading-[0.98]"
            style={{ textWrap: 'balance' }}
          >
            Crafted in Silence. Built for Decades.
          </h1>
          <p className="mt-8 max-w-2xl text-base leading-[1.8] text-[#92908B]">
            Aurel began as an independent design study in Geneva and Milan with one guiding question: what remains when every decorative logo, seasonal gimmick, and superfluous line is removed?
          </p>
        </Reveal>

        <Reveal delay={0.12} className="mt-16">
          <div className="aspect-[16/9] overflow-hidden bg-[#141414]">
            <EditorialImage
              preset={createPreset(
                AUREL_IMAGES.hero,
                'Aurel design house objects arranged on honed obsidian stone',
                { objectPosition: 'center center' }
              )}
              className="h-full w-full"
              priority
            />
          </div>
        </Reveal>
      </section>

      {/* Narrative Columns */}
      <section className="border-t border-[#292929] bg-[#111111]">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-12 px-6 py-24 md:px-10 lg:grid-cols-12 lg:px-14 lg:py-32">
          <Reveal className="lg:col-span-4">
            <h2 className="aurel-serif text-3xl font-light text-[#F3F0E9] md:text-4xl">
              An Architecture of Reduction
            </h2>
          </Reveal>
          <Reveal delay={0.08} className="space-y-6 text-[15px] leading-[1.85] text-[#92908B] lg:col-span-8">
            <p>
              Rather than chasing monthly drops, Aurel releases twenty-four disciplined references produced in long-standing partner workshops. Each craft discipline resides where its mastery has evolved over generations.
            </p>
            <p>
              Mechanical calibres are hand-regulated in Geneva. Full-grain Tuscan hides are cut and saddle-stitched in Milan and Florence. Goodyear and Blake-stitched silhouettes take shape in the Marche region. Extraits de parfum macerate untouched for ten weeks in Grasse, while cured cotton-acetate eyewear is milled in Sabae, Japan.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Ateliers */}
      <section className="border-t border-[#292929] bg-[#090909]">
        <div className="mx-auto max-w-[1440px] px-6 py-24 md:px-10 lg:px-14 lg:py-32">
          <Reveal>
            <p className="text-[11px] tracking-[0.24em] text-[#B99B72] uppercase">
              Partner Workshops
            </p>
            <h2 className="aurel-serif mt-3 text-4xl font-light md:text-5xl">
              Four Disciplines, One Vocabulary
            </h2>
          </Reveal>

          <div className="mt-16 grid grid-cols-1 gap-10 md:grid-cols-2 lg:gap-12">
            {[
              {
                city: 'Geneva',
                craft: 'Haute Horlogerie',
                desc: 'Manual-wind and integrated automatic movements finished with darkened ruthenium bridges and champagne-gold hands.',
                img: createPreset(AUREL_IMAGES.watch, 'Geneva watchmaking studio macro'),
              },
              {
                city: 'Milan & Marche',
                craft: 'Leather Goods & Footwear',
                desc: 'Architectural gussets, vegetable-tanned bull hide, and Blake-stitched Italian lasts engineered for lifetime resoling.',
                img: createPreset(AUREL_IMAGES.bag, 'Milan leather studio weekender'),
              },
              {
                city: 'Grasse',
                craft: 'Extrait Parfumerie',
                desc: 'Small-batch botanical distillations bottled at 28–35% concentration in refillable smoked-glass monoliths.',
                img: createPreset(AUREL_IMAGES.fragrance, 'Grasse parfum flacon'),
              },
              {
                city: 'Sabae & Copenhagen',
                craft: 'Optical & Metalwork',
                desc: 'Eight-millimeter cured Japanese acetate paired with unlacquered forged champagne bronze cuffs and signets.',
                img: createPreset(AUREL_IMAGES.accessory, 'Sabae acetate sunglasses and Copenhagen bronze cuff'),
              },
            ].map((atelier, idx) => (
              <Reveal key={atelier.city} delay={idx * 0.06}>
                <div className="aspect-[16/10] overflow-hidden bg-[#141414]">
                  <EditorialImage preset={atelier.img} className="h-full w-full" hoverZoom />
                </div>
                <p className="mt-5 text-[11px] tracking-[0.2em] text-[#B99B72] uppercase">
                  {atelier.city} · {atelier.craft}
                </p>
                <p className="mt-2 max-w-lg text-sm leading-relaxed text-[#92908B]">
                  {atelier.desc}
                </p>
              </Reveal>
            ))}
          </div>

          <div className="mt-24 flex justify-center border-t border-[#292929] pt-16">
            <Link
              to="/demo/aurel/shop"
              className="inline-flex items-center gap-3 bg-[#F3F0E9] px-9 py-4 text-[11px] font-medium tracking-[0.22em] text-[#090909] uppercase transition-colors hover:bg-[#B99B72]"
            >
              Explore the Archive
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
