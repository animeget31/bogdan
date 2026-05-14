import { motion } from "framer-motion";
import heroImg from "@/assets/bogdan-hero.jpg";

const stats = [
  { n: "215", l: "Posts shipped", s: "+ counting" },
  { n: "4,508", l: "Followers built", s: "Organic" },
  { n: "100+", l: "Local shoots", s: "Cleveland-wide" },
  { n: "3", l: "Businesses run", s: "Daily" },
];

export function About() {
  return (
    <section id="about" className="relative py-32 lg:py-48 px-6 lg:px-12 overflow-hidden">
      {/* Massive background type */}
      <div aria-hidden className="absolute -top-10 left-0 right-0 z-0 pointer-events-none overflow-hidden">
        <div className="font-display text-[28vw] uppercase text-outline whitespace-nowrap leading-none opacity-60">
          BOGDAN · BOGDAN
        </div>
      </div>

      <div className="relative z-10 mx-auto max-w-[1500px] grid lg:grid-cols-12 gap-12 lg:gap-20 items-start">
        {/* Photo column */}
        <div className="lg:col-span-5 lg:sticky lg:top-32">
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.2, 0.8, 0.2, 1] }}
            className="relative"
          >
            <div className="absolute -inset-4 bg-gradient-to-br from-primary/30 via-transparent to-transparent blur-2xl" />
            <div className="relative aspect-[4/5] overflow-hidden gradient-border noise">
              <img
                src={heroImg}
                alt="Bogdan Valko"
                loading="lazy"
                width={1200}
                height={1500}
                className="w-full h-full object-cover transition-all duration-1000 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6 flex items-end justify-between">
                <div>
                  <div className="text-[10px] uppercase tracking-[0.4em] text-primary mb-2">Founder</div>
                  <span className="font-display text-4xl uppercase">Bogdan Valko</span>
                </div>
                <span className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">CLE / 25</span>
              </div>
            </div>

            {/* Floating badge */}
            <div className="absolute -bottom-6 -right-6 lg:-right-10 hidden md:flex items-center gap-3 bg-card border border-border px-5 py-3 surface-card float">
              <span className="h-2 w-2 rounded-full bg-primary animate-pulse" />
              <span className="text-[10px] uppercase tracking-[0.3em]">Available · Q1 2026</span>
            </div>
          </motion.div>
        </div>

        {/* Content column */}
        <div className="lg:col-span-7">
          <div className="flex items-center gap-3 mb-8">
            <span className="text-[11px] uppercase tracking-[0.5em] text-primary">— 01 / Who is Bogdan</span>
          </div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="font-display text-6xl md:text-7xl lg:text-8xl uppercase leading-[0.88]"
          >
            Creator. Consultant.<br />
            <span className="text-gradient-ember italic">Brand builder.</span>
          </motion.h2>

          <p className="mt-10 text-lg lg:text-xl text-muted-foreground max-w-xl leading-relaxed text-pretty">
            From shooting content with one camera to running three Cleveland businesses — I learned
            what actually moves the needle for local owners. <span className="text-foreground">No agency fluff. No vanity metrics.</span>{" "}
            Just systems that put money in the bank.
          </p>

          {/* Quote — bigger, layered */}
          <div className="relative mt-14">
            <span className="absolute -top-8 -left-2 font-display text-[10rem] leading-none text-primary/20 select-none">"</span>
            <blockquote className="relative pl-8 border-l-2 border-primary py-2 text-2xl md:text-3xl lg:text-4xl font-display uppercase leading-[1.05]">
              I don't just run ads.<br />
              I build local brands<br />
              that <span className="text-gradient-ember">own their market.</span>
            </blockquote>
          </div>

          {/* Stats grid */}
          <div className="mt-20 grid grid-cols-2 lg:grid-cols-4 gap-px bg-border border border-border">
            {stats.map((s, i) => (
              <motion.div
                key={s.l}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="group relative bg-background p-6 lg:p-8 noise hover:bg-card transition-colors"
              >
                <div className="font-display text-5xl lg:text-7xl text-gradient-ember">{s.n}</div>
                <div className="mt-3 text-xs uppercase tracking-widest text-foreground">{s.l}</div>
                <div className="mt-1 text-[10px] uppercase tracking-[0.3em] text-muted-foreground">{s.s}</div>
                <div className="absolute top-3 right-3 text-[10px] tabular-nums text-muted-foreground/60">0{i + 1}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
