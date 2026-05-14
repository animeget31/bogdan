import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";

const links = [
  { href: "#about", label: "About", n: "01" },
  { href: "#offers", label: "Offers", n: "02" },
  { href: "#proof", label: "Results", n: "03" },
  { href: "#method", label: "Method", n: "04" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "backdrop-blur-2xl bg-background/60 border-b border-border py-0"
          : "py-2"
      }`}
    >
      <div className="mx-auto max-w-[1500px] px-6 lg:px-12 flex items-center justify-between h-16 lg:h-20">
        <Link to="/" className="group flex items-center gap-3">
          <div className="relative w-9 h-9 bg-primary text-primary-foreground font-display text-2xl flex items-center justify-center group-hover:rotate-[-8deg] transition-transform">
            B
            <span className="absolute -inset-1 bg-primary/40 blur-lg -z-10 opacity-0 group-hover:opacity-100 transition-opacity" />
          </div>
          <div className="leading-none">
            <div className="font-display text-xl uppercase tracking-wider">Valko</div>
            <div className="text-[9px] uppercase tracking-[0.4em] text-muted-foreground mt-1">CLE / 216</div>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-8 text-[11px] uppercase tracking-[0.3em] font-medium">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="group relative flex items-center gap-2 hover:text-primary transition-colors">
              <span className="text-primary/60 text-[9px] tabular-nums">{l.n}</span>
              {l.label}
              <span className="absolute -bottom-1 left-0 right-0 h-px bg-primary scale-x-0 group-hover:scale-x-100 origin-left transition-transform" />
            </a>
          ))}
        </nav>

        <a
          href="#contact"
          className="group relative inline-flex items-center gap-2 bg-primary text-primary-foreground px-5 py-2.5 text-[11px] font-bold uppercase tracking-[0.25em] hover:translate-y-[-1px] transition-all overflow-hidden"
        >
          <span className="relative z-10">Book Call</span>
          <span className="relative z-10 transition-transform group-hover:translate-x-1">→</span>
        </a>
      </div>
    </header>
  );
}
