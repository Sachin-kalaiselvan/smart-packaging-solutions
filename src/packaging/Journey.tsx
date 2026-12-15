import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowDown, ArrowUpRight, ChevronRight, SkipForward } from "lucide-react";
import gsap from "gsap";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import type { JourneyWorld } from "./world";

const chapters=[
  {nav:"The carton",kicker:"SMART PACKAGING SOLUTIONS",title:["Built to","go further."],body:"Corrugated packaging engineered around what you ship, how it travels and where it needs to arrive.",fallback:"hero",detail:"Custom corrugated packaging · Bengaluru"},
  {nav:"The paper",kicker:"MATERIAL SELECTION",title:["It starts","with paper."],body:"Kraft liner and fluting medium form the foundation. Selected to suit the product, load and distribution requirements.",fallback:"reels",detail:"Illustrative reel and roller train"},
  {nav:"The structure",kicker:"CORRUGATED ENGINEERING",title:["Strength","has a shape."],body:"Alternating liners and flutes create a lightweight, layered structure. Explore the cross section of a double-wall board.",fallback:"flute",detail:"Five-ply board · enlarged cross-section"},
  {nav:"The conversion",kicker:"PRECISION CONVERSION",title:["A sheet","becomes a box."],body:"Scoring and cutting define the blank. Folding and joining create a carton with the dimensions and format your product requires.",fallback:"conversion",detail:"Conceptual folding demonstration"},
  {nav:"The result",kicker:"BUILT AROUND YOUR PRODUCT",title:["Ready for","the journey."],body:"Select your dimensions, board construction and finish. Our team can confirm the right specification for your application.",fallback:"product",detail:"Custom shipping carton · concept"}
];

export default function Journey(){
  const section=useRef<HTMLElement>(null),pin=useRef<HTMLDivElement>(null),canvas=useRef<HTMLDivElement>(null),world=useRef<JourneyWorld|null>(null),lenis=useRef<Lenis|null>(null),progress=useRef({p:0}),pointer=useRef({x:0,y:0});
  const [active,setActive]=useState(0),[ready,setReady]=useState(false),[reduced,setReduced]=useState(false),[failed,setFailed]=useState(false);
  const activeRef=useRef(0),reducedRef=useRef(false),isVisible=useRef(true);
  const update=(p:number)=>{
    const idx=Math.min(4,Math.max(0,Math.floor(p*4+.10)));
    if(idx!==activeRef.current){activeRef.current=idx;setActive(idx)}
    pin.current?.style.setProperty("--p",String(p));
    if(isVisible.current)world.current?.render(p,pointer.current.x,pointer.current.y);
  };
  useEffect(()=>{
    let stopped=false;
    const media=window.matchMedia("(prefers-reduced-motion: reduce)");
    const onMotion=()=>{reducedRef.current=media.matches;setReduced(media.matches);lenis.current?.destroy();lenis.current=null;if(!media.matches&&window.matchMedia("(pointer:fine)").matches){lenis.current=new Lenis({autoRaf:true,anchors:true,duration:.685,smoothWheel:true})}};
    onMotion();media.addEventListener("change",onMotion);
    const el=section.current,pinEl=pin.current,host=canvas.current;if(!el||!pinEl||!host)return;
    const scroll=()=>{
      const rect=el.getBoundingClientRect(),header=document.querySelector(".premium-header")?.getBoundingClientRect().height??76;
      document.body.classList.toggle("sps-journey-active",rect.top<=header+2&&rect.bottom>=window.innerHeight-8);
      if(reducedRef.current)return;
      const p=Math.max(0,Math.min(1,(header-rect.top)/Math.max(1,el.offsetHeight-pinEl.offsetHeight)));
      if(!isVisible.current)return;
      gsap.to(progress.current,{p,duration:.26,overwrite:true,ease:"power2.out",onUpdate:()=>update(progress.current.p)});
    };
    const io=new IntersectionObserver(([entry])=>{isVisible.current=entry.isIntersecting;if(entry.isIntersecting){scroll();update(progress.current.p)}},{rootMargin:"100px"});io.observe(el);
    const ro=new ResizeObserver(()=>{world.current?.resize();scroll()});ro.observe(host);
    let stillLoading=true;host.addEventListener("webglcontextlost",()=>{setFailed(true);setReady(false)});
    import("./world").then(({makeJourney})=>{
      if(stopped)return;
      try{world.current=makeJourney(host);world.current.render(progress.current.p,0,0);setReady(true);stillLoading=false}
      catch(e){console.warn("3D unavailable; using illustrative images",e);setFailed(true)}
    }).catch(()=>{if(!stopped)setFailed(true)});
    window.addEventListener("scroll",scroll,{passive:true});window.addEventListener("resize",scroll);scroll();
    return()=>{stopped=true;gsap.killTweensOf(progress.current);world.current?.dispose();world.current=null;io.disconnect();ro.disconnect();lenis.current?.destroy();lenis.current=null;media.removeEventListener("change",onMotion);window.removeEventListener("scroll",scroll);window.removeEventListener("resize",scroll);document.body.classList.remove("sps-journey-active");void stillLoading};
  // The refs capture the mutable scene without recreating its expensive GPU resources.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  },[]);
  const go=(i:number)=>{
    const el=section.current,p=pin.current;if(!el||!p)return;
    if(reduced){progress.current.p=i/4;activeRef.current=i;setActive(i);update(i/4);return}
    const header=document.querySelector(".premium-header")?.getBoundingClientRect().height??76;
    const top=window.scrollY+el.getBoundingClientRect().top-header+(el.offsetHeight-p.offsetHeight)*i/4;
    if(lenis.current)lenis.current.scrollTo(top,{duration:.68});else window.scrollTo({top,behavior:"smooth"});
  };
  const chapter=chapters[active];
  return <section id="engineering" className={"v3-story"+(reduced?" v3-reduced":"")} ref={section}>
    <div className="v3-pin" ref={pin} onPointerMove={e=>{if(e.pointerType==="mouse"&&!reduced){const r=e.currentTarget.getBoundingClientRect();pointer.current={x:(e.clientX-r.left)/r.width-.5,y:.5-(e.clientY-r.top)/r.height};if(isVisible.current)world.current?.render(progress.current.p,pointer.current.x,pointer.current.y)}}}>
      <div className="v3-scene">
        <img className={"v3-fallback"+(ready?" is-hidden":"")} src={"/cinematic/"+chapter.fallback+".webp"} alt="" aria-hidden="true"/>
        <div ref={canvas} className={"v3-webgl"+(ready?" is-ready":"")} role="img" aria-label={chapter.detail}/>
        <div className="v3-vignette"/>
      </div>
      <div className="v3-stage">
        <div className="v3-copy" key={active}>
          <p className="v3-kicker"><span/>{chapter.kicker}</p>
          {active===0?<h1>{chapter.title[0]}<br/><em>{chapter.title[1]}</em></h1>:<h2>{chapter.title[0]}<br/><em>{chapter.title[1]}</em></h2>}
          <p className="v3-description">{chapter.body}</p>
          {active===0?<div className="v3-actions"><Link to="/contact" className="v3-btn accent">Request a quote <ArrowUpRight size={18}/></Link><button onClick={()=>go(1)} className="v3-link">See how it's made <ArrowDown size={17}/></button></div>:active===4?<a href="#box-lab" className="v3-btn accent">Design your carton <ArrowUpRight size={18}/></a>:<button className="v3-link" onClick={()=>go(active+1)}>Next: {chapters[active+1].nav} <ChevronRight size={18}/></button>}
        </div>
        <div className="v3-annotation"><span className="v3-dot"/>{ready?"REAL-TIME 3D":"CONCEPT IMAGE"}<span className="v3-annotation-rule"/><span>{chapter.detail}</span></div>
      </div>
      <div className="v3-progress">
        <nav aria-label="Manufacturing story chapters" className="v3-chapters">{chapters.map((c,i)=><button key={c.nav} aria-pressed={i===active} className={active===i?"current":i<active?"past":""} onClick={()=>go(i)}><span className="v3-line"/><span className="v3-chap-label"><small>0{i+1}</small>{c.nav}</span></button>)}</nav>
        <a className="v3-skip" href="#box-lab">Skip to configurator <SkipForward size={15}/></a>
      </div>
      {failed&&<span className="sr-only">WebGL unavailable. Illustrative images shown instead.</span>}
    </div>
  </section>
}
