import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { ArrowDown, ArrowDownRight, ArrowLeft, ArrowRight, ArrowUpRight, RotateCcw } from "lucide-react";
import "./cinematic.css";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    {title:"Smart Packaging Solutions | Engineered Corrugated Packaging, Bengaluru"},
    {name:"description",content:"Custom corrugated cartons, printed packaging and die-cut formats in Bengaluru. Explore corrugated engineering and build your packaging brief."},
  ]}),
  component: HomePage,
});

const asset=(name:string)=>"/cinematic/"+name+".webp";
const chapters=[
  { image:"reels", label:"01 / The material", title:"It begins with paper.", detail:"Kraft liner and fluting medium are selected around the weight, handling and journey of your product." },
  { image:"flute", label:"02 / The structure", title:"Strength has a shape.", detail:"Fluted paper bonded between liners creates a lightweight structure. Board construction and grade determine how it performs." },
  { image:"conversion", label:"03 / The conversion", title:"Made to protect.", detail:"Printing, scoring, cutting and joining turn a sheet into a carton engineered around your product." },
];
const clamp=(n:number,min=0,max=1)=>Math.max(min,Math.min(max,n));
function Hero(){
  const scene=useRef<HTMLElement>(null);
  const onMove=(e:PointerEvent<HTMLElement>)=>{
    if(e.pointerType!=="mouse"||window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;
    const r=e.currentTarget.getBoundingClientRect();
    scene.current?.style.setProperty("--mx",((e.clientX-r.left)/r.width-.5)*16+"px");
    scene.current?.style.setProperty("--my",((e.clientY-r.top)/r.height-.5)*12+"px");
  };
  useEffect(()=>{
    const update=()=>scene.current?.style.setProperty("--hero-scroll",Math.min(window.scrollY,700)*.17+"px");
    window.addEventListener("scroll",update,{passive:true});update();return()=>window.removeEventListener("scroll",update);
  },[]);
  return <section className="sps-hero" ref={scene} onPointerMove={onMove} onPointerLeave={()=>{scene.current?.style.setProperty("--mx","0px");scene.current?.style.setProperty("--my","0px")}}>
    <picture><source media="(max-width: 760px)" srcSet={asset("hero-mobile")}/><img className="hero-plate" src={asset("hero")} alt="Conceptual studio photograph of an open, floating corrugated carton" fetchPriority="high" width={1672} height={941}/></picture>
    <div className="hero-shade"/>
    <div className="hero-content cinema-wrap">
      <p className="cinema-kicker"><span/> CORRUGATED PACKAGING · BENGALURU</p>
      <h1>More than<br/>a <i>box.</i></h1>
      <p className="hero-intro">Engineered to protect. Made around what you ship.<br className="desktop-break"/> Custom corrugated packaging for business.</p>
      <div className="hero-actions"><Link to="/contact" className="cinema-btn lime">Request a quote <ArrowUpRight size={19}/></Link><a className="cinema-text-link" href="#journey">Explore the science <ArrowDownRight size={19}/></a></div>
    </div>
    <div className="hero-bottom cinema-wrap"><a href="#journey" className="scroll-cue"><span><ArrowDown size={18}/></span> Scroll to explore</a></div>
  </section>
}
function Journey(){
  const ref=useRef<HTMLElement>(null), sticky=useRef<HTMLDivElement>(null), [active,setActive]=useState(0);
  const [reduced,setReduced]=useState(false);
  
  useEffect(()=>{
    const media=window.matchMedia("(prefers-reduced-motion: reduce)");
    let pending=0;
    const update=()=>{
      pending=0; const el=ref.current, pin=sticky.current;if(!el||!pin)return;
      const rect=el.getBoundingClientRect();
      document.body.classList.toggle("sps-journey-active",rect.top<=76&&rect.bottom>=window.innerHeight-12);
      if(media.matches)return;
      const distance=el.offsetHeight-pin.offsetHeight;
      const p=clamp((76-el.getBoundingClientRect().top)/Math.max(distance,1)); 
      const frame=p*2, idx=Math.round(frame);
      setActive(old=>old===idx?old:idx);
      pin.style.setProperty("--journey-progress",String(p));
      const layers=pin.querySelectorAll<HTMLElement>(".journey-plate");
      layers.forEach((node,i)=>{
        const delta=Math.abs(frame-i);
        node.style.opacity=String(clamp(1-delta));
        node.style.transform="scale("+(1.035+delta*.09+p*.055)+") translateX("+((frame-i)*-2)+"%)";
      });
    };
    const queue=()=>{if(!pending)pending=requestAnimationFrame(update)};
    const motion=()=>{setReduced(media.matches);queue()};
    motion();window.addEventListener("scroll",queue,{passive:true});window.addEventListener("resize",queue);media.addEventListener("change",motion);queue();
    return()=>{document.body.classList.remove("sps-journey-active");cancelAnimationFrame(pending);window.removeEventListener("scroll",queue);window.removeEventListener("resize",queue);media.removeEventListener("change",motion)};
  },[]);
  const go=(i:number)=>{
    if(reduced){setActive(i);return}
    const el=ref.current,pin=sticky.current;if(!el||!pin)return;
    window.scrollTo({top:window.scrollY+el.getBoundingClientRect().top-76+(el.offsetHeight-pin.offsetHeight)*i/2,behavior:"smooth"});
  };
  return <section id="journey" className="journey-section" ref={ref}>
    <div className="journey-pin" ref={sticky}>
      <div className="journey-visual">
        {chapters.map((c,i)=><img key={c.image+"-"+i} className="journey-plate" src={asset(c.image)} alt="" aria-hidden="true" style={{opacity:reduced?(active===i?1:0):(i===0?1:0)}} loading="eager" width={1600} height={900}/>)}
      </div>
      <div className="journey-gradient"/>
      <div className="cinema-wrap journey-inner">
        <div className="journey-heading"><p className="cinema-kicker"><span/> FROM PAPER TO PACKAGING</p><span className="journey-count">0{active+1}<small> / 03</small></span></div>
        <div className="journey-story" key={active}>
          <p className="chapter-name">{chapters[active].label}</p>
          <h2>{chapters[active].title}</h2>
          <p>{chapters[active].detail}</p>
        </div>
        <div className="journey-controls">
          <div className="chapter-tabs" role="group" aria-label="Manufacturing chapters">{chapters.map((c,i)=><button type="button" key={c.label} aria-pressed={i===active} onClick={()=>go(i)}><span className="tab-track"/>{c.label.split(" / ")[1]}</button>)}</div>
          <span className="journey-note">Illustrative manufacturing scenes</span>
        </div>
      </div>
    </div>
  </section>
}
type BoxStyle=CSSProperties & Record<string,string|number>;
function BoxLab(){
  const [length,setLength]=useState(400),[width,setWidth]=useState(300),[height,setHeight]=useState(250),[ply,setPly]=useState("5"),[opened,setOpened]=useState(true);
  const [angle,setAngle]=useState({x:-22,y:-35});
  const start=useRef<{x:number;y:number;rx:number;ry:number}|null>(null);
  const highest=Math.max(length,width,height);
  const scale=230/highest;
  const vars:BoxStyle={"--bw":length*scale+"px","--bd":width*scale+"px","--bh":height*scale+"px","--rx":angle.x+"deg","--ry":angle.y+"deg","--flap-angle":opened?"-35deg":"90deg","--flap-side":opened?"-42deg":"89deg","--edge":ply==="3"?"2px":ply==="5"?"4px":"6px"};
  const onDown=(e:PointerEvent<HTMLDivElement>)=>{
    if(e.pointerType==="touch")return;
    e.currentTarget.setPointerCapture(e.pointerId);start.current={x:e.clientX,y:e.clientY,rx:angle.x,ry:angle.y};
  };
  const onMove=(e:PointerEvent<HTMLDivElement>)=>{if(!start.current)return;setAngle({x:clamp(start.current.rx-(e.clientY-start.current.y)*.35,-75,25),y:start.current.ry+(e.clientX-start.current.x)*.5})};
  const spec=`Corrugated carton enquiry: ${length} × ${width} × ${height} mm (L × W × H), ${ply}-ply. Please confirm suitable board grade, strength, MOQ and quotation. Quantity: `;
  return <section id="box-lab" className="boxlab-section">
    <div className="cinema-wrap">
      <div className="section-intro"><div><p className="cinema-kicker dark"><span/> THE BOX LAB</p><h2>Make it <i>yours.</i></h2></div><p>Start with the dimensions of your product. Explore a carton in three dimensions and send your specification to our team.</p></div>
      <div className="lab-grid">
        <div className="lab-visual" style={vars}>
          <div className="lab-top"><span>RSC CARTON / CONCEPT MODEL</span><span>{ply} PLY</span></div>
          <div className="box-view" onPointerDown={onDown} onPointerMove={onMove} onPointerUp={()=>start.current=null} onPointerCancel={()=>start.current=null} onLostPointerCapture={()=>start.current=null} role="img" aria-label={`Interactive ${length} by ${width} by ${height} millimetre carton concept, ${ply} ply`}>
            <div className="box-shadow"/>
            <div className="carton">
              <div className="carton-face carton-front"><span>SMART<br/><small>PACKAGING SOLUTIONS</small></span></div><div className="carton-face carton-back"/><div className="carton-face carton-left"/><div className="carton-face carton-right"/><div className="carton-face carton-bottom"/>
              <div className="carton-flap flap-front"/><div className="carton-flap flap-back"/><div className="carton-flap flap-left"/><div className="carton-flap flap-right"/>
            </div>
          </div>
          <div className="lab-bottom"><div className="rotation-controls"><button type="button" aria-label="Rotate carton left" onClick={()=>setAngle(a=>({...a,y:a.y-45}))}><ArrowLeft size={17}/></button><button type="button" aria-label="Reset carton rotation" onClick={()=>setAngle({x:-22,y:-35})}><RotateCcw size={17}/></button><button type="button" aria-label="Rotate carton right" onClick={()=>setAngle(a=>({...a,y:a.y+45}))}><ArrowRight size={17}/></button></div><span>DRAG TO ROTATE</span><button type="button" className="flap-toggle" onClick={()=>setOpened(o=>!o)}>{opened?"Close box":"Open box"}</button></div>
        </div>
        <div className="lab-spec">
          <h3>Configure your carton</h3>
          <p>Internal dimensions (mm)</p>
          {[[ "Length",length,setLength],["Width",width,setWidth],["Height",height,setHeight]].map(([label,value,set])=><label className="dimension" key={String(label)}><span>{String(label)} <output>{Number(value)} mm</output></span><input type="range" min={100} max={600} step={10} value={Number(value)} onChange={e=>(set as (n:number)=>void)(Number(e.target.value))}/></label>)}
          <fieldset className="ply-options"><legend>Board construction</legend>{["3","5","7"].map(p=><button key={p} type="button" aria-pressed={p===ply} onClick={()=>setPly(p)}>{p}-ply</button>)}</fieldset>
          <p className="lab-disclaimer">Concept preview, not a structural calculation. Final board grade, strength and availability are confirmed with your enquiry.</p>
          <a href={"/contact?spec="+encodeURIComponent(spec)} className="cinema-btn ink">Request this specification <ArrowUpRight size={18}/></a>
        </div>
      </div>
    </div>
  </section>
}
const applications=[
  ["Shipping cartons","Regular slotted boxes for distribution and transit."],
  ["Die-cut mailers & inserts","Custom shapes for presentation and fit."],
  ["Printed packaging","Artwork-led packaging that carries your brand."],
];
function HomePage(){
  return <div className="cinematic-home">
    <Hero/>
    <section className="manifesto"><div className="cinema-wrap manifesto-inner"><p className="cinema-kicker dark"><span/> THE PURPOSE OF PACKAGING</p><div><h2>Every product has a journey.<br/><em>Protect it.</em></h2><p>From the first pack-out to the final delivery, the right carton makes a difference. We work with your requirements to specify dimensions, board construction and finishing for the way your product travels.</p></div></div></section>
    <Journey/>
    <BoxLab/>
    <section className="range-section" id="packaging">
      <div className="cinema-wrap range-intro"><div><p className="cinema-kicker dark"><span/> PACKAGING SOLUTIONS</p><h2>Form meets<br/>function.</h2></div><Link to="/products" className="cinema-text-link dark">Explore products <ArrowUpRight size={18}/></Link></div>
      <figure className="range-photo"><img src={asset("product")} alt="Concept product photograph of a shipping carton, die-cut mailer and printed carton" loading="lazy" width={1600} height={900}/></figure>
      <div className="cinema-wrap range-labels">{applications.map(([title,description])=><Link to="/products" key={title}><div><h3>{title}</h3><p>{description}</p></div><ArrowUpRight size={20}/></Link>)}</div>
    </section>
    <section className="closing-section"><div className="cinema-wrap closing-inner"><div><p className="cinema-kicker"><span/> LET'S TALK PACKAGING</p><h2>What will<br/>you ship <i>next?</i></h2></div><div><p>Share the product, dimensions, order volume and destination. Let’s discuss a packaging solution built around them.</p><Link to="/contact" className="cinema-btn lime">Start an enquiry <ArrowUpRight size={19}/></Link><p className="closing-location">Bengaluru, Karnataka · India</p></div></div></section>
  </div>
}
