import { ImagePreset } from './types';

export const AUREL_IMAGES = {
  hero: '/src/assets/images/aurel_hero_campaign_1798061394363.jpg',
  watch: '/src/assets/images/aurel_watch_studio_1798061394232.jpg',
  bag: '/src/assets/images/aurel_bag_studio_1798061393551.jpg',
  footwear: '/src/assets/images/aurel_footwear_studio_1798061396354.jpg',
  fragrance: '/src/assets/images/aurel_fragrance_studio_1798061396333.jpg',
  accessory: '/src/assets/images/aurel_accessory_studio_1798061396629.jpg',
} as const;

/**
 * Curated studio compositions derived from the bespoke medium-format photographs.
 * Ensures distinct art-directed framing and cohesive dark-luxury grading across
 * every product card, editorial spread, and gallery detail view.
 */
export const createPreset = (
  src: string,
  alt: string,
  options: Omit<ImagePreset, 'src' | 'alt'> = {}
): ImagePreset => ({
  src,
  alt,
  objectPosition: options.objectPosition ?? 'center center',
  scale: options.scale ?? 1,
  filterClass: options.filterClass ?? '',
  flipX: options.flipX ?? false,
  label: options.label,
});
