import { AUREL_IMAGES, createPreset } from '../assets';
import { Collection } from '../types';

export const COLLECTIONS: Collection[] = [
  {
    slug: 'timeless-objects',
    name: 'Timeless Objects',
    eyebrow: 'Collection I',
    tagline: 'Mechanical permanence and heirloom restraint.',
    narrative:
      'Calibrated without ornamentation. Timeless Objects gathers our most enduring timepieces, structured travel leather, and weighted metals designed to deepen in patina across decades of quiet use.',
    accentNote: 'Edition 01 — Geneva & Milan Ateliers',
    editionLabel: 'Permanent Archive',
    heroImage: createPreset(
      AUREL_IMAGES.watch,
      'Obsidian mechanical dress watch on dark basalt pedestal',
      { objectPosition: 'center center', scale: 1.04 }
    ),
    secondaryImage: createPreset(
      AUREL_IMAGES.hero,
      'Architectural watch and leather folio resting on stone plinth',
      { objectPosition: '70% 60%', scale: 1.2 }
    ),
  },
  {
    slug: 'modern-essentials',
    name: 'Modern Essentials',
    eyebrow: 'Collection II',
    tagline: 'Daily architecture pared back to pure proportion.',
    narrative:
      'Conceived for effortless movement between cities. Supple full-grain calfskin, Italian welted boots, and featherweight eyewear united by a disciplined monochrome silhouette.',
    accentNote: 'Edition 02 — Daily Wardrobe',
    editionLabel: 'Core Rotation',
    heroImage: createPreset(
      AUREL_IMAGES.bag,
      'Structured obsidian full-grain leather weekender bag',
      { objectPosition: 'center 52%', scale: 1.04 }
    ),
    secondaryImage: createPreset(
      AUREL_IMAGES.footwear,
      'Handcrafted black calfskin Chelsea boots on concrete',
      { objectPosition: '35% 58%', scale: 1.15 }
    ),
  },
  {
    slug: 'the-signature-edit',
    name: 'The Signature Edit',
    eyebrow: 'Collection III',
    tagline: 'House icons that define the Aurel vernacular.',
    narrative:
      'Every flagship requires a lexicon. The Signature Edit assembles our most coveted creations — smoked-amber extrait de parfum, brushed champagne bronze metalwork, and the flagship No. 01 chronograph.',
    accentNote: 'Edition 03 — House Icons',
    editionLabel: 'Curator Selection',
    heroImage: createPreset(
      AUREL_IMAGES.fragrance,
      'Architectural smoked glass perfume flacon with amber extrait',
      { objectPosition: 'center center', scale: 1.05 }
    ),
    secondaryImage: createPreset(
      AUREL_IMAGES.accessory,
      'Matte acetate sunglasses, brushed bronze cuff, and pebbled cardholder',
      { objectPosition: '78% 36%', scale: 1.35 }
    ),
  },
  {
    slug: 'new-perspectives',
    name: 'New Perspectives',
    eyebrow: 'Collection IV',
    tagline: 'Sculptural forms for the coming season.',
    narrative:
      'An exploration of shadow, texture, and tactile contrast. New Perspectives introduces limited seasonal interpretations in deep slate, espresso grain, and warm unlacquered bronze.',
    accentNote: 'Edition 04 — Autumn / Winter Study',
    editionLabel: 'Seasonal Release',
    heroImage: createPreset(
      AUREL_IMAGES.footwear,
      'Architectural Italian leather footwear study in dramatic light',
      { objectPosition: '62% 48%', scale: 1.12, filterClass: 'contrast-[1.06] brightness-[0.96]' }
    ),
    secondaryImage: createPreset(
      AUREL_IMAGES.accessory,
      'Editorial still life of matte sunglasses and bronze cuff on slate',
      { objectPosition: '28% 32%', scale: 1.32 }
    ),
  },
];

export const getCollectionBySlug = (slug: string): Collection | undefined =>
  COLLECTIONS.find((c) => c.slug === slug);
