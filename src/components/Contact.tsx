import { useState } from "react";
import { motion } from "framer-motion";

const handles = [
  { h: "@bigcameraguy_", url: "https://www.instagram.com/bigcameraguy_/", label: "Personal", n: "01" },
  { h: "@whiteboxcle", url: "https://www.instagram.com/whiteboxcle/", label: "Whitebox CLE", n: "02" },
  { h: "@garagecleanoutcle", url: "https://www.instagram.com/garagecleanoutcle/", label: "Garage Cleanouts", n: "03" },
];

export function Contact() {
  const [sent, setSent] = useState(false);
  return (
    <section id="contact" className="relative py-32 lg:py-48 px-6 lg:px-12 border-t border-border overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] rounded-full bg-[radial-gradient(ellipse,color-mix(in_oklab,var(--ember)_18%,transparent),transparent_70%)] blur-3xl pointer-events-none" />

      <div className="relative mx-auto max-w-[1500px] grid lg:grid-cols-12 gap-12 lg:gap-20">
        <div className="lg:col-span-6">
          <span className="text-[11px] uppercase tracking-[0.5em] text-primary">— 05 / Let's talk</span>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mt-8 font-display text-6xl md:text-8xl lg:text-9xl uppercase leading-[0.88]"
          >
            Ready to <span className="text-gradient-ember italic">own</span><br />
            your market?
          </motion.h2>
          <p className="mt-10 text-lg text-muted-foreground max-w-md leading-relaxed">
            Drop your info or DM me on Instagram. I respond personally — usually within
            a day. <span className="text-foreground">Cleveland clients only.</span>
          </p>

          <div className="mt-12 space-y-3">
            {handles.map((h) => (
              <a
                key={h.h}
                href={h.url}
                target="_blank"
                rel="noreferrer"
                className="group relative flex items-center justify-between border border-border p-5 lg:p-6 hover:border-primary surface-card noise lift transition-all"
              >
                <div className="flex items-center gap-5">
                  <span className="font-display text-3xl text-muted-foreground/40 group-hover:text-primary transition-colors">{h.n}</span>
                  <div>
                    <div className="font-display text-2xl lg:text-3xl uppercase group-hover:text-primary transition-colors">{h.h}</div>
                    <div className="text-[10px] uppercase tracking-[0.4em] text-muted-foreground mt-1">{h.label}</div>
                  </div>
                </div>
                <span className="w-12 h-12 rounded-full border border-border flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-primary group-hover:rotate-[-45deg] transition-all duration-500">
                  →
                </span>
              </a>
            ))}
          </div>

          <div className="mt-12 inline-flex items-center gap-3 border border-border px-5 py-3 text-[10px] uppercase tracking-[0.4em] text-muted-foreground surface-card">
            <span className="h-2 w-2 rounded-full bg-primary animate-pulse" />
            Cleveland, Ohio · 216
          </div>
        </div>

        <div className="lg:col-span-6">
          <motion.form
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
            }}
            className="surface-card noise gradient-border p-8 lg:p-12 space-y-6"
          >
            <div className="flex items-center justify-between mb-2">
              <div className="font-display text-4xl uppercase">Book a Call</div>
              <span className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">/ form_05</span>
            </div>
            <p className="text-sm text-muted-foreground -mt-3">Tell me about your business.</p>

            {[
              { label: "Name", type: "text", required: true },
              { label: "Email", type: "email", required: true },
              { label: "Business / Instagram", type: "text" },
            ].map((f) => (
              <div key={f.label}>
                <label className="text-[10px] uppercase tracking-[0.4em] text-muted-foreground">{f.label}</label>
                <input
                  required={f.required}
                  type={f.type}
                  className="mt-2 w-full bg-transparent border-0 border-b border-border px-0 py-3 focus:border-primary outline-none transition-colors text-lg"
                />
              </div>
            ))}

            <div>
              <label className="text-[10px] uppercase tracking-[0.4em] text-muted-foreground">What do you want to build?</label>
              <textarea
                rows={4}
                className="mt-2 w-full bg-transparent border-0 border-b border-border px-0 py-3 focus:border-primary outline-none transition-colors resize-none text-lg"
              />
            </div>

            <button
              type="submit"
              disabled={sent}
              className="group relative w-full bg-primary text-primary-foreground px-8 py-6 text-xs font-bold uppercase tracking-[0.3em] hover:translate-y-[-2px] transition-all disabled:opacity-60 overflow-hidden glow-ember"
            >
              <span className="relative z-10 inline-flex items-center justify-center gap-3">
                {sent ? "Got it — I'll reach out" : "Send it"}
                <span className="transition-transform group-hover:translate-x-1.5">→</span>
              </span>
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
