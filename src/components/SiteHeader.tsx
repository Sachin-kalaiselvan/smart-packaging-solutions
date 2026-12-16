import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import logo from "@/assets/logo.jpeg";

const nav = [
  { to: "/", label: "Home", hash: undefined },
  { to: "/products", label: "Products" },
  { to: "/", label: "Industries", hash: "industries" },
  { to: "/", label: "Box Studio", hash: "box-lab" },
  { to: "/services", label: "Services" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;
export function SiteHeader(){
  const [open,setOpen]=useState(false);
  useEffect(()=>{const close=(e:KeyboardEvent)=>{if(e.key==="Escape")setOpen(false)};window.addEventListener("keydown",close);return()=>window.removeEventListener("keydown",close)},[]);
  return <header className="premium-header">
    <div className="premium-nav-inner">
      <Link to="/" className="premium-brand" onClick={()=>setOpen(false)}><img src={logo} alt="" width={48} height={48}/><div><strong>SMART</strong><span>PACKAGING SOLUTIONS</span></div></Link>
      <nav className="premium-desktop-nav" aria-label="Main navigation">{nav.map(n=><Link to={n.to} hash={"hash" in n?n.hash:undefined} key={n.label} activeOptions={{exact:n.to==="/"}} activeProps={{className:"hash" in n&&n.hash?"":"is-active"}}>{n.label}</Link>)}</nav>
      <Link to="/contact" className="premium-quote">Get a quote <ArrowUpRight size={17}/></Link>
      <button type="button" className="premium-menu" onClick={()=>setOpen(o=>!o)} aria-expanded={open} aria-controls="mobile-navigation" aria-label={open?"Close navigation":"Open navigation"}>{open?<X size={25}/>:<Menu size={25}/>}</button>
    </div>
    {open&&<nav className="premium-mobile-nav" id="mobile-navigation" aria-label="Mobile navigation">{nav.map(n=><Link key={n.label} to={n.to} hash={"hash" in n?n.hash:undefined} onClick={()=>setOpen(false)}>{n.label}<ArrowUpRight size={17}/></Link>)}<a href="https://wa.me/919964462999?text=Hello%20Smart%20Packaging%20Solutions%2C%20I%20would%20like%20a%20quotation." target="_blank" rel="noopener noreferrer" onClick={()=>setOpen(false)}>Chat on WhatsApp <ArrowUpRight size={17}/></a><Link to="/contact" className="premium-quote" onClick={()=>setOpen(false)}>Get a quote <ArrowUpRight size={17}/></Link></nav>}
  </header>;
}
