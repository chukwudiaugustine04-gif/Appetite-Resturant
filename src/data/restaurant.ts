export type MenuCategory =
  | 'All'
  | 'Traditional Soups'
  | 'Rice Dishes'
  | 'Parfait & Shawarma';

export interface MenuItem {
  id: string;
  index: string;
  name: string;
  category: Exclude<MenuCategory, 'All'>;
  image?: string;
  imageAlt?: string;
}

export interface HeroSlide {
  id: string;
  image: string;
  alt: string;
  objectPosition: string;
}

export interface GalleryPhoto {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  alt: string;
  orientation: 'landscape' | 'portrait';
}

export const RESTAURANT_INFO = {
  name: 'Appetite Restaurant',
  shortName: 'Appetite',
  tagline: 'Thrill Your Taste Buds!',
  heroStatement: 'Good Food. Great Taste. Unforgettable Moments.',
  aboutCopy:
    "At Appetite Restaurant, we bring delicious flavours and satisfying meals together. Whether you're craving traditional Nigerian delicacies, tasty rice dishes, refreshing parfait or a delicious shawarma, there's something to excite your taste buds.",
  addressLine1: '37 King Perekule Road,',
  addressLine2: 'GRA Phase 2,',
  addressLine3: 'Port Harcourt City, Nigeria.',
  fullAddress: '37 King Perekule Road, GRA Phase 2, Port Harcourt City, Nigeria.',
  phoneDisplay: '+234 916 444 6527',
  phoneHref: 'tel:+2349164446527',
  whatsappNumber: '2349164446527',
  directionsUrl:
    'https://www.google.com/maps/search/?api=1&query=37+King+Perekule+Road+GRA+Phase+2+Port+Harcourt+Nigeria',
  mapEmbedUrl:
    'https://maps.google.com/maps?q=37+King+Perekule+Road,+GRA+Phase+2,+Port+Harcourt,+Nigeria&t=&z=15&ie=UTF8&iwloc=&output=embed',
} as const;

export function getWhatsAppOrderUrl(dishName?: string): string {
  const message = dishName
    ? `Hello Appetite Restaurant, I would like to order ${dishName}.`
    : 'Hello Appetite Restaurant, I would like to place an order.';
  return `https://wa.me/${RESTAURANT_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-1',
    image: '/assets/aistudio/photo_5802992599701328695_m_fa60f71a.jpg',
    alt: 'Appetite Restaurant traditional soup dish',
    objectPosition: '50% 50%',
  },
  {
    id: 'slide-2',
    image: '/assets/aistudio/photo_5802992599701328696_m_caa73bbc.jpg',
    alt: 'Appetite Restaurant freshly prepared soup delicacy',
    objectPosition: '50% 48%',
  },
  {
    id: 'slide-3',
    image: '/assets/aistudio/photo_5802992599701328698_m_e4323ec1.jpg',
    alt: 'Appetite Restaurant spiced rice platter',
    objectPosition: '50% 48%',
  },
  {
    id: 'slide-4',
    image: '/assets/aistudio/photo_5802992599701328699_m_80a06b99.jpg',
    alt: 'Appetite Restaurant seafood okro dish',
    objectPosition: '50% 42%',
  },
];

export const TODAYS_MENU: MenuItem[] = [
  {
    id: 'seafood-okro',
    index: '01',
    name: 'Seafood Okro',
    category: 'Traditional Soups',
    image: '/assets/aistudio/photo_5802992599701328699_m_80a06b99.jpg',
    imageAlt: 'Seafood Okro at Appetite Restaurant',
  },
  {
    id: 'jambalaya-rice',
    index: '02',
    name: 'Jambalaya Rice',
    category: 'Rice Dishes',
    image: '/assets/aistudio/photo_5802992599701328698_m_e4323ec1.jpg',
    imageAlt: 'Jambalaya Rice at Appetite Restaurant',
  },
  {
    id: 'ogbono-soup',
    index: '03',
    name: 'Ogbono Soup',
    category: 'Traditional Soups',
    image: '/assets/aistudio/photo_5802992599701328695_m_fa60f71a.jpg',
    imageAlt: 'Ogbono Soup at Appetite Restaurant',
  },
  {
    id: 'afang-soup',
    index: '04',
    name: 'Afang Soup',
    category: 'Traditional Soups',
    image: '/assets/aistudio/photo_5802992599701328696_m_caa73bbc.jpg',
    imageAlt: 'Afang Soup at Appetite Restaurant',
  },
  {
    id: 'native-rice',
    index: '05',
    name: 'Native Rice',
    category: 'Rice Dishes',
  },
  {
    id: 'isi-ewu',
    index: '06',
    name: 'Isi Ewu',
    category: 'Traditional Soups',
  },
  {
    id: 'shawarma',
    index: '07',
    name: 'Shawarma',
    category: 'Parfait & Shawarma',
  },
  {
    id: 'fruit-parfait',
    index: '08',
    name: 'Fruit Parfait',
    category: 'Parfait & Shawarma',
  },
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'gallery-seafood-okro',
    title: 'Seafood Okro',
    subtitle: 'Signature Dish',
    image: '/assets/aistudio/photo_5802992599701328699_m_80a06b99.jpg',
    alt: 'Appetite Restaurant Seafood Okro dish',
    orientation: 'landscape',
  },
  {
    id: 'gallery-storefront',
    title: 'Appetite Storefront',
    subtitle: '37 King Perekule Road',
    image: '/assets/aistudio/photo_5802992599701328694_m_94dfe31c.jpg',
    alt: 'Appetite Restaurant exterior storefront in GRA Phase 2, Port Harcourt',
    orientation: 'portrait',
  },
  {
    id: 'gallery-jambalaya',
    title: 'Jambalaya Rice',
    subtitle: 'Signature Dish',
    image: '/assets/aistudio/photo_5802992599701328698_m_e4323ec1.jpg',
    alt: 'Appetite Restaurant Jambalaya Rice dish',
    orientation: 'landscape',
  },
  {
    id: 'gallery-ogbono',
    title: 'Ogbono Soup',
    subtitle: 'Traditional Delicacy',
    image: '/assets/aistudio/photo_5802992599701328695_m_fa60f71a.jpg',
    alt: 'Appetite Restaurant Ogbono Soup dish',
    orientation: 'landscape',
  },
  {
    id: 'gallery-entrance',
    title: 'Welcome Inside',
    subtitle: 'GRA Phase 2',
    image: '/assets/aistudio/photo_5802992599701328697_x_80ccd8f2.jpg',
    alt: 'Appetite Restaurant entrance door in Port Harcourt',
    orientation: 'portrait',
  },
  {
    id: 'gallery-afang',
    title: 'Afang Soup',
    subtitle: 'Traditional Delicacy',
    image: '/assets/aistudio/photo_5802992599701328696_m_caa73bbc.jpg',
    alt: 'Appetite Restaurant Afang Soup dish',
    orientation: 'landscape',
  },
];

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Our Menu', href: '#menu' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
] as const;
