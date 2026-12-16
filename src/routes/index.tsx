import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import Journey from "@/packaging/Journey";
import BoxStudio from "@/packaging/BoxStudio";
import Industries from "@/packaging/Industries";
import { PackagingFAQ } from "@/components/PackagingFAQ";
import "./cinematic.css";
import "./immersive.css";

export const Route=createFileRoute("/")({
 head:()=>({meta:[{title:"Smart Packaging Solutions | Corrugated Packaging, Bengaluru"},{name:"description",content:"Explore the engineering behind corrugated packaging. Build a custom carton concept, download a specification brief and request a quote from Smart Packaging Solutions, Bengaluru."}]}),
 component:HomePage
});
const products=[
 {title:"Shipping cartons",desc:"Custom regular slotted and multi-wall cartons for transport and storage.",img:"hero",link:"Shipping carton"},
 {title:"Mailers & inserts",desc:"Die-cut formats and protective fit around your products.",img:"industry-ecommerce",link:"Mailer or insert"},
 {title:"Printed packaging",desc:"Branded presentations and outer cartons built to your artwork.",img:"industry-fmcg",link:"Printed packaging"}
];
function HomePage(){return <div className="sps-v3">
 <Journey/>
 <section className="v3-statement v3-wrap">
  <div><p className="v3-kicker dark"><span/> WHAT WE DO</p><h2>Good packaging starts with <em>your product.</em></h2></div>
  <div className="v3-statement-copy"><p>We work with your dimensions, weight, artwork and distribution requirements to specify corrugated solutions for business. From the product inside to the journey ahead.</p><Link to="/about" className="v3-link dark">About Smart Packaging Solutions <ArrowUpRight size={17}/></Link></div>
 </section>
 <BoxStudio/>
 <Industries/>
 <section className="v3-products v3-wrap">
  <div className="v3-section-heading"><div><p className="v3-kicker dark"><span/> THE PACKAGING RANGE</p><h2>Form. Function. <em>Fit.</em></h2></div><Link to="/products" className="v3-link dark">Explore all products <ArrowUpRight size={17}/></Link></div>
  <div className="v3-product-grid">{products.map(p=><a key={p.title} href={"/contact?spec="+encodeURIComponent(p.link+" enquiry")}><div className="v3-product-image"><img src={"/cinematic/"+p.img+".webp"} loading="lazy" alt={p.title+" concept"}/><span><ArrowUpRight size={22}/></span></div><h3>{p.title}</h3><p>{p.desc}</p></a>)}</div>
 </section>
 <PackagingFAQ/>
 <section className="v3-closing"><div className="v3-wrap"><div><p className="v3-kicker"><span/> LET'S TALK PACKAGING</p><h2>What will you ship <em>next?</em></h2></div><div><p>Share your product, carton dimensions and order volume. Let’s discuss a packaging solution built around them.</p><Link to="/contact" className="v3-btn accent">Start an enquiry <ArrowUpRight size={18}/></Link><a className="v3-closing-phone" href="tel:+919964462999">Call +91 99644 62999 <ArrowRight size={16}/></a></div></div></section>
 </div>}
