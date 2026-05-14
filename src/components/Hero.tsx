import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import heroImg from "@/assets/bogdan-hero.jpg";
import skylineImg from "@/assets/cleveland-skyline.jpg";

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const yImg = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);

  return (
    <section ref={ref} className="relative min-h-[100svh] flex items-end overflow-hidden grain pt-24">
      {/* Layered background */}
      <motion.div style={{ y: yImg, scale }} className="absolute inset-0 z-0">
        <img
          src={heroImg}
          alt="Bogdan Valko on the Cleveland waterfront"
          className="w-full h-full object-cover object-center"
          width={1920}
          height={1080}
        />
      </motion.div>

      {/* Gradient stack */}
      <div className="absolute inset-0 z-[1] bg-gradient-to-t from-background via-background/85 to-background/20" />
      <div className="absolute inset-0 z-[1] bg-gradient-to-r from-background via-background/40 to-transparent" />
      <div className="absolute inset-0 z-[1] bg-[radial-gradient(ellipse_60%_40%_at_30%_60%,color-mix(in_oklab,var(--ember)_18%,transparent),transparent_70%)]" />

      {/* Floating ember orb */}
      <div className="absolute top-1/3 right-[10%] z-[1] w-[450px] h-[450px] rounded-full bg-[radial-gradient(circle,color-mix(in_oklab,var(--ember)_40%,transparent),transparent_70%)] blur-3xl pulse-glow pointer-events-none" />

      {/* Skyline silhouette at bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-40 z-[1] opacity-30">
        <img src={skylineImg} alt="" loading="lazy" className="w-full h-full object-cover object-bottom mix-blend-screen" />
      </div>

      <motion.div style={{ y, opacity }} className="relative z-10 mx-auto max-w-[1500px] px-6 lg:px-12 pb-24 lg:pb-32 w-full">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex items-center gap-4 mb-10"
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full rounded-full bg-primary opacity-75 animate-ping" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-primary" />
          </span>
          <span className="text-[11px] uppercase tracking-[0.5em] text-primary/90 font-medium">
            Cleveland · OH · Local Brand Builder
          </span>
          <span className="hidden sm:block h-px flex-1 max-w-[200px] bg-gradient-to-r from-primary/60 to-transparent" />
        </motion.div>

        <h1 className="font-display text-[16vw] md:text-[12vw] lg:text-[10vw] uppercase max-w-[1400px] tracking-tight">
          {["I turn", "Cleveland", "businesses into"].map((line, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 80, skewY: 4 }}
              animate={{ opacity: 1, y: 0, skewY: 0 }}
              transition={{ duration: 1, delay: 0.15 + i * 0.1, ease: [0.2, 0.8, 0.2, 1] }}
              className="block overflow-hidden"
            >
              <span className="block">{line}</span>
            </motion.span>
          ))}
          <motion.span
            initial={{ opacity: 0, y: 80 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.55, ease: [0.2, 0.8, 0.2, 1] }}
            className="block overflow-hidden"
          >
            <span className="block text-gradient-ember italic">sales machines.</span>
          </motion.span>
        </h1>

        <div className="mt-12 flex flex-col lg:flex-row lg:items-end justify-between gap-10">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="max-w-md text-lg md:text-xl text-muted-foreground leading-relaxed"
          >
            Local ad strategy. Real results. Zero guesswork.<br />
            Built for owners who are <span className="text-foreground font-medium">done playing small.</span>
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="flex flex-col sm:flex-row gap-3"
          >
            <a
              href="#contact"
              className="group relative inline-flex items-center justify-center gap-3 bg-primary text-primary-foreground px-9 py-5 text-xs font-bold uppercase tracking-[0.25em] hover:translate-y-[-2px] transition-all overflow-hidden glow-ember"
            >
              <span className="relative z-10">Work With Me</span>
              <span className="relative z-10 transition-transform group-hover:translate-x-1.5">→</span>
              <span className="absolute inset-0 bg-gradient-to-r from-primary via-accent to-primary bg-[length:200%_100%] animate-[marquee_3s_linear_infinite] opacity-0 group-hover:opacity-100 transition-opacity" />
            </a>
            <a
              href="#method"
              className="group inline-flex items-center justify-center gap-3 border border-border bg-background/30 backdrop-blur-md px-9 py-5 text-xs font-bold uppercase tracking-[0.25em] hover:border-primary hover:text-primary transition-all"
            >
              <span className="w-6 h-6 rounded-full border border-current flex items-center justify-center text-[10px] group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-primary transition-colors">▶</span>
              Watch How It Works
            </a>
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 right-6 lg:right-12 z-10 hidden md:flex flex-col items-center gap-3 text-[10px] uppercase tracking-[0.4em] text-muted-foreground"
      >
        <span className="[writing-mode:vertical-rl] rotate-180">Scroll to explore</span>
        <span className="h-12 w-px bg-gradient-to-b from-primary to-transparent" />
      </motion.div>
    </section>
  );
}
