import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Download, ImagePlus, RotateCcw, X, MoveHorizontal, ChevronLeft, ChevronRight } from "lucide-react";
import type { BoxKind, BoardPly, CartonSpec, LabWorld } from "./world";
import gsap from "gsap";
import { trackEnquiryAction } from "@/seo/Analytics";

const kinds:{id:BoxKind;label:string;detail:string}[]=[
 {id:"rsc",label:"Shipping carton",detail:"Regular slotted carton"},
 {id:"mailer",label:"Mailer",detail:"Hinged-lid concept"},
 {id:"tray",label:"Open tray",detail:"Open-top tray concept"}
];
const flutes=[{id:"B",name:"B flute",sub:"Versatile profile"},{id:"C",name:"C flute",sub:"Higher profile"},{id:"E",name:"E flute",sub:"Fine profile"},{id:"BC",name:"BC flute",sub:"Double wall"},{id:"BE",name:"BE flute",sub:"Double wall"},{id:"BCB",name:"BCB flute",sub:"Triple wall"}];
const initial:CartonSpec={length:400,width:300,height:250,ply:5,flute:"BC",kind:"rsc",print:"green"};
function specText(s:CartonSpec,quantity:string,logoName:string){
 const format=kinds.find(k=>k.id===s.kind)?.label??"Carton";
 return [`Packaging brief: ${format}`,`Internal dimensions: ${s.length} × ${s.width} × ${s.height} mm (L × W × H)`,`Board: ${s.ply}-ply; flute preference: ${s.flute}`,`Print: ${s.print==="none"?"Unprinted":s.print==="white"?"White ink concept":"Dark green ink concept"}`,`Quantity: ${quantity||"To be confirmed"}`,logoName?"Artwork: "+logoName+" (attach separately)":"Artwork: To be confirmed","Please confirm board grade, strength, artwork, manufacturing feasibility, MOQ, lead time and quotation."].join("\n");
}
function Preview({spec,opened,angle,setAngle,reset}:{spec:CartonSpec;opened:boolean;angle:{yaw:number;pitch:number};setAngle:React.Dispatch<React.SetStateAction<{yaw:number;pitch:number}>>;reset:()=>void}){
 const ref=useRef<HTMLDivElement>(null),world=useRef<LabWorld|null>(null),latest=useRef(spec),pose=useRef({yaw:angle.yaw,pitch:angle.pitch,open:opened?1:0}),target=useRef({yaw:angle.yaw,pitch:angle.pitch,open:opened?1:0});
 const [ready,setReady]=useState(false),[failed,setFailed]=useState(false);
 const drag=useRef<{x:number;y:number;yaw:number;pitch:number}|null>(null);
 latest.current=spec;target.current={yaw:angle.yaw,pitch:angle.pitch,open:opened?1:0};
 useEffect(()=>{
  const el=ref.current;if(!el)return;let stopped=false;
  const observer=new IntersectionObserver(([e])=>{if(!e.isIntersecting||world.current)return;observer.disconnect();
   import("./world").then(({makeLab})=>{
    if(stopped)return;try{world.current=makeLab(el,latest.current);const a=target.current;world.current.render(a.yaw,a.pitch,a.open);setReady(true)}catch(err){console.warn("Lab WebGL fallback",err);setFailed(true)}
   }).catch(()=>{if(!stopped)setFailed(true)});
  },{rootMargin:"350px"});observer.observe(el);
  const ro=new ResizeObserver(()=>world.current?.resize());ro.observe(el);
  return()=>{stopped=true;observer.disconnect();ro.disconnect();gsap.killTweensOf(pose.current);world.current?.dispose();world.current=null};
 },[]);
 useEffect(()=>{world.current?.setSpec(spec)},[spec]);
 useEffect(()=>{if(!world.current)return;const reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;gsap.to(pose.current,{yaw:angle.yaw,pitch:angle.pitch,open:opened?1:0,duration:reduced?0:.46,ease:"power2.out",overwrite:true,onUpdate:()=>{const a=pose.current;world.current?.render(a.yaw,a.pitch,a.open)}})},[angle.yaw,angle.pitch,opened,ready]);
 return <div className="lab3-viewport">
  <div className="lab3-top"><span>{ready?"LIVE 3D PREVIEW":"ILLUSTRATIVE PREVIEW"}</span><span>{spec.ply} PLY / {spec.flute}</span></div>
  <div className="lab3-canvas-area" onPointerDown={e=>{if(e.pointerType==="touch")return;e.currentTarget.setPointerCapture(e.pointerId);drag.current={x:e.clientX,y:e.clientY,yaw:angle.yaw,pitch:angle.pitch}}} onPointerMove={e=>{const d=drag.current;if(!d)return;setAngle({yaw:d.yaw+(e.clientX-d.x)*.009,pitch:Math.max(-.04,Math.min(.75,d.pitch+(e.clientY-d.y)*.004))})}} onPointerUp={()=>drag.current=null} onPointerCancel={()=>drag.current=null} onLostPointerCapture={()=>drag.current=null}>
   {!ready&&<img src="/cinematic/hero.webp" alt="Illustrative corrugated carton" className="lab3-fallback"/>}
   <div ref={ref} className={"lab3-canvas"+(ready?" ready":"")} role="img" aria-label={`3D ${spec.kind} carton, ${spec.length} by ${spec.width} by ${spec.height} millimetres`}/>
   {!ready&&!failed&&<span className="lab3-loading">Loading the 3D model…</span>}
  </div>
  <div className="lab3-bottom">
   <div className="lab3-rotate"><button aria-label="Rotate left" onClick={()=>setAngle(a=>({...a,yaw:a.yaw-.65}))}><ChevronLeft size={18}/></button><button aria-label="Reset preview angle" onClick={reset}><RotateCcw size={16}/></button><button aria-label="Rotate right" onClick={()=>setAngle(a=>({...a,yaw:a.yaw+.65}))}><ChevronRight size={18}/></button></div>
   <span><MoveHorizontal size={15}/> Drag to rotate</span><strong>{spec.length} × {spec.width} × {spec.height} mm</strong>
  </div>
  {!ready&&failed&&<p className="lab3-note">WebGL is unavailable. You can still build and download the specification.</p>}
 </div>
}
export default function BoxStudio(){
 const [spec,setSpec]=useState<CartonSpec>(initial),[quantity,setQuantity]=useState("1000"),[opened,setOpened]=useState(true),[angle,setAngle]=useState({yaw:-.28,pitch:.25}),[logoName,setLogoName]=useState(""),[uploadError,setUploadError]=useState(""),[downloading,setDownloading]=useState(false),[downloadError,setDownloadError]=useState("");
 const fileInput=useRef<HTMLInputElement>(null);
 const patch=<K extends keyof CartonSpec>(k:K,v:CartonSpec[K])=>setSpec(s=>({...s,[k]:v}));
 const board=(p:BoardPly)=>setSpec(s=>({...s,ply:p,flute:p===3?"B":p===5?"BC":"BCB"}));
 const upload=(file?:File)=>{
   if(!file)return;setUploadError("");
   if(!["image/png","image/jpeg","image/webp"].includes(file.type)||file.size>4*1024*1024){setUploadError("Choose a PNG, JPG or WebP image under 4 MB.");return}
   const reader=new FileReader();reader.onload=()=>{if(typeof reader.result==="string"){setSpec(s=>({...s,logo:reader.result as string,print:s.print==="none"?"green":s.print}));setLogoName(file.name)}};reader.onerror=()=>setUploadError("Could not read this artwork.");reader.readAsDataURL(file);
 };
 const brief=specText(spec,quantity,logoName);
 const download=async()=>{
  setDownloading(true);setDownloadError("");
  try{
   const {jsPDF}=await import("jspdf");
   const doc=new jsPDF({unit:"mm",format:"a4"});doc.setFillColor(26,37,22);doc.rect(0,0,210,63,"F");doc.setTextColor(235,244,218);doc.setFontSize(10);doc.text("SMART PACKAGING SOLUTIONS",18,17);doc.setFontSize(29);doc.text("Packaging brief",18,37);doc.setFontSize(10);doc.text("CUSTOMER SPECIFICATION  /  CONCEPT",18,50);
   doc.setTextColor(24,34,20);doc.setFontSize(11);let y=80;
   for(const [name,value] of [["Box style",kinds.find(k=>k.id===spec.kind)?.label||"Carton"],["Internal dimensions",spec.length+" x "+spec.width+" x "+spec.height+" mm"],["Board construction",spec.ply+"-ply"],["Flute preference",spec.flute],["Print",spec.print==="none"?"Unprinted":spec.print==="white"?"White ink concept":"Dark green ink concept"],["Order quantity",quantity||"Confirm with team"],["Artwork",logoName?logoName+" (attach separately)":"To be confirmed"]]){
    doc.setDrawColor(211,218,200);doc.line(18,y+5,192,y+5);doc.setFont("helvetica","bold");doc.text(name,18,y);doc.setFont("helvetica","normal");doc.text(doc.splitTextToSize(String(value),100),83,y);y+=13;
   }
   doc.setFontSize(10);doc.setTextColor(81,91,72);doc.text(doc.splitTextToSize("Concept specification only. Confirm dimensions, board grade, test strength, printing, artwork, MOQ, availability and price with the SPS team. No engineering certification or production drawing is implied.",174),18,y+8);
   doc.setFillColor(233,237,224);doc.rect(0,262,210,35,"F");doc.setTextColor(35,46,29);doc.setFontSize(10);doc.text("Bengaluru, Karnataka  |  +91 99644 62999",18,276);doc.text("smartpackagingsolutions.in",18,283);
   doc.save("SPS-packaging-specification.pdf");
   trackEnquiryAction("Specification PDF downloaded");
  }catch(e){console.error(e);setDownloadError("PDF could not be created. Please use the quotation link instead.")}
  finally{setDownloading(false)}
 };
 return <section id="box-lab" className="lab3 v3-wrap">
  <div className="v3-section-heading"><div><p className="v3-kicker dark"><span/> DESIGN YOUR PACKAGING</p><h2>Make the box <em>work for you.</em></h2></div><p>Configure a carton concept in real time. Adjust the size, board, format and artwork, then download your brief or send it to our team.</p></div>
  <div className="lab3-grid">
   <Preview spec={spec} opened={opened} angle={angle} setAngle={setAngle} reset={()=>setAngle({yaw:-.28,pitch:.25})}/>
   <div className="lab3-controls">
    <div className="lab3-control-heading"><h3>Carton specification</h3><button className="lab3-reset" onClick={()=>{setSpec(initial);setQuantity("1000");setOpened(true);setAngle({yaw:-.28,pitch:.25});setLogoName("");setUploadError("");if(fileInput.current)fileInput.current.value=""}}><RotateCcw size={15}/> Reset</button></div>
    <fieldset className="lab3-field"><legend>Box style</legend><div className="lab3-choices box-types">{kinds.map(k=><button type="button" key={k.id} aria-pressed={spec.kind===k.id} onClick={()=>{patch("kind",k.id);setOpened(true)}}><b>{k.label}</b><small>{k.detail}</small></button>)}</div></fieldset>
    <fieldset className="lab3-field"><legend>Internal dimensions (mm)</legend><div className="lab3-dimensions">{(["length","width","height"] as const).map(k=><label key={k}><span>{k[0].toUpperCase()+k.slice(1)}</span><div><input aria-label={k} type="number" min={100} max={1000} step={10} value={spec[k]} onChange={e=>patch(k,Math.max(100,Math.min(1000,Number(e.target.value)||100)))}/><small>mm</small></div></label>)}</div></fieldset>
    <fieldset className="lab3-field"><legend>Board construction</legend><div className="lab3-choices ply3">{([3,5,7] as const).map(p=><button key={p} aria-pressed={spec.ply===p} onClick={()=>board(p)}>{p}-ply</button>)}</div></fieldset>
    <fieldset className="lab3-field"><legend>Flute preference</legend><div className="lab3-choices flute3">{flutes.filter(f=>spec.ply===3?["B","C","E"].includes(f.id):spec.ply===5?["BC","BE"].includes(f.id):f.id==="BCB").map(f=><button key={f.id} aria-pressed={spec.flute===f.id} onClick={()=>patch("flute",f.id)}><b>{f.id}</b><small>{f.sub}</small></button>)}</div></fieldset>
    <fieldset className="lab3-field"><legend>Finish &amp; print preview</legend><div className="lab3-print">{[{v:"none",n:"Plain kraft",c:"#c5965e"},{v:"green",n:"Green ink",c:"#344119"},{v:"white",n:"White ink",c:"#f5ebd4"}].map(p=><button key={p.v} aria-pressed={spec.print===p.v} onClick={()=>patch("print",p.v)}><i style={{background:p.c}}/>{p.n}</button>)}</div>
    <input ref={fileInput} type="file" accept="image/png,image/jpeg,image/webp" hidden onChange={e=>upload(e.target.files?.[0])}/><div className="lab3-upload"><button type="button" onClick={()=>fileInput.current?.click()}><ImagePlus size={17}/>{logoName?"Change artwork":"Upload your logo"}</button>{logoName&&<span>{logoName}<button aria-label="Remove artwork" onClick={()=>{patch("logo",undefined);setLogoName("");if(fileInput.current)fileInput.current.value=""}}><X size={15}/></button></span>}</div>{uploadError&&<p className="lab3-error" role="alert">{uploadError}</p>}</fieldset>
    <div className="lab3-qty-row"><label><span>Estimated quantity</span><input aria-label="Estimated quantity" type="number" min={1} max={10000000} value={quantity} onChange={e=>setQuantity(e.target.value)}/></label>{spec.kind!=="tray"&&<button className="lab3-open" aria-pressed={opened} onClick={()=>setOpened(o=>!o)}>{opened?"Close carton":"Open carton"}</button>}</div>
    <p className="lab3-note">Concept model, not a structural calculation. Artwork stays on your device; attach the original separately when sharing the enquiry.</p>
    <div className="lab3-actions"><a className="v3-btn ink" href={"/contact?spec="+encodeURIComponent(brief)}>Request this specification <ArrowUpRight size={18}/></a><button className="lab3-download" onClick={download} disabled={downloading}><Download size={17}/>{downloading?"Preparing PDF…":"Download PDF brief"}</button></div>{downloadError&&<p className="lab3-error" role="alert">{downloadError}</p>}
   </div>
  </div>
 </section>
}
