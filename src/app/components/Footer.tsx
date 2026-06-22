import { Instagram, Mail, MapPin, MessageCircle } from "lucide-react";
import { useNavigate } from "react-router";
import { BUSINESS, WA } from "../config";
import { ContactAction } from "./ContactAction";

const FOOTER_LINKS = [
  { label: "Menu", to: "/menu" },
  { label: "BBQ Platters", to: "/menu/bbq-platters" },
  { label: "Grilled Fish", to: "/menu/grilled-fish" },
  { label: "Grilled Chicken", to: "/menu/grilled-chicken" },
  { label: "Catering & Events", to: "/menu/catering-events" },
  { label: "About", to: "/about" },
] as const;

export function Footer() {
  const navigate = useNavigate();
  const emailHref = BUSINESS.emailLink("Otofe Grill enquiry", "Hello Otofe Grill, I’d like to make an enquiry.");

  return (
    <footer id="contact" className="border-t border-[#C58B42]/40 bg-[#0D0C0A] text-[#F7EFE4]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-18 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-5">
            <h2 className="text-3xl leading-tight sm:text-4xl" style={{ fontFamily: "var(--font-display)" }}>
              Otofe Kitchen<br /><span className="text-[#D7A45E]">BBQ & Grill</span>
            </h2>
            <div className="my-5 h-px w-40 bg-[#C58B42]" aria-hidden="true" />
            <p className="max-w-sm text-sm leading-relaxed text-[#A79788]">{BUSINESS.tagline}</p>
            {BUSINESS.location ? (
              <address className="mt-5 flex items-start gap-2 text-sm not-italic text-[#A79788]">
                <MapPin size={16} className="mt-0.5 shrink-0 text-[#C58B42]" aria-hidden="true" /> {BUSINESS.location}
              </address>
            ) : null}
            <div className="mt-6 flex gap-2">
              <ContactAction href={WA.general()} label={`Chat with ${BUSINESS.name} on WhatsApp`} className="flex h-11 w-11 items-center justify-center border border-[#C58B42]/35 text-[#D7A45E] transition-colors hover:border-[#D7A45E] hover:bg-[#D7A45E] hover:text-[#12100E]"><MessageCircle size={18} aria-hidden="true" /></ContactAction>
              <ContactAction href={emailHref} label={`Email ${BUSINESS.name}`} className="flex h-11 w-11 items-center justify-center border border-[#C58B42]/35 text-[#D7A45E] transition-colors hover:border-[#D7A45E] hover:bg-[#D7A45E] hover:text-[#12100E]"><Mail size={18} aria-hidden="true" /></ContactAction>
              {BUSINESS.instagramUrl ? <ContactAction href={BUSINESS.instagramUrl} label={`Follow ${BUSINESS.name} on Instagram`} className="flex h-11 w-11 items-center justify-center border border-[#C58B42]/35 text-[#D7A45E] transition-colors hover:border-[#D7A45E] hover:bg-[#D7A45E] hover:text-[#12100E]"><Instagram size={18} aria-hidden="true" /></ContactAction> : null}
            </div>
          </div>

          <div className="md:col-span-3 md:border-l md:border-[#C58B42]/25 md:pl-8">
            <h3 className="mb-5 text-[10px] uppercase tracking-[0.2em] text-[#D7A45E]">Explore</h3>
            <nav aria-label="Footer navigation"><ul className="space-y-3">{FOOTER_LINKS.map((link) => <li key={link.label}><button onClick={() => navigate(link.to)} className="cursor-pointer text-sm text-[#A79788] transition-colors hover:text-[#F7EFE4]">{link.label}</button></li>)}</ul></nav>
          </div>

          <div className="md:col-span-4">
            <h3 className="mb-5 text-[10px] uppercase tracking-[0.2em] text-[#D7A45E]">Pre-orders & Enquiries</h3>
            <p className="mb-5 text-sm leading-relaxed text-[#A79788]">Pre-order a menu item or ask about catering, events, and private BBQ experiences.</p>
            <div className="space-y-3">
              <ContactAction href={WA.catering()} className="flex min-h-12 w-full items-center justify-center gap-2 bg-[#C58B42] px-5 py-3 text-xs uppercase tracking-[0.14em] text-[#12100E] transition-colors hover:bg-[#D7A45E]"><MessageCircle size={15} aria-hidden="true" /> Book Catering</ContactAction>
              <ContactAction href={emailHref} className="flex min-h-12 w-full items-center justify-center gap-2 border border-[#C58B42]/45 px-5 py-3 text-xs uppercase tracking-[0.14em] text-[#D7A45E] transition-colors hover:border-[#D7A45E] hover:text-[#F7EFE4]"><Mail size={15} aria-hidden="true" /> Email Otofe Grill</ContactAction>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-[#C58B42]/25 pt-6 text-[11px] text-[#6F6258] sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {BUSINESS.fullName}. All rights reserved.</p>
          <p>Premium grills. Unforgettable experiences.</p>
        </div>
      </div>
    </footer>
  );
}
