import { useEffect, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Mail, Phone, MapPin, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import "./cinematic.css";
import { Reveal } from "@/components/Reveal";
import { trackEnquiryAction } from "@/seo/Analytics";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Smart Packaging Solutions" },
      { name: "description", content: "Get a free quote on custom carton boxes, corrugated packaging and printed mono cartons. Based in Bengaluru." },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [requirements,setRequirements]=useState("");
  useEffect(()=>{const spec=new URLSearchParams(window.location.search).get("spec");if(spec)setRequirements(spec.slice(0,1000));},[]);

  return (
    <div className="quote-page">
      <section className="quote-hero">
        <div className="cinema-wrap">
          <p className="cinema-kicker"><span/> START AN ENQUIRY</p>
          <h1>Let’s package
something great.</h1>
          <p>Tell us what you need. Our team can confirm specifications and availability.</p>
        </div>
      </section>

      <section className="quote-form-section">
        <div className="sps-container grid gap-6 lg:grid-cols-5 lg:gap-10">
          <Reveal className="lg:col-span-3">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const fields = new FormData(e.currentTarget);
                const message = ["Packaging enquiry", "Name: " + fields.get("name"), "Company: " + fields.get("company"), "Email: " + fields.get("email"), "Phone: " + fields.get("phone"), "Requirements: " + fields.get("msg")].join("\n");
                trackEnquiryAction("Quote enquiry opened");
                window.location.assign("https://wa.me/919964462999?text=" + encodeURIComponent(message));
              }}
              className="rounded-none border border-border bg-card p-5 sm:p-8 shadow-soft"
            >
              <h2 className="font-display text-2xl font-bold text-primary">Request a quote</h2>
              <p className="mt-1 text-sm text-muted-foreground">Share your specs. This opens WhatsApp with your enquiry; review it and press Send there.</p>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label htmlFor="name">Full name</Label>
                  <Input id="name" name="name" autoComplete="name" maxLength={100} required placeholder="Your name" />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="company">Company</Label>
                  <Input id="company" name="company" autoComplete="organization" maxLength={120} placeholder="Company / Brand" />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" name="email" type="email" autoComplete="email" maxLength={254} required placeholder="you@company.com" />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="phone">Phone</Label>
                  <Input id="phone" name="phone" type="tel" autoComplete="tel" maxLength={32} placeholder="+91 ..." />
                </div>
              </div>

              <div className="mt-4 space-y-1.5">
                <Label htmlFor="msg">Tell us about your packaging needs</Label>
                <Textarea id="msg" name="msg" required maxLength={1500} rows={5} value={requirements} onChange={e=>setRequirements(e.target.value)} placeholder="Box type, dimensions (L×W×H), quantity, printing requirements…" />
              </div>

              <Button type="submit" size="lg" className="mt-6 w-full bg-primary text-primary-foreground hover:opacity-90">
                Continue to WhatsApp
              </Button>
              <p className="mt-3 text-xs text-muted-foreground">By continuing, the details entered above will be included in a message on WhatsApp. <Link to="/privacy" className="underline">Privacy information</Link>.</p>
            </form>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-2">
            <div className="space-y-4">
              <InfoCard icon={Phone} title="Call us" body={<a className="hover:text-accent" href="tel:+919964462999">+91 99644 62999</a>} />
              <InfoCard icon={Mail} title="Email" body={<a className="break-all hover:text-accent" href="mailto:smartpackagingsolutions26@gmail.com">smartpackagingsolutions26@gmail.com</a>} />
              <InfoCard
                icon={MapPin}
                title="Visit our factory"
                body={<>#01, SY No.56, Soladevanahalli Village, Kumbarahalli Main Road,<br />Achit Nagar Post, Bengaluru — 560107</>}
              />
              <InfoCard icon={Clock} title="Working hours" body={<>Mon — Sat · 9:30 am — 7:00 pm</>} />
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}

function InfoCard({ icon: Icon, title, body }: { icon: React.ComponentType<{ className?: string }>; title: string; body: React.ReactNode }) {
  return (
    <div className="flex gap-4 rounded-none border border-border bg-card p-5 shadow-soft">
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground">
        <Icon className="h-5 w-5" />
      </div>
      <div>
        <div className="font-semibold text-primary">{title}</div>
        <div className="mt-0.5 text-sm text-muted-foreground">{body}</div>
      </div>
    </div>
  );
}

