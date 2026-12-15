import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import "@/routes/cinematic.css";
type Item={title:string;description:string};
export function EditorialPage({eyebrow,title,description,image,items,sectionTitle}:{eyebrow:string;title:string;description:string;image:string;items:Item[];sectionTitle:string}){
 return <div className="sps-editorial cinematic-home">
  <section className="editorial-hero">
   <img src={"/cinematic/"+image+".webp"} alt="" aria-hidden="true" width={1600} height={900}/>
   <div className="editorial-shade"/>
   <span className="editorial-caption">Illustrative imagery</span>
   <div className="cinema-wrap editorial-title">
    <p className="cinema-kicker"><span/>{eyebrow}</p><h1>{title}</h1><p>{description}</p>
    <Link to="/contact" className="cinema-btn lime">Request a quote <ArrowUpRight size={18}/></Link>
   </div>
  </section>
  <section className="editorial-body cinema-wrap">
   <h2>{sectionTitle}</h2>
   <div className="editorial-list">{items.map(item=><article key={item.title}><h3>{item.title}</h3><p>{item.description}</p></article>)}</div>
  </section>
  <section className="editorial-cta"><div className="cinema-wrap"><div><h2>Let’s talk<br/>packaging.</h2><p>Give us your specification. We’ll discuss what works for your application.</p></div><Link to="/contact" className="cinema-btn lime">Start an enquiry <ArrowUpRight size={18}/></Link></div></section>
 </div>
}
