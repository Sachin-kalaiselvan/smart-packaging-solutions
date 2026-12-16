import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Box, Layers, Palette, Truck } from "lucide-react";

export const Route = createFileRoute("/pricing")({
  head: () => ({ meta: [
    { title: "Pricing | Smart Packaging Solutions, Bengaluru" },
    { name: "description", content: "Understand what affects corrugated packaging pricing and request a quote based on your requirements." },
  ] }),
  component: Page,
});

const factors = [
  { icon: Box, title: "Size and order volume", description: "Internal dimensions determine material usage. Order volume affects the unit price and production scope." },
  { icon: Layers, title: "Board construction", description: "Ply, flute, paper GSM, grade and required strength determine the board specification." },
  { icon: Palette, title: "Artwork and finishing", description: "Print colours, die cutting, tooling and other finishing requirements affect the quotation." },
  { icon: Truck, title: "Delivery requirements", description: "Share your delivery destination and dispatch schedule so transport can be discussed separately." },
];

function Page() {
  return <>
    <section className="bg-[#152010] py-12 text-white sm:py-16">
      <div className="sps-container">
        <p className="text-xs uppercase tracking-widest text-[#d6f44b]">Pricing &amp; quotes</p>
        <h1 className="mt-5 max-w-4xl font-display text-4xl font-semibold sm:text-6xl">Custom packaging, priced to your specification.</h1>
        <p className="mt-5 max-w-2xl text-white/75">Every carton is different. Share your requirements for a tailored quotation instead of a generic price per box.</p>
      </div>
    </section>
    <section className="py-10 sm:py-14">
      <div className="sps-container">
        <h2 className="mb-5 font-display text-2xl font-semibold text-primary sm:text-3xl">What determines your price?</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {factors.map(({icon: Icon, title, description}) => (
            <article key={title} className="rounded-none border bg-card p-6 sm:p-7">
              <Icon size={25} className="mb-4 text-primary" aria-hidden="true" />
              <h3 className="font-display text-xl font-semibold text-primary">{title}</h3>
              <p className="mt-3 text-muted-foreground">{description}</p>
            </article>
          ))}
        </div>
        <p className="mt-5 text-sm text-muted-foreground">Your written quotation confirms unit pricing, minimum order quantity, applicable taxes, delivery charges and lead time.</p>
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <Link to="/contact" className="inline-flex min-h-12 items-center gap-2 rounded-sm bg-primary px-6 font-semibold text-white">Request a quotation <ArrowRight size={18}/></Link>
          <a href="/#box-lab" className="inline-flex min-h-12 items-center gap-2 rounded-sm border border-primary px-6 font-semibold text-primary">Design a box first</a>
        </div>
      </div>
    </section>
  </>;
}
