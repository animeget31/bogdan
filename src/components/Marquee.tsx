export function Marquee() {
  const items = [
    "Local Ads",
    "Real Estate Content",
    "Brand Building",
    "WhiteboxCLE",
    "Garage Cleanouts",
    "Cleveland Ohio",
    "Sales Machines",
    "DM to Book",
  ];
  return (
    <div className="relative border-y border-border bg-background overflow-hidden py-8 group">
      <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
      <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />
      <div className="flex marquee whitespace-nowrap gap-16 font-display text-5xl md:text-6xl uppercase group-hover:[animation-play-state:paused]">
        {[...Array(3)].flatMap((_, gi) =>
          items.map((t, i) => (
            <span key={`${gi}-${i}`} className="flex items-center gap-16">
              <span className="hover:text-primary transition-colors cursor-default">{t}</span>
              <span className="text-primary text-3xl">✦</span>
            </span>
          ))
        )}
      </div>
    </div>
  );
}
