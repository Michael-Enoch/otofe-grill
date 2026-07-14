import { motion } from "motion/react";
import { Check, Flame, Mail, MessageCircle, PartyPopper, Sparkles, Users, Utensils } from "lucide-react";
import { useNavigate } from "react-router";
import { BUSINESS, WA } from "../../config";
import { SITE_MEDIA } from "../../data/media";
import { handleImageError, imageUrl } from "../../lib/images";
import { useDocumentTitle } from "../../hooks/useDocumentTitle";
import { ContactAction } from "../ContactAction";

const EXPERIENCES = [
  { icon: <Utensils size={24} aria-hidden="true" />, title: "Luxury BBQ Platters", text: "Generous combinations of grilled fish, chicken, sides, and signature sauce." },
  { icon: <Flame size={24} aria-hidden="true" />, title: "Freshly Grilled", text: "Tilapia, croaker, catfish, and chicken prepared for rich fire-kissed flavour." },
  { icon: <Users size={24} aria-hidden="true" />, title: "Catering & Events", text: "BBQ experiences for birthdays, corporate gatherings, family occasions, and events." },
  { icon: <PartyPopper size={24} aria-hidden="true" />, title: "Private Parties", text: "Intimate grill setups planned around your celebration and guest count." },
] as const;

const PROCESS = [
  { number: "01", title: "Choose the Experience", text: "Browse the menu or tell us about your catering or private-party plans." },
  { number: "02", title: "Share the Details", text: "Send your preferred items, date, guest count, and any event requirements." },
  { number: "03", title: "Confirm Your Order", text: "Otofe Grill confirms availability, pricing, preparation time, and payment details." },
  { number: "04", title: "Enjoy the Grill", text: "Your food or event experience is freshly prepared for the moment." },
] as const;

export function AboutPage() {
  const navigate = useNavigate();
  useDocumentTitle("About");
  const emailHref = BUSINESS.emailLink("Otofe Grill enquiry", "Hello Otofe Grill, I’d like to make an enquiry.");

  return (
    <div className="min-h-screen bg-background pt-16 md:pt-20">
      <section className="relative flex min-h-130 items-center overflow-hidden bg-[#12100E] text-[#F7EFE4] md:min-h-155">
        <img src={imageUrl(SITE_MEDIA.about.src)} alt={SITE_MEDIA.about.alt} className="absolute inset-0 h-full w-full object-cover" onError={handleImageError} />
        <div className="absolute inset-0 bg-linear-to-r from-[#12100E]/95 via-[#12100E]/75 to-[#12100E]/35" aria-hidden="true" />
        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl">
            <p className="mb-5 text-[10px] uppercase tracking-[0.22em] text-[#D7A45E]">The Otofe Grill Experience</p>
            <h1 className="text-[2.65rem] leading-[1.05] min-[360px]:text-5xl sm:text-6xl md:text-7xl">Premium Grills, Crafted for Unforgettable Moments</h1>
            <p className="mt-6 max-w-2xl text-sm leading-7 text-[#C6B9AC] sm:text-base">{BUSINESS.fullName} brings luxury BBQ platters, grilled fish, chicken, catering, events, and private-party experiences together around one warm table.</p>
          </motion.div>
        </div>
      </section>

      <section className="py-18 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 md:grid-cols-2 md:items-center lg:gap-20 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <p className="text-[10px] uppercase tracking-[0.22em] text-[#9C6D35]">About Otofe Grill</p>
            <h2 className="mt-4 text-4xl leading-tight md:text-5xl">Where Good Food Becomes a Shared Experience</h2>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="space-y-4 text-sm leading-7 text-muted-foreground">
            <p>Otofe Grill is positioned around premium grills and thoughtful hospitality. The menu combines seafood, chicken, classic sides, and signature sauce in formats designed for individuals, couples, families, and groups.</p>
            <p>Beyond pre-orders, Otofe Grill creates BBQ experiences for celebrations, hangouts, events, corporate gatherings, and private parties.</p>
            <p>Every enquiry is handled directly so availability, preparation time, guest requirements, and final pricing can be confirmed clearly before the experience begins.</p>
          </motion.div>
        </div>
      </section>

      <section className="bg-[#12100E] py-18 text-[#F7EFE4] md:py-24" aria-labelledby="offerings-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center"><Sparkles className="mx-auto text-[#D7A45E]" size={22} /><h2 id="offerings-heading" className="mt-4 text-4xl md:text-5xl">Made for the Way You Gather</h2></div>
          <div className="mt-12 grid gap-px bg-[#C58B42]/25 sm:grid-cols-2 lg:grid-cols-4">
            {EXPERIENCES.map((experience, index) => (
              <motion.article key={experience.title} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.07 }} className="bg-[#12100E] p-7 sm:p-8">
                <div className="text-[#D7A45E]">{experience.icon}</div>
                <h3 className="mt-5 text-2xl">{experience.title}</h3>
                <p className="mt-3 text-sm leading-6 text-[#A79788]">{experience.text}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-18 md:py-24" aria-labelledby="process-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center"><p className="text-[10px] uppercase tracking-[0.22em] text-[#9C6D35]">Simple, Direct, Personal</p><h2 id="process-heading" className="mt-4 text-4xl md:text-5xl">How Pre-orders & Enquiries Work</h2></div>
          <div className="mt-12 grid gap-6 md:grid-cols-4">
            {PROCESS.map((step, index) => (
              <motion.article key={step.number} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.07 }} className="border-t border-[#C58B42] pt-5">
                <span className="text-4xl text-[#C58B42]/45" style={{ fontFamily: "var(--font-display)" }}>{step.number}</span>
                <h3 className="mt-4 text-xl">{step.title}</h3>
                <p className="mt-3 text-sm leading-6 text-muted-foreground">{step.text}</p>
              </motion.article>
            ))}
          </div>
          <div className="mx-auto mt-12 max-w-2xl border border-border bg-[#EFE1CF] p-6 sm:p-8">
            <p className="flex items-start gap-3 text-sm leading-6 text-muted-foreground"><Check size={18} className="mt-0.5 shrink-0 text-[#9C6D35]" /> Menu prices shown on this demo should be reconfirmed with Otofe Grill before production launch. Catering and private-party experiences are quoted based on the event details.</p>
          </div>
        </div>
      </section>

      <section className="bg-[#17130F] px-4 py-18 text-center text-[#F7EFE4] md:py-24">
        <h2 className="mx-auto max-w-3xl text-4xl leading-tight md:text-5xl">Pre-order Today and Enjoy the Ultimate BBQ Experience</h2>
        <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-[#A79788]">Browse the current menu or contact Otofe Grill about catering, events, and private parties.</p>
        <div className="mx-auto mt-8 flex max-w-xl flex-col gap-3 sm:flex-row">
          <button onClick={() => navigate("/menu")} className="min-h-14 flex-1 cursor-pointer bg-[#C58B42] px-6 py-4 text-xs uppercase tracking-[0.14em] text-[#12100E] hover:bg-[#D7A45E]">View Menu</button>
          <ContactAction href={WA.general()} className="flex min-h-14 flex-1 items-center justify-center gap-2 border border-[#C58B42] px-6 py-4 text-xs uppercase tracking-[0.14em] text-[#D7A45E] hover:bg-[#C58B42] hover:text-[#12100E]"><MessageCircle size={16} /> WhatsApp</ContactAction>
          <ContactAction href={emailHref} className="flex min-h-14 flex-1 items-center justify-center gap-2 border border-[#C58B42] px-6 py-4 text-xs uppercase tracking-[0.14em] text-[#D7A45E] hover:bg-[#C58B42] hover:text-[#12100E]"><Mail size={16} /> Email</ContactAction>
        </div>
      </section>
    </div>
  );
}
