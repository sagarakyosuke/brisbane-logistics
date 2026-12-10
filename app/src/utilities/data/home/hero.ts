
import type { ElementType } from 'react';
import { Inventory, LocalShipping, Outbox, Warehouse } from '@mui/icons-material';

/* =====================================================================
 * Types
 * ===================================================================== */

export interface HeroSlide {
  id: number;
  image: string;
  alt: string;
}

export interface HeroBay {
  id: string;
  title: string;
  subtitle: string;
  icon: ElementType;
  path: string;
}

export interface HeroContent {
  badge: string;
  /**
   * Reserved for the headline; not currently rendered — `HeroHeadline`
   * hardcodes its own copy. Wire this up or remove it if that changes.
   */
  title: string;
  rotatingWords: string[];
  lead: string;
}

/* =====================================================================
 * Constants
 * ===================================================================== */

const HERO_STORAGE_URL = `${import.meta.env.VITE_API_BASE_URL?.replace(/\/api\/?$/, '')}/storage/main/home/hero`;

/* =====================================================================
 * Data
 * ===================================================================== */

export const heroSlides: HeroSlide[] = [
  {
    id: 1,
    image: `${HERO_STORAGE_URL}/covered-loading-a2.png`,
    alt: 'Covered Loading Bay A2',
  },
  {
    id: 2,
    image: `${HERO_STORAGE_URL}/warehouse-interior-a1.jpg`,
    alt: 'Warehouse Interior A1',
  },
  {
    id: 3,
    image: `${HERO_STORAGE_URL}/warehouse-interior-a2.png`,
    alt: 'Warehouse Interior A2',
  },
  {
    id: 4,
    image: `${HERO_STORAGE_URL}/warehouse-side-a1.jpg`,
    alt: 'Warehouse Side A1',
  },
  {
    id: 5,
    image: `${HERO_STORAGE_URL}/warehouse-side-a2.jpg`,
    alt: 'Warehouse Side A2',
  },
];

export const heroBays: HeroBay[] = [
  {
    id: '01',
    title: 'Store stock',
    subtitle: 'BAY 1',
    icon: Warehouse,
    path: '/services/warehousing',
  },
  {
    id: '02',
    title: 'Fulfil online orders',
    subtitle: 'BAY 2',
    icon: Inventory,
    path: '/services/ecommerce',
  },
  {
    id: '03',
    title: 'Unpack containers',
    subtitle: 'BAY 3',
    icon: Outbox,
    path: '/services/container-handling',
  },
  {
    id: '04',
    title: 'Move freight',
    subtitle: 'BAY 4',
    icon: LocalShipping,
    path: '/services/transport',
  },
];

export const heroContent: HeroContent = {
  badge: 'Dock open · Brisbane QLD',
  title: 'Your stock. Your orders.',
  rotatingWords: ['Packed.', 'Stored.', 'Shipped.', 'Delivered.'],
  lead: 'A Brisbane logistics team for warehousing, fulfilment and distribution, from container receipt to customer delivery.',
};
