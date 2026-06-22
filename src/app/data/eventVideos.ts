export type EventVideoCategory =
  | "Grill Nights"
  | "Private Parties"
  | "Catering"
  | "Behind the Grill"
  | "Customer Moments";

export interface EventVideo {
  id: number;
  title: string;
  description: string;
  thumbnail: string;
  thumbnailAlt: string;
  videoUrl: string;
  category: EventVideoCategory;
  eventName: string;
  date: string;
  isFeatured: boolean;
  platform?: string;
}

/**
 * Demo-only video entries. Add approved thumbnails and public video URLs when
 * the client supplies them; blank URLs intentionally render as coming soon.
 */
export const EVENT_VIDEOS: readonly EventVideo[] = [
  {
    id: 1,
    title: "Otofe Grill Night Highlights",
    description: "Premium grills, music, and memorable moments shared around the fire.",
    thumbnail: "/images/placeholders/event-grill-night.jpg",
    thumbnailAlt: "Otofe Grill Night event highlight preview",
    videoUrl: "",
    category: "Grill Nights",
    eventName: "Otofe Grill Night",
    date: "Coming soon",
    isFeatured: true,
  },
  {
    id: 2,
    title: "Behind the Grill",
    description: "A closer look at the fire, preparation, and craft behind every platter.",
    thumbnail: "/images/placeholders/behind-the-grill.jpg",
    thumbnailAlt: "Behind-the-scenes grill preparation highlight preview",
    videoUrl: "",
    category: "Behind the Grill",
    eventName: "Otofe Kitchen",
    date: "Coming soon",
    isFeatured: false,
  },
  {
    id: 3,
    title: "Private Party Setup",
    description: "An intimate BBQ setting prepared for an unforgettable celebration.",
    thumbnail: "/images/placeholders/private-bbq-party.jpg",
    thumbnailAlt: "Private BBQ party setup highlight preview",
    videoUrl: "",
    category: "Private Parties",
    eventName: "Private BBQ Experience",
    date: "Coming soon",
    isFeatured: false,
  },
  {
    id: 4,
    title: "Catering in Motion",
    description: "Premium BBQ service prepared for gatherings, celebrations, and teams.",
    thumbnail: "/images/placeholders/catering-events.jpg",
    thumbnailAlt: "Otofe Grill catering service highlight preview",
    videoUrl: "",
    category: "Catering",
    eventName: "Otofe Catering",
    date: "Coming soon",
    isFeatured: false,
  },
];
