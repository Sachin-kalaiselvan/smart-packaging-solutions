import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowDown, ArrowUpRight, ChevronRight, SkipForward } from "lucide-react";

const chapters = [
  { nav: "Carton", kicker: "SMART PACKAGING SOLUTIONS", title: ["Built to", "go further."], body: "Corrugated packaging engineered around what you ship, how it travels and where it needs to arrive.", image: "journey-carton", mobilePosition: "50% 53%", detail: "Custom corrugated packaging" },
  { nav: "Paper", kicker: "MATERIAL SELECTION", title: ["It starts", "with paper."], body: "Kraft liner and fluting medium form the foundation. Selected to suit the product, load and distribution requirements.", image: "reels", mobilePosition: "76% 58%", detail: "Kraft paper and corrugating reels" },
  { nav: "Board", kicker: "CORRUGATED ENGINEERING", title: ["Strength", "has a shape."], body: "Alternating liners and flutes create a lightweight, layered structure. Explore the construction of a double-wall board.", image: "journey-board", mobilePosition: "50% 53%", detail: "Double-wall corrugated board" },
  { nav: "Conversion", kicker: "PRECISION CONVERSION", title: ["A sheet", "becomes a box."], body: "Scoring and cutting define the blank. Folding and joining create a carton with the dimensions and format your product requires.", image: "conversion", mobilePosition: "73% 55%", detail: "Cutting and creasing the carton blank" },
  { nav: "Ready", kicker: "BUILT AROUND YOUR PRODUCT", title: ["Ready for", "the journey."], body: "Select your dimensions, board construction and finish. Our team can confirm the right specification for your application.", image: "journey-finished", mobilePosition: "50% 52%", detail: "Finished corrugated packaging formats" },
];
const clamp = (n: number) => Math.min(1, Math.max(0, n));
const ease = (n: number) => { const c = clamp(n); return c * c * (3 - 2 * c); };
const headerHeight = () => (document.querySelector(".premium-header")?.getBoundingClientRect().height ?? 77);

export default function Journey() {
  const section = useRef<HTMLElement>(null);
  const pin = useRef<HTMLDivElement>(null);
  const plates = useRef<(HTMLImageElement | null)[]>([]);
  const pointer = useRef({x: 0, y: 0});
  const latest = useRef(0);
  const activeRef = useRef(0);
  const manualRef = useRef(false);
  const frame = useRef(0);
  const [active, setActive] = useState(0);
  const [manual, setManual] = useState(false);

  // A single scroll-linked timeline controls the photographic plate, chapter and progress bar.
  const render = (p: number) => {
    latest.current = clamp(p);
    const t = latest.current * (chapters.length - 1);
    const a = Math.round(t);
    if (a !== activeRef.current) { activeRef.current = a; setActive(a); }
    pin.current?.style.setProperty("--story-progress", String(latest.current));
    const left = Math.floor(t), right = Math.min(chapters.length - 1, left + 1);
    const blend = ease((t - left - .20) / .60);
    plates.current.forEach((image, i) => {
      if (!image) return;
      const opacity = left === right ? Number(i === left) : i === left ? 1 - blend : i === right ? blend : 0;
      image.style.opacity = String(opacity);
      const local = Math.max(-1, Math.min(1, t - i));
      const direction = i % 2 === 0 ? 1 : -1;
      image.style.transform = manualRef.current ? "none" : `translate3d(${local * direction * -12 + pointer.current.x * 5}px,${pointer.current.y * 4}px,0) scale(${1.02 + Math.abs(local) * .06})`;
    });
  };

  useEffect(() => {
    const el = section.current, sticky = pin.current;
    if (!el || !sticky) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce), (max-height: 610px)");
    const sync = () => {
      frame.current = 0;
      const rect = el.getBoundingClientRect();
      const h = headerHeight();
      // The floating contact shortcut must never cover chapter controls.
      document.body.classList.toggle("sps-journey-active", rect.top < window.innerHeight && rect.bottom > window.innerHeight - 10);
      if (manualRef.current) return;
      const run = Math.max(1, el.offsetHeight - sticky.offsetHeight);
      const progress = clamp((h - rect.top) / run);
      render(progress);
    };
    const request = () => { if (!frame.current) frame.current = requestAnimationFrame(sync); };
    const onMotion = () => {
      manualRef.current = mq.matches;
      setManual(mq.matches);
      pointer.current = {x:0,y:0};
      render(mq.matches ? activeRef.current / 4 : latest.current);
      request();
    };
    onMotion();
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request);
    mq.addEventListener("change", onMotion);
    const ro = new ResizeObserver(request);
    ro.observe(sticky);
    request();
    return () => {
      cancelAnimationFrame(frame.current);
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", request);
      mq.removeEventListener("change", onMotion);
      ro.disconnect();
      document.body.classList.remove("sps-journey-active");
    };
    // Rendering mutates only the mounted image plates and refs.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const go = (i: number) => {
    if (manualRef.current) { render(i / 4); return; }
    const el = section.current, sticky = pin.current;
    if (!el || !sticky) return;
    const top = window.scrollY + el.getBoundingClientRect().top - headerHeight()
      + (el.offsetHeight - sticky.offsetHeight) * i / 4;
    window.scrollTo({ top, behavior: "smooth" });
  };

  const chapter = chapters[active];
  return <section id="engineering" className={"v4-story" + (manual ? " v4-manual" : "")} ref={section}>
    <div className="v4-pin" ref={pin}>
      <div className="v4-inner v3-wrap">
        <div className="v4-main">
          <div className="v4-copy" key={active}>
            <p className="v3-kicker"><span/>{chapter.kicker}</p>
            {active === 0 ? <h1>{chapter.title[0]}<br/><em>{chapter.title[1]}</em></h1> : <h2>{chapter.title[0]}<br/><em>{chapter.title[1]}</em></h2>}
            <p className="v4-description">{chapter.body}</p>
            {active === 0 ? <div className="v4-actions">
              <Link to="/contact" className="v3-btn accent">Request a quote <ArrowUpRight size={18}/></Link>
              <button onClick={() => go(1)} className="v3-link">See how it’s made <ArrowDown size={16}/></button>
            </div> : active === 4 ? <a href="#box-lab" className="v3-btn accent">Design your carton <ArrowUpRight size={18}/></a>
              : <button className="v3-link" onClick={() => go(active + 1)}>Next: {chapters[active + 1].nav} <ChevronRight size={18}/></button>}
          </div>
          <figure className="v4-film" onPointerMove={e => {
            if (e.pointerType !== "mouse" || manualRef.current) return;
            const r = e.currentTarget.getBoundingClientRect();
            pointer.current = {x:(e.clientX-r.left)/r.width-.5,y:(e.clientY-r.top)/r.height-.5};
            render(latest.current);
          }} onPointerLeave={() => {pointer.current={x:0,y:0};render(latest.current);}}>
            <div className="v4-plates">
              {chapters.map((c,i) => <picture key={c.image}>
                {c.image.startsWith("journey-") && <source media="(max-width: 600px)" srcSet={"/cinematic/"+c.image+"-mobile.webp"}/>}
                <img ref={e => { plates.current[i] = e; }} src={"/cinematic/"+c.image+".webp"}
                  className={"v4-plate v4-plate-"+i} alt="" aria-hidden="true" loading="eager"
                  fetchPriority={i===0?"high":"low"} decoding="async" style={{opacity:i===0?1:0,objectPosition:c.mobilePosition}}/>
              </picture>)}
            </div>
            <div className="v4-film-shade"/>
            <figcaption><span>{chapter.detail}</span><small>Illustrative imagery</small></figcaption>
          </figure>
        </div>
        <div className="v4-progress">
          <nav className="v4-chapters" aria-label="Manufacturing story chapters">
            {chapters.map((c,i)=><button key={c.nav} aria-pressed={i===active} className={i===active?"current":i<active?"past":""} onClick={()=>go(i)}>
              <span className="v4-chapter-track"/><span className="v4-chapter-label"><small>0{i+1}</small>{c.nav}</span>
            </button>)}
          </nav>
          <a className="v4-skip" href="#box-lab">Skip to Box Studio <SkipForward size={15}/></a>
        </div>
      </div>
    </div>
  </section>;
}
