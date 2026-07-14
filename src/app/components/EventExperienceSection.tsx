import { motion } from "motion/react";
import { CalendarDays, Clock3, Flame, MapPin, MessageCircle } from "lucide-react";
import { WA } from "../config";
import { UPCOMING_GRILL_EVENT } from "../data/eventConfig";
import { handleImageError, imageUrl } from "../lib/images";
import { ContactAction } from "./ContactAction";
import { EventCountdown } from "./EventCountdown";

const EVENT_DETAILS = [
  { icon: CalendarDays, label: "Date", value: UPCOMING_GRILL_EVENT.dateLabel },
  { icon: Clock3, label: "Time", value: UPCOMING_GRILL_EVENT.time },
  { icon: MapPin, label: "Location", value: UPCOMING_GRILL_EVENT.location },
] as const;

export function EventExperienceSection() {
  const whatsappHref = WA.event(UPCOMING_GRILL_EVENT.whatsappMessage);

  return (
    <section className="relative overflow-hidden border-y border-[#C58B42]/40 bg-[#0F0D0B] text-[#F7EFE4]" aria-labelledby="upcoming-event-heading">
      <img
        src={imageUrl(UPCOMING_GRILL_EVENT.image)}
        alt={UPCOMING_GRILL_EVENT.imageAlt}
        className="absolute inset-0 h-full w-full object-cover opacity-20"
        loading="lazy"
        onError={handleImageError}
      />
      <div className="absolute inset-0 bg-[#0F0D0B]/70" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-4 py-18 sm:px-6 md:py-24 lg:px-8">
        <div className="flex items-center gap-5 border-b border-[#C58B42]/65 pb-4">
          <span className="text-[10px] uppercase tracking-[0.28em] text-[#D7A45E] sm:text-xs">Upcoming Grill Experience</span>
          <span className="h-px flex-1 bg-[#C58B42]/35" aria-hidden="true" />
        </div>

        <div className="grid gap-14 pt-10 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16 lg:pt-14">
          <motion.div initial={{ opacity: 0, x: -18 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <h2 id="upcoming-event-heading" className="text-5xl leading-[1.02] sm:text-6xl lg:text-6xl xl:whitespace-nowrap xl:text-[4rem] 2xl:text-7xl">{UPCOMING_GRILL_EVENT.title}</h2>
            <div className="mt-5 h-1 w-16 bg-[#C58B42]" aria-hidden="true" />
            <p className="mt-7 max-w-xl text-sm leading-7 text-[#D1C5B7] sm:text-base sm:leading-8">{UPCOMING_GRILL_EVENT.description}</p>

            <dl className="mt-8 max-w-lg divide-y divide-[#C58B42]/35 border-y border-[#C58B42]/35">
              {EVENT_DETAILS.map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex min-h-14 items-center gap-4 py-3">
                  <Icon size={19} className="shrink-0 text-[#D7A45E]" aria-hidden="true" />
                  <dt className="sr-only">{label}</dt>
                  <dd className="text-sm text-[#E3D9CE] sm:text-base">{value}</dd>
                </div>
              ))}
            </dl>

            <ContactAction href={whatsappHref} className="mt-8 flex min-h-14 w-full max-w-xs items-center justify-center gap-2 bg-[#C58B42] px-6 py-4 text-xs uppercase tracking-[0.13em] text-[#12100E] transition-colors hover:bg-[#D7A45E]">
              <MessageCircle size={17} aria-hidden="true" /> {UPCOMING_GRILL_EVENT.ctaLabel}
            </ContactAction>
            <p className="mt-5 max-w-lg text-xs leading-6 text-[#8F8072]">Pre-booking required · Perfect for food lovers, couples, friends, and private groups.</p>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 18 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="flex flex-col justify-center border-t border-[#C58B42]/35 pt-10 lg:border-l lg:border-t-0 lg:pl-16 lg:pt-0">
            <EventCountdown eventDate={UPCOMING_GRILL_EVENT.eventDate} status={UPCOMING_GRILL_EVENT.status} />
            <div className="mt-8 flex items-center justify-center gap-5 text-[#C58B42]" aria-hidden="true">
              <span className="h-px w-20 bg-[#C58B42]/55" />
              <Flame size={20} />
              <span className="h-px w-20 bg-[#C58B42]/55" />
            </div>
            <p className="mt-5 text-center text-xs uppercase tracking-[0.16em] text-[#8F8072]">Premium grills · Music · Unforgettable vibes</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
