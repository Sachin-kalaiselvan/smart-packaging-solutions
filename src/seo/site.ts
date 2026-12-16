export const SITE = "https://www.smartpackagingsolutions.in";
export const NAME = "Smart Packaging Solutions";
export const SOCIAL_IMAGE = SITE + "/brand/social-preview.jpg";

export const FAQ = [
  { question: "Where is Smart Packaging Solutions located?", answer: "Smart Packaging Solutions is based in Soladevanahalli, Bengaluru, Karnataka, India. Contact the team for factory visits or a packaging enquiry." },
  { question: "What types of corrugated packaging can I enquire about?", answer: "We discuss 3-ply, 5-ply and 7-ply corrugated cartons, shipping boxes, custom printed and die-cut formats, mailers and inserts. Availability and manufacturing feasibility are confirmed for your specification." },
  { question: "How do I request a custom corrugated box quotation?", answer: "Share the internal length, width and height, product weight, required board or strength, order quantity, printing and delivery requirements through the enquiry page or WhatsApp." },
  { question: "What is the difference between 3-ply, 5-ply and 7-ply corrugated board?", answer: "3-ply is single-wall, 5-ply is double-wall, and 7-ply is triple-wall. Suitable board depends on product weight, stacking and transit requirements, not ply count alone." },
  { question: "Can I design a carton or upload my logo?", answer: "The Box Studio lets you explore carton formats, dimensions, ply, flute and artwork and download a specification brief. It is an illustrative concept, not a guaranteed structural or production specification." },
  { question: "What is the minimum order quantity and delivery time?", answer: "Minimum order quantity, pricing and lead time depend on the specifications and production requirements. The team confirms them in your quotation." },
] as const;

export const pages = {
  "/": {title:"Corrugated Box & Packaging Solutions in Bengaluru | Smart Packaging Solutions", description:"Smart Packaging Solutions in Bengaluru offers custom corrugated packaging enquiries, 3-, 5- and 7-ply carton concepts, printed boxes and packaging specifications. Request a quote.", name:"Home"},
  "/products": {title:"Custom Corrugated Boxes & Packaging Products | Smart Packaging Solutions", description:"Explore 3-ply, 5-ply and 7-ply corrugated cartons, shipping boxes, printed packaging, mailers and inserts. Discuss custom packaging in Bengaluru.", name:"Products"},
  "/services": {title:"Custom Carton & Packaging Services in Bengaluru | Smart Packaging Solutions", description:"Discuss packaging specification, board selection, samples, artwork, production and dispatch with Smart Packaging Solutions in Bengaluru.", name:"Services"},
  "/about": {title:"About Smart Packaging Solutions | Bengaluru Packaging Business", description:"Learn about Smart Packaging Solutions and its specification-led approach to corrugated cartons, material selection and quality expectations in Bengaluru.", name:"About"},
  "/pricing": {title:"Custom Corrugated Box Pricing & Quotes | Smart Packaging Solutions", description:"Learn what affects corrugated box pricing: dimensions, board specification, printing, quantity and delivery. Request a specification-based quotation.", name:"Pricing"},
  "/contact": {title:"Contact & Request a Packaging Quote | Smart Packaging Solutions, Bengaluru", description:"Contact Smart Packaging Solutions to discuss custom corrugated carton and packaging requirements in Bengaluru. Enquire by WhatsApp, phone or email.", name:"Contact"},
  "/privacy": {title:"Website Privacy Information | Smart Packaging Solutions", description:"Understand how website enquiries, Box Studio artwork, WhatsApp links and standard website hosting work, and how to contact Smart Packaging Solutions about privacy.", name:"Privacy"},
} as const;

export type PagePath = keyof typeof pages;
export function pageInfo(rawPath: string) {
  const path = (rawPath.replace(/\/$/, "") || "/") as PagePath;
  const page = pages[path];
  return page ? {...page, path, url:SITE + (path === "/" ? "/" : path), robots:"index, follow, max-image-preview:large"} :
    {title:"Page not found | Smart Packaging Solutions", description:"The requested page could not be found.", name:"Page not found", path:"/404", url:SITE+"/404", robots:"noindex, follow"};
}

const business = {
  "@type":"LocalBusiness", "@id": SITE + "/#business", name:NAME, url:SITE+"/",
  description:"Custom corrugated carton and packaging enquiries for business customers in Bengaluru.",
  image:SOCIAL_IMAGE, logo:SITE+"/brand/logo.jpg",
  telephone:"+91 99644 62999", email:"smartpackagingsolutions26@gmail.com",
  address:{"@type":"PostalAddress",streetAddress:"#01, SY No.56, Soladevanahalli Village, Kumbarahalli Main Road, Achit Nagar Post",addressLocality:"Bengaluru",addressRegion:"Karnataka",postalCode:"560107",addressCountry:"IN"},
  openingHoursSpecification:{"@type":"OpeningHoursSpecification",dayOfWeek:["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],opens:"09:30",closes:"19:00"},
  areaServed:{"@type":"City",name:"Bengaluru"},
  hasOfferCatalog:{"@type":"OfferCatalog",name:"Packaging enquiries",itemListElement:[
    {"@type":"OfferCatalog",name:"Corrugated carton formats",itemListElement:["3-ply corrugated cartons","5-ply corrugated cartons","7-ply and heavy-duty packaging","Printed and die-cut packaging"].map(name=>({"@type":"Offer",itemOffered:{"@type":"Service",name}}))}
  ]}
};
export function structuredData(path: string) {
  const p=pageInfo(path);
  if(p.robots.startsWith("noindex"))return null;
  const graph: Record<string,unknown>[] = [business, {"@type":"WebSite","@id":SITE+"/#website",url:SITE+"/",name:NAME,publisher:{"@id":SITE+"/#business"},inLanguage:"en-IN"},
    {"@type":p.path==="/contact"?"ContactPage":p.path==="/about"?"AboutPage":"WebPage","@id":p.url+"#webpage",url:p.url,name:p.title,description:p.description,isPartOf:{"@id":SITE+"/#website"},about:{"@id":SITE+"/#business"},inLanguage:"en-IN"}];
  if(p.path!=="/")graph.push({"@type":"BreadcrumbList",itemListElement:[{"@type":"ListItem",position:1,name:"Home",item:SITE+"/"},{"@type":"ListItem",position:2,name:p.name,item:p.url}]});
  if(p.path==="/")graph.push({"@type":"FAQPage","@id":SITE+"/#faq",mainEntity:FAQ.map(f=>({"@type":"Question",name:f.question,acceptedAnswer:{"@type":"Answer",text:f.answer}}))});
  return {"@context":"https://schema.org","@graph":graph};
}
