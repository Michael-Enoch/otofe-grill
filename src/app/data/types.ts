export const MENU_CATEGORIES = [
  "BBQ Platters",
  "Luxury BBQ Platters",
  "Grilled Fish",
  "Grilled Chicken",
  "Catering & Events",
] as const;

export type MenuCategory = (typeof MENU_CATEGORIES)[number];

export interface MenuItem {
  id: number;
  slug: string;
  name: string;
  category: MenuCategory;
  price: number;
  formattedPrice: string;
  description: string;
  includes: string[];
  bonus?: string[];
  badge: string;
  tags: string[];
  featured?: boolean;
  bestSeller?: boolean;
  image: string;
  hoverImage?: string;
  alt: string;
  whatsappMessage: string;
}

export interface CategoryDefinition {
  label: MenuCategory;
  slug: string;
  description: string;
  enquiryOnly?: boolean;
}

export interface MediaAsset {
  src: string;
  alt: string;
}
