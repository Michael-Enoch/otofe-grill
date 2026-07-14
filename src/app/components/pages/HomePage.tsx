import { motion } from "motion/react";
import {
  ArrowRight,
  BriefcaseBusiness,
  CalendarDays,
  ChefHat,
  Clock3,
  Flame,
  Mail,
  MessageCircle,
  PartyPopper,
  ShieldCheck,
  Sparkles,
  Users,
  Utensils,
} from "lucide-react";
import { useNavigate } from "react-router";
import { BUSINESS, WA } from "../../config";
import { HOME_CATEGORY_PANELS, SERVING_GUIDE, SITE_MEDIA } from "../../data/media";
import { getCategorySlug, getFeaturedMenuItems } from "../../services/productService";
import { ContactAction } from "../ContactAction";
import { EventExperienceSection } from "../EventExperienceSection";
import { EventVideoGallery } from "../EventVideoGallery";
import { FAQSection } from "../FAQSection";
import { GroupOrderPlanner } from "../GroupOrderPlanner";
import { MenuItemCard } from "../ProductCard";
import { ProductGrid } from "../ProductGrid";
import { ProgressiveImage } from "../ProgressiveImage";
import { TestimonialsCarousel } from "../TestimonialsCarousel";

const TRUST_ITEMS = [
  {
    icon: <Flame size={26} aria-hidden="true" />,
    title: "Freshly Grilled",
    text: "Prepared for bold, smoky flavour and a memorable finish.",
  },
  {
    icon: <ShieldCheck size={26} aria-hidden="true" />,
    title: "Premium Ingredients",
    text: "Thoughtful combinations of grills, sides, and signature sauce.",
  },
  {
    icon: <Users size={26} aria-hidden="true" />,
    title: "Made for Gatherings",
    text: "Platters and experiences designed to bring people together.",
  },
  {
    icon: <MessageCircle size={26} aria-hidden="true" />,
    title: "WhatsApp Pre-orders",
    text: "A direct way to confirm availability, timing, and order details.",
  },
] as const;

const EVENT_TYPES = [
  { icon: <ChefHat size={20} aria-hidden="true" />, label: "Catering" },
  { icon: <CalendarDays size={20} aria-hidden="true" />, label: "Events" },
  { icon: <BriefcaseBusiness size={20} aria-hidden="true" />, label: "Corporate Gatherings" },
  { icon: <Users size={20} aria-hidden="true" />, label: "Family Occasions" },
] as const;

export function HomePage() {
  const navigate = useNavigate();
  const featuredItems = getFeaturedMenuItems(4);
  const emailHref = BUSINESS.emailLink(
    "Otofe Grill enquiry",
    "Hello Otofe Grill, I'd like to enquire about your menu or catering services."
  );

  return (
    <div className="bg-background">
      <section
        className="relative flex min-h-[700px] items-center overflow-hidden bg-[#12100E] pt-16 text-[#F7EFE4] md:min-h-[760px] md:pt-20"
        aria-label="Otofe Grill introduction"
      >
        <ProgressiveImage
          src={SITE_MEDIA.hero.src}
          alt={SITE_MEDIA.hero.alt}
          wrapperClassName="absolute inset-0"
          imageClassName="object-cover"
          decoding="async"
        />
        <div
          className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(18,16,14,0.28)_0%,rgba(18,16,14,0.78)_75%)]"
          aria-hidden="true"
        />
        <div className="relative z-10 mx-auto w-full max-w-6xl px-4 py-16 text-center sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          >
            <h1 className="mx-auto max-w-5xl text-5xl leading-[1.02] sm:text-6xl md:text-7xl lg:text-8xl">
              Where Premium Grills Meet Unforgettable{" "}
              <span className="text-[#D7A45E]">Experiences</span>
            </h1>
            <p className="mx-auto mt-7 max-w-2xl text-sm leading-7 text-[#D1C5B7] sm:text-base">
              Luxury BBQ platters, grilled tilapia, catfish, chicken, catering, events, and private
              parties - crafted for unforgettable moments.
            </p>
            <div className="mx-auto mt-9 flex max-w-xl flex-col justify-center gap-3 sm:flex-row">
              <ContactAction
                href={WA.general()}
                className="flex min-h-14 flex-1 items-center justify-center gap-2 bg-[#C58B42] px-7 py-4 text-xs uppercase tracking-[0.13em] text-[#12100E] transition-colors hover:bg-[#D7A45E] focus-visible:outline-2 focus-visible:outline-[#D7A45E]"
              >
                <MessageCircle size={17} aria-hidden="true" /> Pre-order on WhatsApp
              </ContactAction>
              <button
                type="button"
                onClick={() => navigate("/menu")}
                className="min-h-14 flex-1 cursor-pointer border border-[#C58B42] px-7 py-4 text-xs uppercase tracking-[0.13em] text-[#D7A45E] transition-colors hover:bg-[#C58B42] hover:text-[#12100E] focus-visible:outline-2 focus-visible:outline-[#D7A45E]"
              >
                View Menu
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      <section aria-label="Featured menu categories" className="border-y border-[#C58B42]/50 bg-[#12100E]">
        <div className="grid md:grid-cols-3">
          {HOME_CATEGORY_PANELS.map((panel, index) => (
            <motion.button
              key={panel.category}
              type="button"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              onClick={() => navigate(`/menu/${getCategorySlug(panel.category)}`)}
              className="group relative aspect-[16/8.5] cursor-pointer overflow-hidden border-[#C58B42]/50 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#D7A45E] md:aspect-[4/3] md:border-r md:last:border-r-0"
              aria-label={`Browse ${panel.title}`}
            >
              <ProgressiveImage
                src={panel.image.src}
                alt={panel.image.alt}
                wrapperClassName="absolute inset-0"
                imageClassName="object-cover transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#12100E]/90 via-[#12100E]/20 to-transparent"
                aria-hidden="true"
              />
              <span className="absolute inset-x-0 bottom-0 flex items-center justify-between p-5 text-2xl text-[#F7EFE4] sm:p-7 sm:text-3xl">
                <span className="font-display">{panel.title}</span>
                <ArrowRight
                  className="text-[#D7A45E] transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </span>
            </motion.button>
          ))}
        </div>
      </section>

      <section className="bg-[#F7EFE4] py-18 md:py-24" aria-labelledby="signature-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-10 text-center"
          >
            <h2 id="signature-heading" className="text-4xl sm:text-5xl md:text-6xl">
              Signature Grills
            </h2>
            <p className="mt-3 text-sm text-muted-foreground sm:text-base">
              Pre-order today and enjoy the ultimate BBQ experience.
            </p>
            <div className="mx-auto mt-5 h-px w-16 bg-[#C58B42]" aria-hidden="true" />
          </motion.div>
          <ProductGrid>
            {featuredItems.map((menuItem) => (
              <MenuItemCard
                key={menuItem.id}
                menuItem={menuItem}
                onViewDetails={(slug) => navigate(`/menu-item/${slug}`)}
              />
            ))}
          </ProductGrid>
          <div className="mt-9 text-center">
            <button
              type="button"
              onClick={() => navigate("/menu")}
              className="inline-flex min-h-12 cursor-pointer items-center gap-2 border border-[#15120F] px-7 py-3 text-xs uppercase tracking-[0.15em] transition-colors hover:bg-[#15120F] hover:text-[#F7EFE4] focus-visible:outline-2 focus-visible:outline-[#C58B42]"
            >
              View Full Menu <ArrowRight size={15} aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      <GroupOrderPlanner />

      <EventExperienceSection />

      <section
        className="border-y border-[#C58B42]/35 bg-[#12100E] py-16 text-[#F7EFE4] md:py-20"
        aria-labelledby="serving-heading"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 id="serving-heading" className="text-center text-4xl md:text-5xl">
            Serving Guide
          </h2>
          <div className="mx-auto mt-4 h-px w-16 bg-[#C58B42]" aria-hidden="true" />
          <div className="mt-10 grid grid-cols-1 border-[#C58B42]/25 sm:grid-cols-2 lg:grid-cols-5">
            {SERVING_GUIDE.map((guide, index) => (
              <div
                key={guide.title}
                className={`px-5 py-5 text-center ${
                  index ? "border-t border-[#C58B42]/25 sm:border-l sm:border-t-0" : ""
                } ${index === 2 ? "sm:border-l-0 lg:border-l" : ""}`}
              >
                <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center text-[#D7A45E]">
                  <Users size={25} aria-hidden="true" />
                </div>
                <h3 className="text-lg">{guide.title}</h3>
                <p className="mt-1 text-sm text-[#A79788]">{guide.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#12100E] text-[#F7EFE4]" aria-labelledby="catering-heading">
        <div className="grid lg:grid-cols-[0.86fr_1.14fr]">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col justify-center px-5 py-16 sm:px-10 lg:px-16 xl:px-20"
          >
            <p className="mb-5 text-[10px] uppercase tracking-[0.22em] text-[#D7A45E]">
              Catering & Events
            </p>
            <h2 id="catering-heading" className="max-w-2xl text-4xl leading-tight sm:text-5xl xl:text-6xl">
              Bring the Grill Experience to Your Event
            </h2>
            <p className="mt-6 max-w-xl text-sm leading-7 text-[#A79788]">
              From birthdays and hangouts to private parties and corporate gatherings, Otofe Grill
              brings premium BBQ platters, grilled fish, chicken, and unforgettable flavour to your
              special moments.
            </p>
            <ContactAction
              href={WA.catering()}
              className="mt-8 flex min-h-13 w-full max-w-xs items-center justify-center gap-2 bg-[#C58B42] px-6 py-4 text-xs uppercase tracking-[0.14em] text-[#12100E] transition-colors hover:bg-[#D7A45E] focus-visible:outline-2 focus-visible:outline-[#D7A45E]"
            >
              <MessageCircle size={16} aria-hidden="true" /> Book Catering on WhatsApp
            </ContactAction>
            <div className="mt-8 grid grid-cols-2 gap-4 border-t border-[#C58B42]/35 pt-7 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
              {EVENT_TYPES.map((type) => (
                <div key={type.label} className="text-[#D7A45E]">
                  {type.icon}
                  <p className="mt-2 text-xs leading-snug text-[#BDB0A3]">{type.label}</p>
                </div>
              ))}
            </div>
          </motion.div>
          <div className="min-h-[360px] overflow-hidden bg-[#1B1814] lg:min-h-[680px]">
            <ProgressiveImage
              src={SITE_MEDIA.catering.src}
              alt={SITE_MEDIA.catering.alt}
              wrapperClassName="min-h-[360px] lg:min-h-[680px]"
              imageClassName="min-h-[360px] object-cover lg:min-h-[680px]"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      <section className="bg-[#12100E] text-[#F7EFE4]" aria-labelledby="party-heading">
        <div className="grid lg:grid-cols-2">
          <div className="min-h-[360px] overflow-hidden bg-[#1B1814] lg:min-h-[580px]">
            <ProgressiveImage
              src={SITE_MEDIA.privateParty.src}
              alt={SITE_MEDIA.privateParty.alt}
              wrapperClassName="min-h-[360px] lg:min-h-[580px]"
              imageClassName="min-h-[360px] object-cover lg:min-h-[580px]"
              loading="lazy"
            />
          </div>
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col justify-center border-t border-[#C58B42]/35 px-5 py-16 sm:px-10 lg:border-l lg:border-t-0 lg:px-16 xl:px-20"
          >
            <p className="mb-5 text-[10px] uppercase tracking-[0.22em] text-[#D7A45E]">
              Private Parties
            </p>
            <h2 id="party-heading" className="max-w-xl text-4xl leading-tight sm:text-5xl xl:text-6xl">
              Plan a Private BBQ Experience
            </h2>
            <p className="mt-6 max-w-lg text-sm leading-7 text-[#A79788]">
              Create an intimate grill experience for hangouts, celebrations, and unforgettable
              private parties.
            </p>
            <ContactAction
              href={WA.privateParty()}
              className="mt-8 flex min-h-13 w-full max-w-sm items-center justify-center gap-2 bg-[#C58B42] px-6 py-4 text-xs uppercase tracking-[0.14em] text-[#12100E] transition-colors hover:bg-[#D7A45E] focus-visible:outline-2 focus-visible:outline-[#D7A45E]"
            >
              <PartyPopper size={16} aria-hidden="true" /> Plan a Private BBQ Experience
            </ContactAction>
          </motion.div>
        </div>
      </section>

      <EventVideoGallery />

      <section className="bg-[#F7EFE4] py-18 md:py-24" aria-labelledby="experience-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 id="experience-heading" className="text-center text-4xl md:text-5xl">
            The Otofe <span className="text-[#9C6D35]">Grill</span> Experience
          </h2>
          <div className="mt-11 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0">
            {TRUST_ITEMS.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.07 }}
                className="px-6 text-center lg:border-l lg:border-border lg:first:border-l-0"
              >
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center text-[#B47A38]">
                  {item.icon}
                </div>
                <h3 className="text-xl">{item.title}</h3>
                <p className="mt-3 text-sm leading-6 text-muted-foreground">{item.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <TestimonialsCarousel />

      <FAQSection />

      <section
        className="relative overflow-hidden bg-[#17130F] py-20 text-[#F7EFE4] md:py-28"
        aria-label="Order or enquire"
      >
        <div
          className="absolute inset-0 opacity-20"
          aria-hidden="true"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 20%, #B94E26 0, transparent 28%), radial-gradient(circle at 80% 70%, #C58B42 0, transparent 24%)",
          }}
        />
        <div className="relative mx-auto max-w-3xl px-4 text-center sm:px-6">
          <Sparkles className="mx-auto mb-5 text-[#D7A45E]" size={24} aria-hidden="true" />
          <h2 className="text-4xl leading-tight sm:text-5xl md:text-6xl">
            Ready for an Unforgettable Grill Experience?
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-[#BDB0A3]">
            Pre-order your platter or enquire about catering, events, and private parties.
          </p>
          <div className="mx-auto mt-8 flex max-w-xl flex-col gap-3 sm:flex-row">
            <ContactAction
              href={WA.general()}
              className="flex min-h-14 flex-1 items-center justify-center gap-2 bg-[#C58B42] px-6 py-4 text-xs uppercase tracking-[0.14em] text-[#12100E] hover:bg-[#D7A45E] focus-visible:outline-2 focus-visible:outline-[#D7A45E]"
            >
              <MessageCircle size={17} aria-hidden="true" /> Pre-order on WhatsApp
            </ContactAction>
            <ContactAction
              href={emailHref}
              className="flex min-h-14 flex-1 items-center justify-center gap-2 border border-[#C58B42] px-6 py-4 text-xs uppercase tracking-[0.14em] text-[#D7A45E] hover:bg-[#C58B42] hover:text-[#12100E] focus-visible:outline-2 focus-visible:outline-[#D7A45E]"
            >
              <Mail size={17} aria-hidden="true" /> Email Otofe Grill
            </ContactAction>
          </div>
          <div className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2 text-xs text-[#786C61]">
            <span className="flex items-center gap-1.5">
              <Clock3 size={13} aria-hidden="true" /> Preparation time confirmed on enquiry
            </span>
            <span className="flex items-center gap-1.5">
              <Utensils size={13} aria-hidden="true" /> Menu availability confirmed before payment
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}
