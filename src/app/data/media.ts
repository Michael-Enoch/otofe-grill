import type { MediaAsset, MenuCategory } from "./types";

export interface CategoryPanel {
  category: MenuCategory;
  title: string;
  image: MediaAsset;
}

export const SITE_MEDIA = {
  hero: {
    src: "/images/placeholders/otofe-hero.jpg",
    alt: "Premium Otofe Grill BBQ feast with grilled fish, chicken, plantain, and sides",
  },
  catering: {
    src: "/images/placeholders/catering-events.jpg",
    alt: "Premium BBQ catering table prepared for an event",
  },
  privateParty: {
    src: "/images/placeholders/private-bbq-party.jpg",
    alt: "Private BBQ experience arranged for friends and family",
  },
  about: {
    src: "/images/placeholders/otofe-experience.jpg",
    alt: "Otofe Kitchen BBQ and Grill experience",
  },
} as const;

export const HOME_CATEGORY_PANELS: readonly CategoryPanel[] = [
  {
    category: "Luxury BBQ Platters",
    title: "Luxury BBQ Platters",
    image: {
      src: "/images/placeholders/odogwu-platter.jpg",
      alt: "Luxury BBQ platter with grilled seafood, chicken, and sides",
    },
  },
  {
    category: "Grilled Fish",
    title: "Grilled Fish",
    image: {
      src: "/images/placeholders/large-grilled-tilapia-croaker.jpg",
      alt: "Freshly grilled tilapia, catfish, and croaker",
    },
  },
  {
    category: "Grilled Chicken",
    title: "Grilled Chicken",
    image: {
      src: "/images/placeholders/premium-bbq-chicken.jpg",
      alt: "Premium flame-grilled chicken",
    },
  },
] as const;

export const SERVING_GUIDE = [
  { title: "Solo Platter", detail: "Best for 1 person" },
  { title: "Couple's Platter", detail: "Best for 2 people" },
  { title: "Faaji Platter", detail: "Best for small hangouts" },
  { title: "Odogwu Platter", detail: "Feeds 4-6 people" },
  { title: "Catering & Events", detail: "Request quote based on guest count" },
] as const;

/** Demo-only testimonials. Replace with approved client testimonials before launch. */
export const DEMO_TESTIMONIALS = [
  {
    text: "The grilled fish was beautifully presented and full of fire-kissed flavour. It made our gathering feel special.",
    name: "Demo Customer",
    label: "Demo testimonial",
  },
  {
    text: "Our platter brought everyone around the table. Generous, polished, and made for sharing.",
    name: "Demo Customer",
    label: "Demo testimonial",
  },
  {
    text: "The private BBQ setup turned a simple celebration into an experience we will remember.",
    name: "Demo Customer",
    label: "Demo testimonial",
  },
] as const;
