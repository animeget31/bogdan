import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { Marquee } from "@/components/Marquee";
import { About } from "@/components/About";
import { Offers } from "@/components/Offers";
import { Proof } from "@/components/Proof";
import { Method } from "@/components/Method";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Bogdan Valko — Cleveland Business Growth Consultant & Local Brand Builder" },
      {
        name: "description",
        content:
          "I turn Cleveland businesses into sales machines. Local Instagram ad strategy, WhiteboxCLE content, and Cleveland Garage Cleanouts. Book a call.",
      },
      { name: "keywords", content: "Cleveland business consultant, Cleveland content agency, Cleveland Instagram ads, WhiteboxCLE, Cleveland junk removal" },
      { property: "og:title", content: "Bogdan Valko — Cleveland's Local Brand Builder" },
      { property: "og:description", content: "Local ad strategy. Real results. Zero guesswork." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="bg-background text-foreground">
      <Nav />
      <Hero />
      <Marquee />
      <About />
      <Offers />
      <Proof />
      <Method />
      <Contact />
      <Footer />
    </main>
  );
}
