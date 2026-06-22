# Otofe Grill Website Concept

A frontend-only website demo for **Otofe Kitchen BBQ & Grill**. It presents the supplied grill menu, an upcoming-event countdown, event-video placeholders, catering and private-party experiences, Saved Items, a persistent Order Tray, and WhatsApp/email enquiry flows.

## Technology

- Vite 8
- React 18
- **TypeScript**
- Tailwind CSS 4
- React Router hash routing
- Motion for restrained interface animation

## Install and Run

Use npm for this project.

```bash
npm install
npm run dev
```

Production checks:

```bash
npm run typecheck
npm run build
npm run preview
npm audit
```

## Business Configuration

Copy `.env.example` to `.env` and add the public business details:

```bash
VITE_BUSINESS_NAME="Otofe Grill"
VITE_BUSINESS_FULL_NAME="Otofe Kitchen BBQ & Grill"
VITE_BUSINESS_WHATSAPP="2348012345678"
VITE_BUSINESS_EMAIL="hello@example.com"
VITE_BUSINESS_LOCATION="City, State, Nigeria"
VITE_BUSINESS_INSTAGRAM="https://www.instagram.com/your_handle/"
```

- WhatsApp must use international digits only, without `+`, spaces, or punctuation.
- WhatsApp messages are URL encoded by the application.
- Email actions use a configured `mailto:` link.
- Missing WhatsApp or email values produce visibly disabled contact actions rather than unsafe placeholder destinations.
- `.env` files are ignored by Git; do not commit private or production-only values.

## Menu and Images

The six supplied menu items live in `src/app/data/products.ts`. Category, price, description, includes, badge, tags, flags, image paths, and item-specific WhatsApp copy are kept in typed local data so a future data source can replace the catalog without rewriting the UI.

Menu and availability details must be confirmed with the client before launch. Catering, event, and private-party pricing is intentionally handled as a quote request.

Product image fields point to optimized local demo photography in `public/images/placeholders/`. Replace these files with client-approved photography before launch; the application still retains a branded fallback for unavailable media.

Required final media includes:

- Hero, category, catering, private-party, and About imagery
- Grill Night event imagery and event-video thumbnails
- Solo, Odogwu, Faaji, Couple’s, chicken, and tilapia/croaker menu images
- Optional hover/alternate images for each menu item

## Events and Experiences

The upcoming event is configured in `src/app/data/eventConfig.ts`. Its date is a demo placeholder and must be replaced with confirmed event information before launch. The countdown safely supports `upcoming`, `coming-soon`, and `ended` states.

Event highlight entries live in `src/app/data/eventVideos.ts`. Blank `videoUrl` fields intentionally show “Video coming soon”; add only client-approved public YouTube, Instagram, TikTok, or hosted-video links. External video links open safely in a new tab.

Do not copy images from Instagram unless the client owns them and explicitly supplies or licenses them.

## Routes and Deployment

Canonical routes use hash routing and work on static hosts without server rewrite rules:

- `/#/`
- `/#/menu`
- `/#/menu/bbq-platters`
- `/#/menu-item/solo-platter`
- `/#/about`

Legacy `/#/shop/...` and `/#/product/:id` links redirect to canonical menu routes.

For Vercel, Netlify, or another static host:

- Build command: `npm run build`
- Output directory: `dist`
- Use a Node version supported by Vite 8 and the `package.json` engines field
- Add the `VITE_BUSINESS_*` variables in the hosting dashboard

## Admin Dashboard Decision

An admin dashboard is **not required for this version**. A six-item static catalog with WhatsApp pre-ordering is sufficient for a client-ready first concept and avoids unnecessary database, authentication, backend, and security overhead.

A future dashboard becomes justified if staff need to update menu items, prices, daily availability, upcoming events, countdown dates, catering packages, gallery/video highlights, enquiries, or event bookings frequently without editing code. That dashboard could manage catalog content, availability, event schedules, packages, media uploads, enquiry status, booking details, and staff permissions.

The current version keeps the following local and static:

- Menu and category data
- Homepage and About content
- Placeholder testimonial content
- Upcoming-event and event-video data
- Image paths
- Public business configuration
- Browser-local Order Tray and Saved Items

The existing service boundary in `src/app/services/productService.ts` is the intended integration point for a future API, Supabase project, or CMS. No database schema, private keys, login, payment flow, or admin code is included now.

## Launch Checklist

- Real WhatsApp Business number
- Real email address
- Confirmed menu prices and availability
- Licensed food photography
- Final business location
- Instagram URL
- Domain name
- Approved testimonials and final business copy
