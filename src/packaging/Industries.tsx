import {useState} from "react";
import {ArrowUpRight, ChevronLeft, ChevronRight} from "lucide-react";

const sectors=[
 {name:"Automotive",image:"automotive",heading:"Protection for precision.",overview:"Packaging for component movement, service parts and distribution. Specify the load, surface protection and stacking conditions before the carton is designed.",focus:["Heavy-duty board options","Custom corrugated partitions","Handling and stacking needs"],format:"Automotive component packaging"},
 {name:"E-commerce",image:"ecommerce",heading:"Unboxing starts here.",overview:"Right-sized mailers and shipping cartons for fulfilment, presentation and delivery. Balance material, product fit and handling requirements.",focus:["Die-cut mailer concepts","Right-sized shipping cartons","Artwork and brand presentation"],format:"E-commerce mailers and cartons"},
 {name:"Electronics",image:"electronics",heading:"Every detail protected.",overview:"Packaging concepts for sensitive devices and components. Discuss cushioning, fit and any electrostatic protection requirements separately.",focus:["Custom-fit inserts","Protective transit cartons","Product-specific cushioning"],format:"Electronics transit packaging"},
 {name:"Food & produce",image:"food",heading:"Designed for the journey.",overview:"Outer transit cartons for food businesses and produce distribution. Share moisture, ventilation, handling and compliance requirements for the intended application.",focus:["Outer transit cartons","Ventilation and partition concepts","Storage and distribution requirements"],format:"Food and produce outer transit cartons"},
 {name:"FMCG",image:"fmcg",heading:"From shelf to shipment.",overview:"Printed or plain cartons for consumer product distribution and retail presentation. Confirm artwork, shelf dimensions and packing quantities.",focus:["Printed packaging concepts","Retail-ready displays","Bulk and retail distribution"],format:"FMCG retail and transit packaging"},
 {name:"Industrial",image:"industrial",heading:"Ready for demanding loads.",overview:"Specification-led cartons for industrial parts, equipment and materials. Confirm weight, lifting, stacking and transit conditions with the packaging team.",focus:["Multi-wall board concepts","Heavy-duty carton designs","Custom inserts and partitions"],format:"Industrial component packaging"},
];
export default function Industries(){
 const [i,setI]=useState(0);const sector=sectors[i];
 return <section id="industries" className="v3-industries">
  <div className="v3-wrap">
   <div className="v3-section-heading"><div><p className="v3-kicker dark"><span/> INDUSTRIES &amp; APPLICATIONS</p><h2>One material.<br/><em>Many journeys.</em></h2></div><p>Packaging needs change with the product. Explore applications and start a conversation about the demands of your industry.</p></div>
   <div className="v3-sector-tabs" role="group" aria-label="Choose an industry">{sectors.map((s,n)=><button key={s.name} aria-pressed={n===i} onClick={()=>setI(n)}>{s.name}</button>)}</div>
   <article className="v3-sector-panel" key={sector.name}>
    <div className="v3-sector-visual"><img src={"/cinematic/industry-"+sector.image+".webp"} loading="lazy" alt={"Illustrative "+sector.name+" corrugated packaging concept"}/><span>ILLUSTRATIVE APPLICATION</span></div>
    <div className="v3-sector-copy"><p className="v3-kicker dark"><span/>{sector.name}</p><h3>{sector.heading}</h3><p>{sector.overview}</p><ul>{sector.focus.map(f=><li key={f}>{f}</li>)}</ul><a className="v3-btn ink" href={"/contact?spec="+encodeURIComponent(sector.format+" enquiry. Please confirm suitable construction, dimensions and quotation.")}>Discuss your application <ArrowUpRight size={18}/></a><div className="v3-sector-nav"><button onClick={()=>setI((i+5)%6)} aria-label="Previous industry"><ChevronLeft size={19}/></button><span>0{i+1} / 06</span><button onClick={()=>setI((i+1)%6)} aria-label="Next industry"><ChevronRight size={19}/></button></div></div>
   </article>
  </div>
 </section>
}
