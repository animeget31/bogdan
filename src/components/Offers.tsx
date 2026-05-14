import { motion } from "framer-motion";
import adsImg from "@/assets/local-ads.jpg";
import wbImg from "@/assets/whitebox-content.jpg";
import garageImg from "@/assets/garage-cleanout.jpg";

const offers = [
  {
    n: "01",
    icon: "🎯",
    title: "Local Ad Strategy",
    desc: "Close more deals with proven Instagram ad systems built for Cleveland businesses. Done with you, not for you.",
    cta: "Book strategy call",
    href: "#contact",
    img: adsImg,
    handle: "@bigcameraguy_",
    tags: ["Meta Ads", "Funnel Design", "Creator Ops"],
  },
  {
    n: "02",
    icon: "🎬",
    title: "WhiteboxCLE",
    sub: "Content That Sells",
    desc: "Real estate + brand shoots. 100+ local clients. Cinematic media that converts scrollers into buyers.",
    cta: 'DM "LISTING"',
    href: "https://www.instagram.com/whiteboxcle/",
    img: wbImg,
    handle: "@whiteboxcle",
    tags: ["Real Estate", "Brand Reels", "Cinematic"],
    featured: true,
  },
  {
    n: "03",
    icon: "🗑️",
    title: "Garage Cleanouts",
    sub: "Cleveland",
    desc: "Fast, honest junk removal across the 216. No quotes-game. Text us — it's gone tomorrow.",
    cta: 'DM "GARAGE"',
    href: "https://www.instagram.com/garagecleanoutcle/",
    img: garageImg,
    handle: "@garagecleanoutcle",
    tags: ["Same-Day", "Honest Pricing", "216"],
  },
];

export function Offers() {
  return (
    <section id="offers" className="relative py-32 lg:py-48 px-6 lg:px-12 border-t border-border overflow-hidden">
      <div className="absolute top-1/4 left-0 w-[600px] h-[600px] rounded-full bg-[radial-gradient(circle,color-mix(in_oklab,var(--ember)_15%,transparent),transparent_70%)] blur-3xl pointer-events-none" />

      <div className="relative mx-auto max-w-[1500px]">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10 mb-24">
          <div>
            <span className="text-[11px] uppercase tracking-[0.5em] text-primary">— 02 / What I run</span>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="mt-8 font-display text-6xl md:text-8xl lg:text-9xl uppercase leading-[0.88] max-w-3xl"
            >
              Three businesses.<br />
              <span className="text-gradient-ember italic">One playbook.</span>
            </motion.h2>
          </div>
          <p className="max-w-sm text-muted-foreground text-lg leading-relaxed">
            Every offer is something I've personally built, sold, and scaled in Cleveland.
            <span className="block mt-2 text-foreground">Not theory — receipts.</span>
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
          {offers.map((o, i) => (
            <motion.a
              key={o.title}
              href={o.href}
              target={o.href.startsWith("http") ? "_blank" : undefined}
              rel={o.href.startsWith("http") ? "noreferrer" : undefined}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.12, ease: [0.2, 0.8, 0.2, 1] }}
              className={`group relative surface-card noise lift flex flex-col overflow-hidden ${
                o.featured ? "lg:row-span-1 lg:scale-[1.02] glow-ember" : ""
              }`}
            >
              {/* Image */}
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={o.img}
                  alt={o.title}
                  loading="lazy"
                  width={1200}
                  height={900}
                  className="w-full h-full object-cover transition-all duration-1000 group-hover:scale-110 group-hover:rotate-1"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card via-card/40 to-transparent" />
                <div className="absolute top-5 left-5 right-5 flex items-start justify-between">
                  <div className="text-3xl">{o.icon}</div>
                  <div className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground bg-background/60 backdrop-blur px-2 py-1 border border-border">
                    {o.handle}
                  </div>
                </div>
                <div className="absolute bottom-0 left-5 font-display text-[10rem] leading-none text-primary/30 select-none">
                  {o.n}
                </div>
              </div>

              {/* Content */}
              <div className="p-7 lg:p-8 flex flex-col flex-1">
                <h3 className="font-display text-3xl lg:text-4xl uppercase leading-[0.95]">
                  {o.title}
                  {o.sub && <span className="block text-primary text-2xl lg:text-3xl mt-1">{o.sub}</span>}
                </h3>
                <p className="mt-4 text-muted-foreground flex-1 leading-relaxed">{o.desc}</p>

                <div className="mt-6 flex flex-wrap gap-1.5">
                  {o.tags.map((t) => (
                    <span key={t} className="text-[10px] uppercase tracking-widest text-muted-foreground border border-border px-2 py-1">
                      {t}
                    </span>
                  ))}
                </div>

                <div className="mt-8 pt-6 border-t border-border flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-[0.25em] text-primary">{o.cta}</span>
                  <span className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-primary group-hover:rotate-[-45deg] transition-all duration-500">
                    →
                  </span>
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
