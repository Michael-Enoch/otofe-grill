import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ArrowLeft, ArrowRight, Flame, Quote } from "lucide-react";
import { DEMO_TESTIMONIALS } from "../data/media";

export function TestimonialsCarousel() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ align: "start", loop: false });
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);

  const updateButtons = useCallback(() => {
    if (!emblaApi) return;
    setCanScrollPrev(emblaApi.canScrollPrev());
    setCanScrollNext(emblaApi.canScrollNext());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    updateButtons();
    emblaApi.on("select", updateButtons);
    emblaApi.on("reInit", updateButtons);
    return () => {
      emblaApi.off("select", updateButtons);
      emblaApi.off("reInit", updateButtons);
    };
  }, [emblaApi, updateButtons]);

  return (
    <section className="bg-[#12100E] py-18 text-[#F7EFE4] md:py-24" aria-labelledby="stories-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <h2 id="stories-heading" className="text-4xl md:text-5xl">
              Shared Around the <span className="text-[#D7A45E]">Table</span>
            </h2>
            <div className="mt-5 flex items-center gap-3 text-[#D7A45E]" aria-hidden="true">
              <span className="h-px w-20 bg-[#C58B42]" />
              <Flame size={17} />
              <span className="h-px w-20 bg-[#C58B42]" />
            </div>
          </div>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => emblaApi?.scrollPrev()}
              disabled={!canScrollPrev}
              aria-label="Previous testimonial"
              className="flex h-11 w-11 cursor-pointer items-center justify-center border border-[#C58B42]/55 text-[#D7A45E] transition-colors hover:bg-[#C58B42] hover:text-[#12100E] focus-visible:outline-2 focus-visible:outline-[#D7A45E] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ArrowLeft size={17} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => emblaApi?.scrollNext()}
              disabled={!canScrollNext}
              aria-label="Next testimonial"
              className="flex h-11 w-11 cursor-pointer items-center justify-center border border-[#C58B42]/55 text-[#D7A45E] transition-colors hover:bg-[#C58B42] hover:text-[#12100E] focus-visible:outline-2 focus-visible:outline-[#D7A45E] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ArrowRight size={17} aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="scrollbar-hide mt-11 max-w-full overflow-x-auto overflow-y-hidden" ref={emblaRef}>
          <div className="-ml-4 flex">
            {DEMO_TESTIMONIALS.map((testimonial, index) => (
              <div
                key={`${testimonial.name}-${index}`}
                className="min-w-0 shrink-0 grow-0 basis-full pl-4 sm:basis-1/2 lg:basis-[45%] xl:basis-[38%]"
              >
                <figure className="h-full border border-[#C58B42]/30 bg-[#17130F] p-6 lg:p-8">
                  <Quote className="mb-6 text-[#D7A45E]" size={22} aria-hidden="true" />
                  <blockquote className="text-xl leading-relaxed text-[#E3D9CE] font-display">
                    "{testimonial.text}"
                  </blockquote>
                  <figcaption className="mt-8 border-t border-[#C58B42]/35 pt-4">
                    <p className="text-sm text-[#D7A45E]">{testimonial.name}</p>
                    <p className="mt-1 text-xs text-[#786C61]">{testimonial.label}</p>
                  </figcaption>
                </figure>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
