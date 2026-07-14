import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "./ui/accordion";

const FAQ_ITEMS = [
  {
    question: "Where do you deliver?",
    answer:
      "Delivery and pickup options are confirmed on WhatsApp based on your location, order size, and timing. Share your area in the order note for the fastest confirmation.",
  },
  {
    question: "How early should I book catering?",
    answer:
      "For private parties and catering, enquire as early as possible. Guest count, date, setup needs, and preferred menu items determine the final lead time.",
  },
  {
    question: "How does payment work?",
    answer:
      "Otofe Grill confirms availability, final total, delivery or pickup details, and payment instructions directly on WhatsApp before your order is finalized.",
  },
  {
    question: "Can you adjust spice level or dietary notes?",
    answer:
      "Yes. Add spice preference, allergies, fish choice, sides, or delivery notes in the order tray's special instructions before sending the WhatsApp message.",
  },
] as const;

export function FAQSection() {
  return (
    <section className="bg-[#F7EFE4] py-16 md:py-20" aria-labelledby="faq-heading">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[0.78fr_1.22fr] lg:px-8">
        <div>
          <p className="mb-4 text-[10px] uppercase tracking-[0.18em] text-[#9C6D35]">
            Before You Order
          </p>
          <h2 id="faq-heading" className="text-4xl leading-tight md:text-5xl">
            Quick Answers for WhatsApp Orders
          </h2>
          <p className="mt-5 max-w-lg text-sm leading-7 text-muted-foreground">
            The site keeps ordering lightweight. These details help customers know what to include
            before the team confirms everything in chat.
          </p>
        </div>

        <Accordion
          type="single"
          collapsible
          defaultValue="item-0"
          className="border-y border-border"
        >
          {FAQ_ITEMS.map((item, index) => (
            <AccordionItem key={item.question} value={`item-${index}`} className="border-border">
              <AccordionTrigger className="min-h-16 cursor-pointer rounded-none py-5 text-left text-base font-medium hover:no-underline focus-visible:outline-2 focus-visible:outline-[#C58B42] focus-visible:ring-0">
                {item.question}
              </AccordionTrigger>
              <AccordionContent className="pb-6 text-sm leading-7 text-muted-foreground">
                {item.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
