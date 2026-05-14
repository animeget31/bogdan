import { motion } from "framer-motion";

const steps = [
  {
    n: "01",
    title: "Audit & Position",
    desc: "We dig into your offer, audience, and local market. Find the angle nobody in Cleveland is using.",
    deliverables: ["Market audit", "Brand angle", "Offer rewrite"],
  },
  {
    n: "02",
    title: "Content That Converts",
    desc: "WhiteboxCLE shoots reels and creative built around the angle. Cinematic, scroll-stopping, on-brand.",
    deliverables: ["Reel package", "Brand photography", "Hook library"],
  },
  {
    n: "03",
    title: "Run, Read, Repeat",
    desc: "Launch local Meta ads. Read the data weekly. Scale what hits, kill what doesn't. Predictable leads.",
    deliverables: ["Ad campaigns", "Weekly reports", "Iteration loop"],
  },
];

export function Method() {
  return (
    <section id="method" className="relative py-32 lg:py-48 px-6 lg:px-12 border-t border-border overflow-hidden">
      <div className="absolute right-0 top-1/4 w-[500px] h-[500px] rounded-full bg-[radial-gradient(circle,color-mix(in_oklab,var(--ember-deep)_18%,transparent),transparent_70%)] blur-3xl pointer-events-none" />

      <div className="relative mx-auto max-w-[1500px]">
        <div className="grid lg:grid-cols-12 gap-10 mb-24">
          <div className="lg:col-span-7">
            <span className="text-[11px] uppercase tracking-[0.5em] text-primary">— 04 / The Method</span>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="mt-8 font-display text-6xl md:text-8xl lg:text-9xl uppercase leading-[0.88]"
            >
              Three steps.<br />
              <span className="text-gradient-ember italic">No fluff.</span>
            </motion.h2>
          </div>
          <div className="lg:col-span-5 lg:pt-32">
            <p className="text-lg text-muted-foreground leading-relaxed">
              The same playbook I run on my own businesses. Tested in Cleveland's brutal local market —
              <span className="text-foreground"> if it works here, it works anywhere.</span>
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-px bg-border border border-border surface-card">
          {steps.map((s, i) => (
            <motion.div
              key={s.n}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.15, ease: [0.2, 0.8, 0.2, 1] }}
              className="group relative bg-background/80 p-8 lg:p-10 noise hover:bg-card transition-colors"
            >
              <div className="flex items-start justify-between mb-12">
                <div className="font-display text-[8rem] leading-none text-gradient-ember">{s.n}</div>
                <span className="text-[10px] uppercase tracking-[0.4em] text-muted-foreground mt-3">Step</span>
              </div>

              <h3 className="font-display text-3xl lg:text-4xl uppercase leading-tight">{s.title}</h3>
              <p className="mt-4 text-muted-foreground leading-relaxed">{s.desc}</p>

              <div className="mt-8 pt-6 border-t border-border space-y-2">
                {s.deliverables.map((d) => (
                  <div key={d} className="flex items-center gap-3 text-sm">
                    <span className="h-px w-4 bg-primary" />
                    <span className="text-muted-foreground">{d}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Big CTA bar */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative mt-12 surface-card noise overflow-hidden flex flex-col md:flex-row items-start md:items-center justify-between gap-8 p-10 lg:p-14"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/5 to-primary/15 pointer-events-none" />
          <div className="absolute -right-20 -top-20 w-64 h-64 rounded-full bg-primary/20 blur-3xl pointer-events-none" />
          <div className="relative">
            <div className="text-[11px] uppercase tracking-[0.5em] text-primary mb-3">Free 20-min call</div>
            <div className="font-display text-4xl md:text-6xl uppercase leading-tight">
              Ready to <span className="text-gradient-ember italic">run the play?</span>
            </div>
            <p className="mt-3 text-muted-foreground">We map it out together. Cleveland clients only.</p>
          </div>
          <a
            href="#contact"
            className="relative group inline-flex items-center gap-3 bg-primary text-primary-foreground px-9 py-5 text-xs font-bold uppercase tracking-[0.25em] hover:translate-y-[-2px] transition-all whitespace-nowrap glow-ember"
          >
            Book the call
            <span className="transition-transform group-hover:translate-x-1.5">→</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
