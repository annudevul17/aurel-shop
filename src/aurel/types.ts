export type ProductCategory =
  | 'Watches'
  | 'Bags'
  | 'Footwear'
  | 'Fragrances'
  | 'Accessories';

export type CollectionSlug =
  | 'timeless-objects'
  | 'modern-essentials'
  | 'the-signature-edit'
  | 'new-perspectives';

export interface ProductVariant {
  id: string;
  label: string;
  swatch: string;
  filterClass?: string;
}

export interface ImagePreset {
  src: string;
  alt: string;
  objectPosition?: string;
  scale?: number;
  filterClass?: string;
  flipX?: boolean;
  label?: string;
}

export interface Product {
  id: string;
  sku: string;
  name: string;
  slug: string;
  category: ProductCategory;
  price: number;
  originalPrice?: number;
  shortDescription: string;
  description: string;
  materials: string[];
  details: { label: string; value: string }[];
  gallery: ImagePreset[];
  variants: ProductVariant[];
  sizes?: string[];
  inStock: boolean;
  stockCount: number;
  featured: boolean;
  bestseller: boolean;
  newArrival: boolean;
  rating: number;
  reviewCount: number;
  collections: CollectionSlug[];
  origin: string;
}

export interface Collection {
  slug: CollectionSlug;
  name: string;
  eyebrow: string;
  tagline: string;
  narrative: string;
  accentNote: string;
  heroImage: ImagePreset;
  secondaryImage: ImagePreset;
  editionLabel: string;
  productSlugs?: string[];
}

export interface CartItem {
  key: string;
  productId: string;
  slug: string;
  name: string;
  category: ProductCategory;
  price: number;
  originalPrice?: number;
  quantity: number;
  variantLabel: string;
  variantSwatch: string;
  size?: string;
  image: ImagePreset;
}

export interface DemoOrder {
  orderNumber: string;
  placedAt: string;
  email: string;
  phone: string;
  customerName: string;
  shippingAddress: {
    street: string;
    apartment?: string;
    city: string;
    state: string;
    postalCode: string;
    country: string;
  };
  deliveryMethod: 'complimentary' | 'express' | 'atelier';
  deliveryLabel: string;
  paymentMethod: 'card' | 'wire' | 'digital';
  paymentLabel: string;
  items: CartItem[];
  subtotal: number;
  shippingCost: number;
  total: number;
}
