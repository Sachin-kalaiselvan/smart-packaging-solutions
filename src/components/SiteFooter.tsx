import { Link } from "@tanstack/react-router";
import { Mail, Phone, MapPin, MessageCircle } from "lucide-react";
import logo from "@/assets/logo.jpeg";

export function SiteFooter() {
  return (
    <footer className="bg-gradient-navy text-primary-foreground">
      <div className="sps-container py-12 lg:py-14">
        <div className="grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-4">
          <div className="col-span-2 lg:col-span-1">
            <div className="flex items-center gap-3">
              <img src={logo} alt="Smart Packaging Solutions" className="h-12 w-12 rounded-full ring-2 ring-accent/40" />
              <div>
                <div className="font-display font-bold">SMART</div>
                <div className="text-[10px] tracking-[0.18em] text-[#d6f44b]">PACKAGING SOLUTIONS</div>
              </div>
            </div>
            <p className="mt-4 text-sm text-primary-foreground/70">
              Custom carton and corrugated packaging for business customers in Bengaluru.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-[#d6f44b]">Explore</h4>
            <ul className="mt-4 space-y-2 text-sm text-primary-foreground/80">
              <li><Link to="/products" className="hover:text-[#d6f44b]">Products</Link></li>
              <li><Link to="/services" className="hover:text-[#d6f44b]">Services</Link></li>
              <li><Link to="/about" className="hover:text-[#d6f44b]">About Us</Link></li>
              <li><Link to="/pricing" className="hover:text-[#d6f44b]">Pricing &amp; quotes</Link></li>
              <li><Link to="/contact" className="hover:text-[#d6f44b]">Get a Quote</Link></li>
              <li><Link to="/privacy" className="hover:text-[#d6f44b]">Privacy information</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-[#d6f44b]">Capabilities</h4>
            <ul className="mt-4 space-y-2 text-sm text-primary-foreground/80">
              <li>Corrugated Boxes</li>
              <li>Mono Cartons</li>
              <li>E-commerce Packaging</li>
              <li>Custom Printing</li>
            </ul>
          </div>

          <div className="col-span-2 lg:col-span-1">
            <h4 className="text-sm font-semibold text-[#d6f44b]">Reach Us</h4>
            <ul className="mt-4 space-y-3 text-sm text-primary-foreground/80">
              <li className="flex gap-2"><MapPin className="h-4 w-4 mt-0.5 text-[#d6f44b] shrink-0" /># 01, SY No.56, Soladevanahalli Village, Kumbarahalli Main Road, Achit Nagar Post, Bengaluru — 560107</li>
              <li className="flex gap-2"><Phone className="h-4 w-4 text-[#d6f44b] shrink-0" /><a href="tel:+919964462999" className="hover:text-[#d6f44b]">+91 99644 62999</a></li>
              <li className="flex gap-2"><MessageCircle className="h-4 w-4 text-[#d6f44b] shrink-0" /><a href="https://wa.me/919964462999?text=Hello%20Smart%20Packaging%20Solutions%2C%20I%20would%20like%20a%20quotation." target="_blank" rel="noopener noreferrer" className="hover:text-[#d6f44b]">Chat on WhatsApp</a></li>
              <li className="flex gap-2"><Mail className="h-4 w-4 text-[#d6f44b] shrink-0" /><a href="mailto:smartpackagingsolutions26@gmail.com" className="break-all hover:text-[#d6f44b]">smartpackagingsolutions26@gmail.com</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-9 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-primary-foreground/10 pt-6 text-xs text-primary-foreground/60">
          <p>© {new Date().getFullYear()} Smart Packaging Solutions. All rights reserved.</p>
          <p>GSTIN: 29AFXFS3689D1Z2</p>
        </div>
      </div>
    </footer>
  );
}

