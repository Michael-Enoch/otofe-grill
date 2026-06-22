import type { CategoryDefinition, MenuItem } from "./types";

/**
 * Client-supplied menu data for the Otofe Grill website demo.
 * Confirm prices and availability with the business before production launch.
 * Replace image files in /public/images/placeholders without changing the UI code.
 */
export const menuItems: MenuItem[] = [
  {
    id: 1,
    slug: "solo-platter",
    name: "SOLO PLATTER",
    category: "BBQ Platters",
    price: 15000,
    formattedPrice: "₦15,000",
    description: "A medium-sized grilled catfish platter served with chips, sauce, and coleslaw.",
    includes: ["Medium size grilled catfish", "Chips", "Sauce", "Coleslaw"],
    badge: "Solo",
    tags: ["Solo Treat", "Grilled Catfish"],
    image: "/images/placeholders/solo-platter.jpg",
    hoverImage: "/images/placeholders/solo-platter.jpg",
    alt: "Solo Platter with grilled catfish, chips, sauce, and coleslaw",
    whatsappMessage:
      "Hello Otofe Grill, I’d like to pre-order the SOLO PLATTER for ₦15,000. Please confirm availability, preparation time, pickup/delivery options, and payment details.",
  },
  {
    id: 2,
    slug: "odogwu-platter",
    name: "ODOGWU PLATTER",
    category: "Luxury BBQ Platters",
    price: 100000,
    formattedPrice: "₦100,000",
    description:
      "A premium group BBQ platter made for 4–6 people, featuring grilled seafood, chicken, sides, small chops, non-alcoholic wine, and a VIP table bonus.",
    includes: [
      "Juicy grilled catfish",
      "Grilled croaker",
      "Whole grilled chicken",
      "Large prawns",
      "Snails",
      "Plantains",
      "Crunchy chips",
      "Coleslaw",
      "Signature sauce",
      "Small chops",
      "Corn",
      "Non-alcoholic wine",
    ],
    bonus: ["VIP Table"],
    badge: "Feeds 4–6 People",
    tags: ["VIP Experience", "Luxury Platter", "Group Dining"],
    featured: true,
    image: "/images/placeholders/odogwu-platter.jpg",
    hoverImage: "/images/placeholders/odogwu-platter.jpg",
    alt: "Odogwu luxury BBQ platter for four to six people with seafood, chicken, and sides",
    whatsappMessage:
      "Hello Otofe Grill, I’d like to pre-order the ODOGWU PLATTER for ₦100,000. Please confirm availability, preparation time, pickup/delivery options, VIP table details, and payment details.",
  },
  {
    id: 3,
    slug: "faaji-platter",
    name: "FAAJI PLATTER",
    category: "BBQ Platters",
    price: 50000,
    formattedPrice: "₦50,000",
    description:
      "A rich BBQ platter made for enjoyment, featuring grilled catfish, croaker, BBQ chicken, small chops, plantains, chips, and signature sauce.",
    includes: [
      "Juicy grilled catfish",
      "Grilled croaker",
      "4 pieces BBQ chicken",
      "Small chops",
      "Plantains",
      "Crunchy chips",
      "Signature sauce",
    ],
    badge: "Party Favorite",
    tags: ["Party Favorite", "Small Hangouts"],
    featured: true,
    image: "/images/placeholders/faaji-platter.jpg",
    hoverImage: "/images/placeholders/faaji-platter.jpg",
    alt: "Faaji BBQ platter with grilled fish, chicken, small chops, plantain, and chips",
    whatsappMessage:
      "Hello Otofe Grill, I’d like to pre-order the FAAJI PLATTER for ₦50,000. Please confirm availability, preparation time, pickup/delivery options, and payment details.",
  },
  {
    id: 4,
    slug: "couples-platter",
    name: "COUPLE’S PLATTER",
    category: "BBQ Platters",
    price: 27000,
    formattedPrice: "₦27,000",
    description:
      "A customer-favorite couple’s platter featuring juicy grilled catfish, premium croaker, roasted plantains, crunchy chips, and signature sauce.",
    includes: [
      "Juicy grilled catfish",
      "Premium croaker",
      "Roasted plantains",
      "Crunchy chips",
      "Signature sauce",
    ],
    badge: "Most Ordered",
    tags: ["Most Ordered", "Couples Platter"],
    featured: true,
    bestSeller: true,
    image: "/images/placeholders/couples-platter.jpg",
    hoverImage: "/images/placeholders/couples-platter.jpg",
    alt: "Couple’s Platter with grilled catfish, croaker, plantain, chips, and signature sauce",
    whatsappMessage:
      "Hello Otofe Grill, I’d like to pre-order the COUPLE’S PLATTER for ₦27,000. Please confirm availability, preparation time, pickup/delivery options, and payment details.",
  },
  {
    id: 5,
    slug: "premium-bbq-chicken",
    name: "PREMIUM BBQ CHICKEN",
    category: "Grilled Chicken",
    price: 27000,
    formattedPrice: "₦27,000",
    description: "Premium grilled chicken served with plantain, chips, and Otofe Grill’s signature sauce.",
    includes: ["Grilled chicken", "Plantain", "Chips", "Signature sauce"],
    badge: "BBQ Chicken",
    tags: ["BBQ Chicken", "Fire-kissed"],
    featured: true,
    image: "/images/placeholders/premium-bbq-chicken.jpg",
    hoverImage: "/images/placeholders/premium-bbq-chicken.jpg",
    alt: "Premium BBQ chicken served with plantain, chips, and signature sauce",
    whatsappMessage:
      "Hello Otofe Grill, I’d like to pre-order the PREMIUM BBQ CHICKEN for ₦27,000. Please confirm availability, preparation time, pickup/delivery options, and payment details.",
  },
  {
    id: 6,
    slug: "large-grilled-tilapia-croaker",
    name: "LARGE GRILLED TILAPIA/CROAKER",
    category: "Grilled Fish",
    price: 18000,
    formattedPrice: "₦18,000",
    description:
      "Large grilled tilapia or croaker served with plantain, crunchy chips, coleslaw, and signature sauce.",
    includes: ["Tilapia or croaker", "Plantain", "Crunchy chips", "Coleslaw", "Signature sauce"],
    badge: "Fish Special",
    tags: ["Grilled Tilapia", "Grilled Croaker", "Fish Special"],
    image: "/images/placeholders/large-grilled-tilapia-croaker.jpg",
    hoverImage: "/images/placeholders/large-grilled-tilapia-croaker.jpg",
    alt: "Large grilled tilapia or croaker with plantain, chips, coleslaw, and sauce",
    whatsappMessage:
      "Hello Otofe Grill, I’d like to pre-order the LARGE GRILLED TILAPIA/CROAKER for ₦18,000. Please confirm available fish option, preparation time, pickup/delivery options, and payment details.",
  },
];

export const categoryDefinitions: readonly CategoryDefinition[] = [
  {
    label: "BBQ Platters",
    slug: "bbq-platters",
    description: "Signature platters crafted for solo treats, couples, and relaxed gatherings.",
  },
  {
    label: "Luxury BBQ Platters",
    slug: "luxury-bbq-platters",
    description: "Premium group grill experiences with generous sides and VIP touches.",
  },
  {
    label: "Grilled Fish",
    slug: "grilled-fish",
    description: "Fresh tilapia, croaker, and catfish prepared over the grill with bold flavour.",
  },
  {
    label: "Grilled Chicken",
    slug: "grilled-chicken",
    description: "Smoky, fire-kissed chicken served with satisfying sides and signature sauce.",
  },
  {
    label: "Catering & Events",
    slug: "catering-events",
    description: "Custom BBQ catering and grill experiences shaped around your guest count and occasion.",
    enquiryOnly: true,
  },
] as const;
