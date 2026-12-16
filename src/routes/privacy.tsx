import { createFileRoute, Link } from "@tanstack/react-router";
export const Route=createFileRoute("/privacy")({component:PrivacyPage});
function PrivacyPage(){
 return <div className="bg-background">
  <section className="quote-hero"><div className="cinema-wrap"><p className="cinema-kicker"><span/> WEBSITE INFORMATION</p><h1>Privacy information</h1><p>How the website handles enquiries and interactive tools.</p></div></section>
  <section className="sps-container py-10 sm:py-16 max-w-3xl space-y-8 text-foreground">
   <article><h2 className="text-2xl font-semibold text-primary">Enquiries and contact details</h2><p className="mt-3 leading-relaxed">The quotation form prepares a WhatsApp message using the name, company, email, phone number and packaging details you enter. Selecting Continue to WhatsApp opens the external service with the prepared text; review the message before sending it. You may also contact the business by phone or email. Only share information needed for your enquiry.</p></article>
   <article><h2 className="text-2xl font-semibold text-primary">Box Studio and artwork</h2><p className="mt-3 leading-relaxed">Carton dimensions and artwork are processed in your browser for the illustrative preview. Your selected artwork is not uploaded by Box Studio; if you choose to attach it to a WhatsApp enquiry, that service handles the attachment. Downloaded specification PDFs stay on your device unless you share them.</p></article>
   <article><h2 className="text-2xl font-semibold text-primary">Website hosting and external services</h2><p className="mt-3 leading-relaxed">The site is hosted on Vercel. Web hosting and external services may process technical information needed to deliver and secure their services. When you follow WhatsApp or email links, the respective provider's privacy terms apply. The website does not require an account to browse its packaging information. If the site owner enables website analytics, the implementation is configured to exclude URL query parameters from page-view events and does not attach enquiry form fields to its optional conversion events.</p></article>
   <article><h2 className="text-2xl font-semibold text-primary">Contact and privacy questions</h2><p className="mt-3 leading-relaxed">For questions about this notice or information you have shared with the business, email <a className="underline break-all" href="mailto:smartpackagingsolutions26@gmail.com">smartpackagingsolutions26@gmail.com</a> or visit the <Link className="underline" to="/contact">contact page</Link>.</p></article>
  </section>
 </div>
}
