import type { GymCardItem } from '@/components/ui/3d-card-carousel';

export interface GymStat {
  label: string;
  value: number;
  suffix?: string;
  highlight?: boolean;
}

export interface GymService {
  title: string;
  body: string;
  image: string;
  alt: string;
}

export interface GymEquipmentSpec {
  value: string;
  label: string;
}

export interface GymCoach {
  name: string;
  role: string;
  focus: string;
  image: string;
  position?: string;
}

export interface GymSessionPlan {
  name: string;
  badge?: string;
  timing: string;
  note: string;
  features: string[];
  featured?: boolean;
  /** Optional price string (e.g., '4,999'). Leave empty to show contact-for-plans CTA instead of price. */
  price?: string;
}

export interface GymProfile {
  slug: string;
  name: string;
  tagline: string;
  city: string;
  shortLocation: string;
  fullAddress: string;
  phoneDisplay: string;
  phoneHref: string;
  whatsappHref: string;
  googleMapsUrl: string;
  googleShareUrl?: string;
  openingHours: string;
  logo: {
    transparentUrl: string;
    markUrl: string;
    alt: string;
    /** Accent tint for the 3D WebGL logo rim light & bevel glow */
    rimColor: string;
  };
  /** Optional owner avatar positioned beside the 3D logo (leaning/pointing to the emblem) */
  ownerAvatar?: {
    imageUrl: string;
    alt: string;
    caption?: string;
  };
  seo: {
    title: string;
    description: string;
    keywords: string;
  };
  hero: {
    tag: string;
    headlineAccent: string;
    headlineMain: string;
    description: string;
    image: string;
    cardPrimaryValue: string;
    cardPrimaryLabel: string;
    cardSecondaryText: string;
  };
  marqueeTop: string[];
  marqueeFooter: string[];
  about: {
    tag: string;
    headlineAccent: string;
    headlineMain: string;
    body: string;
    image: string;
    imageAlt: string;
    imageCaption: string;
    stats: GymStat[];
  };
  services: GymService[];
  gallery: {
    tag: string;
    headlineAccent: string;
    headlineMain: string;
    description: string;
    cards: GymCardItem[];
  };
  equipment: {
    tag: string;
    headlineMain: string;
    headlineAccent: string;
    description: string;
    image: string;
    imageAlt: string;
    specs: GymEquipmentSpec[];
  };
  team: {
    tag: string;
    headlineAccent: string;
    headlineMain: string;
    description: string;
    coaches: GymCoach[];
  };
  sessions: {
    tag: string;
    headlineAccent: string;
    headlineMain: string;
    note: string;
    plans: GymSessionPlan[];
  };
  booking: {
    tag: string;
    headlineAccent: string;
    headlineMain: string;
    description: string;
    perks: string[];
    sessionFocuses: string[];
    timeWindows: string[];
    placeholderName: string;
  };
}
