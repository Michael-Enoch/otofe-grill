export type EventStatus = "upcoming" | "coming-soon" | "ended";

export interface GrillEventConfig {
  title: string;
  description: string;
  eventDate: string;
  dateLabel: string;
  time: string;
  location: string;
  status: EventStatus;
  ctaLabel: string;
  whatsappMessage: string;
  image: string;
  imageAlt: string;
}

/**
 * Demo event details. Replace the date, venue, and supporting copy with
 * client-confirmed information before launch.
 */
export const UPCOMING_GRILL_EVENT: GrillEventConfig = {
  title: "Otofe Grill Night",
  description:
    "An unforgettable BBQ experience with premium platters, grilled fish, chicken, music, good vibes, and limited seats.",
  eventDate: "2026-12-19T18:00:00+01:00",
  dateLabel: "Saturday, 19 December 2026",
  time: "6:00 PM",
  location: "Venue to be announced",
  status: "upcoming",
  ctaLabel: "Reserve Your Seat",
  whatsappMessage:
    "Hello Otofe Grill, I’m interested in reserving a seat for your upcoming event. Please send me the details, availability, and requirements.",
  image: "/images/placeholders/event-grill-night.jpg",
  imageAlt: "Guests enjoying premium grills at an Otofe Grill Night experience",
};

