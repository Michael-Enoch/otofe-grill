import type { SyntheticEvent } from "react";

const fallbackSvg = `
<svg width="900" height="1100" viewBox="0 0 900 1100" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Otofe Grill image coming soon">
  <rect width="900" height="1100" fill="#12100E"/>
  <circle cx="450" cy="430" r="160" fill="none" stroke="#C58B42" stroke-width="3" opacity=".55"/>
  <path d="M340 450h220M365 390c30-52 55-72 85-98 30 26 55 46 85 98M390 500c38 28 82 28 120 0" fill="none" stroke="#C58B42" stroke-width="10" stroke-linecap="round"/>
  <path d="M415 310c-18-44 25-68 5-112 64 40 28 78 50 112" fill="none" stroke="#B94E26" stroke-width="12" stroke-linecap="round"/>
  <text x="450" y="690" text-anchor="middle" fill="#F7EFE4" font-family="Georgia,serif" font-size="54">Otofe Grill</text>
  <text x="450" y="750" text-anchor="middle" fill="#C58B42" font-family="Arial,sans-serif" font-size="20" letter-spacing="7">IMAGE COMING SOON</text>
</svg>`;

const FALLBACK_IMAGE = `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(fallbackSvg)}`;

export function imageUrl(src: string, params = ""): string {
  if (!src || src.startsWith("data:") || src.startsWith("/")) return src || FALLBACK_IMAGE;
  if (!params) return src;
  return `${src}${src.includes("?") ? "&" : "?"}${params}`;
}

export function handleImageError(event: SyntheticEvent<HTMLImageElement>) {
  const image = event.currentTarget;
  image.onerror = null;
  image.src = FALLBACK_IMAGE;
}

export function handleHeroImageError(event: SyntheticEvent<HTMLImageElement>) {
  const image = event.currentTarget;
  image.onerror = null;
  image.style.display = "none";
}
