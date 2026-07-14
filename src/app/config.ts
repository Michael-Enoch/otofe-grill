import type { MenuItem } from "./data/types";

function envString(key: string, fallback = "") {
  const value = import.meta.env[key];
  return typeof value === "string" && value.trim() ? value.trim() : fallback;
}

function sanitizeWhatsApp(value: string) {
  return value.replace(/\D/g, "");
}

export function formatPrice(value: number) {
  return new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0,
  }).format(value);
}

export interface BusinessDayHours {
  readonly label: string;
  readonly open: string;
  readonly close: string;
  readonly closed?: boolean;
}

const whatsappNumber = sanitizeWhatsApp(envString("VITE_BUSINESS_WHATSAPP", "2348032550680"));
const businessEmail = envString("VITE_BUSINESS_EMAIL", "westcottintl@gmail.com");
const instagramUrl = envString("VITE_BUSINESS_INSTAGRAM");

export const BUSINESS_HOURS = {
  timeZone: envString("VITE_BUSINESS_TIMEZONE", "Africa/Lagos"),
  weekly: [
    { label: "Sunday", open: "12:00", close: "21:00" },
    { label: "Monday", open: "11:00", close: "22:00" },
    { label: "Tuesday", open: "11:00", close: "22:00" },
    { label: "Wednesday", open: "11:00", close: "22:00" },
    { label: "Thursday", open: "11:00", close: "22:00" },
    { label: "Friday", open: "11:00", close: "23:00" },
    { label: "Saturday", open: "11:00", close: "23:00" },
  ] satisfies readonly BusinessDayHours[],
};

export const BUSINESS = {
  name: envString("VITE_BUSINESS_NAME", "Otofe Grill"),
  fullName: envString("VITE_BUSINESS_FULL_NAME", "Otofe Kitchen BBQ & Grill"),
  tagline: "Where premium grills meet unforgettable experiences.",
  location: envString("VITE_BUSINESS_LOCATION"),
  whatsappNumber,
  email: businessEmail,
  instagramUrl,
  get instagramLabel() {
    if (!this.instagramUrl) return "";
    return this.instagramUrl.replace(/^https?:\/\/(www\.)?instagram\.com\//i, "@").replace(/\/$/, "");
  },
  whatsappLink(message: string): string | null {
    if (!this.whatsappNumber) return null;
    return `https://wa.me/${this.whatsappNumber}?text=${encodeURIComponent(message)}`;
  },
  emailLink(subject: string, body = ""): string | null {
    if (!this.email) return null;
    const params = new URLSearchParams({ subject, body });
    return `mailto:${this.email}?${params.toString()}`;
  },
};

export function buildCartMessage(lines: string, total: number, instructions = "") {
  const note = instructions.trim();
  const noteSection = note ? `\n\nSpecial instructions:\n${note}` : "";
  return `Hello Otofe Grill, I'd like to place a pre-order for the following items:\n\n${lines}\n\nEstimated menu subtotal: ${formatPrice(total)}${noteSection}\n\nPlease confirm availability, total cost, and preparation time.`;
}

export const WA = {
  general: () => BUSINESS.whatsappLink("Hello Otofe Grill, I'd like to make an enquiry."),
  item: (item: MenuItem) => BUSINESS.whatsappLink(item.whatsappMessage),
  cart: (lines: string, total: number, instructions = "") =>
    BUSINESS.whatsappLink(buildCartMessage(lines, total, instructions)),
  catering: () =>
    BUSINESS.whatsappLink(
      "Hello Otofe Grill, I'd like to book BBQ catering/private grill service for an event. Please send me your packages, pricing, availability, and requirements."
    ),
  privateParty: () =>
    BUSINESS.whatsappLink(
      "Hello Otofe Grill, I'd like to plan a private BBQ experience. Please send me details about packages, pricing, and availability."
    ),
  event: (message: string) => BUSINESS.whatsappLink(message),
};
