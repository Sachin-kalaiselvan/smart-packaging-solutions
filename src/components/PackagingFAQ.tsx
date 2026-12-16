import { FAQ } from "@/seo/site";
import { ChevronDown } from "lucide-react";

export function PackagingFAQ(){
 return <section id="faq" className="v3-wrap sps-faq" aria-labelledby="faq-heading">
   <div><p className="v3-kicker dark"><span/> PACKAGING QUESTIONS</p>
   <h2 id="faq-heading">Questions, answered.</h2>
   <p>Practical information about corrugated board, custom cartons and getting a quotation.</p></div>
   <div className="sps-faq-list">{FAQ.map(f=><details key={f.question}><summary>{f.question}<ChevronDown size={20} aria-hidden="true"/></summary><p>{f.answer}</p></details>)}</div>
 </section>
}
