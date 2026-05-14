import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import skylineImg from "@/assets/cleveland-skyline.jpg";

const testimonials = [
  {
    quote: "Bogdan rewrote how we sell listings. We booked 3 showings off one reel — and closed two of them in under a month.",
    name: "Marcus T.",
    role: "Realtor",
    city: "Lakewood",
    rating: 5,
  },
  {
    quote: "Filled my pipeline in 6 weeks. The ads pay for themselves on the first job, every single time.",
    name: "Danny R.",
    role: "Contractor",
    city: "Parma",
    rating: 5,
  },
  {
    quote: "Whitebox content blew up our brand. We get DMs daily now and finally look like the shop we always wanted to be.",
    name: "Kira M.",
    role: "Boutique Owner",
    city: "Ohio City",
    rating: 5,
  },
  {
    quote: "Booked out 3 weeks straight after our first cleanout reel went live. Bogdan just gets Cleveland.",
    name: "Tyler S.",
    role: "Owner, Garage Cleanout Crew",
    city: "Tremont",
    rating: 5,
  },
  {
    quote: "I've worked with two big agencies before. Bogdan delivered more in 30 days than they did in a year.",
    name: "Alyssa P.",
    role: "Med Spa Founder",
    city: "Westlake",
    rating: 5,
  },
];

const numbers = [
  { n: "$2.4M+", l: "Client revenue moved" },
  { n: "47", l: "Local brands served" },
  { n: "6.8×", l: "Avg ROAS" },
  { n: "216", l: "Area code, always" },
];

export function Proof() {
  return (
    <section id="proof" className="relative py-32 lg:py-48 border-t border-border overflow-hidden">
      {/* Skyline parallax bg */}
      <div className="absolute inset-0 z-0">
        <img src={skylineImg} alt="" loading="lazy" width={1920} height={1080} className="w-full h-full object-cover opacity-30" />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/85 to-background" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,var(--background)_75%)]" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1500px] px-6 lg:px-12">
        <div className="text-center max-w-4xl mx-auto mb-24">
          <span className="text-[11px] uppercase tracking-[0.5em] text-primary">— 03 / Receipts</span>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mt-8 font-display text-6xl md:text-8xl lg:text-9xl uppercase leading-[0.88]"
          >
            Cleveland owners,<br />
            <span className="text-gradient-ember italic">paid in full.</span>
          </motion.h2>
        </div>

        {/* Mobile: swipeable carousel */}
        <div className="md:hidden mb-24">
          <TestimonialCarousel />
        </div>

        {/* Desktop: asymmetric grid */}
        <div className="hidden md:grid md:grid-cols-12 gap-5 lg:gap-6 mb-24">
          {testimonials.map((t, i) => {
            const positions = [
              "md:col-span-7",
              "md:col-span-5",
              "md:col-span-5",
              "md:col-span-7",
              "md:col-span-12 lg:col-span-8 lg:col-start-3",
            ];
            return (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: i * 0.08 }}
                className={`relative surface-card noise gradient-border p-8 lg:p-10 flex flex-col lift ${positions[i] ?? "md:col-span-6"}`}
              >
                <TestimonialBody t={t} />
              </motion.div>
            );
          })}
        </div>

        {/* Big numbers — flowing layout */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-border border border-border surface-card">
          {numbers.map((s, i) => (
            <motion.div
              key={s.l}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="group relative bg-background/80 p-8 lg:p-12 text-center noise hover:bg-card transition-colors"
            >
              <div className="font-display text-6xl lg:text-8xl text-gradient-ember">{s.n}</div>
              <div className="mt-4 text-[10px] uppercase tracking-[0.4em] text-muted-foreground">{s.l}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

type Testimonial = (typeof testimonials)[number];

function TestimonialBody({ t }: { t: Testimonial }) {
  return (
    <>
      <div className="text-primary text-6xl font-display leading-none mb-2">"</div>
      <p className="text-xl lg:text-2xl leading-snug font-light flex-1 text-pretty">{t.quote}</p>
      <div className="mt-10 pt-6 border-t border-border flex items-center justify-between">
        <div>
          <div className="font-display text-2xl uppercase">{t.name}</div>
          <div className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground mt-1">
            {t.role} · {t.city}
          </div>
        </div>
        <div className="flex gap-1" aria-label={`${t.rating} star rating`}>
          {Array.from({ length: t.rating }).map((_, s) => (
            <span key={s} className="text-primary text-sm">★</span>
          ))}
        </div>
      </div>
    </>
  );
}

function TestimonialCarousel() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "center" });
  const [selected, setSelected] = useState(0);
  const [snaps, setSnaps] = useState<number[]>([]);

  useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => setSelected(emblaApi.selectedScrollSnap());
    setSnaps(emblaApi.scrollSnapList());
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
    onSelect();
    return () => {
      emblaApi.off("select", onSelect);
      emblaApi.off("reInit", onSelect);
    };
  }, [emblaApi]);

  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (!emblaApi) return;
    if (e.key === "ArrowRight") {
      e.preventDefault();
      emblaApi.scrollNext();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      emblaApi.scrollPrev();
    } else if (e.key === "Home") {
      e.preventDefault();
      emblaApi.scrollTo(0);
    } else if (e.key === "End") {
      e.preventDefault();
      emblaApi.scrollTo(testimonials.length - 1);
    }
  };

  const total = testimonials.length;
  const active = testimonials[selected];

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Client testimonials"
      tabIndex={0}
      onKeyDown={onKeyDown}
      className="rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-4 focus-visible:ring-offset-background"
    >
      <div className="sr-only" aria-live="polite" aria-atomic="true">
        {active
          ? `Testimonial ${selected + 1} of ${total}: ${active.rating} out of 5 stars from ${active.name}, ${active.role} in ${active.city}. ${active.quote}`
          : ""}
      </div>

      <div className="overflow-hidden -mx-6 px-6 [touch-action:pan-y]" ref={emblaRef}>
        <div className="flex [touch-action:pan-y]">
          {testimonials.map((t, i) => {
            const isActive = i === selected;
            return (
              <div
                key={t.name}
                role="group"
                aria-roledescription="slide"
                aria-label={`${i + 1} of ${total} — ${t.name}, ${t.role}`}
                aria-current={isActive ? "true" : undefined}
                aria-hidden={!isActive}
                className="flex-[0_0_88%] min-w-0 pr-4"
              >
                <div className="relative surface-card noise gradient-border p-7 flex flex-col h-full">
                  <TestimonialBody t={t} />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="mt-6 flex items-center justify-between gap-4">
        <div className="text-[10px] uppercase tracking-[0.4em] text-muted-foreground tabular-nums" aria-hidden="true">
          {String(selected + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
        </div>
        <div
          className="flex items-center gap-2"
          role="tablist"
          aria-label="Select testimonial"
        >
          {snaps.map((_, i) => {
            const isActive = i === selected;
            return (
              <button
                key={i}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`Show testimonial ${i + 1} of ${total} from ${testimonials[i].name}`}
                aria-controls="testimonial-carousel-track"
                tabIndex={isActive ? 0 : -1}
                onClick={() => emblaApi?.scrollTo(i)}
                className={`h-2 rounded-full transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background ${
                  isActive ? "w-8 bg-primary" : "w-2 bg-border hover:bg-muted-foreground/60"
                }`}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
}


