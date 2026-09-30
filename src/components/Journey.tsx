import { useEffect, useRef, useState } from "react";
import { moments } from "./journey-data";
import { Meters } from "./Meters";
import { Button } from "@/components/ui/button";

export function Journey() {
  const [active, setActive] = useState(0);
  const [inJourney, setInJourney] = useState(false);
  const sectionRefs = useRef<(HTMLElement | null)[]>([]);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(Number((entry.target as HTMLElement).dataset["idx"]));
        });
      },
      { rootMargin: "-40% 0px -40% 0px", threshold: 0 },
    );
    sectionRefs.current.forEach((el) => { if (el) observer.observe(el); });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const updateVisibility = () => {
      const first = sectionRefs.current[0];
      const last = sectionRefs.current[sectionRefs.current.length - 1];
      if (!first || !last) return;
      setInJourney(first.getBoundingClientRect().top <= window.innerHeight * 0.55 && last.getBoundingClientRect().bottom > window.innerHeight * 0.45);
    };
    updateVisibility();
    window.addEventListener("scroll", updateVisibility, { passive: true });
    window.addEventListener("resize", updateVisibility);
    return () => {
      window.removeEventListener("scroll", updateVisibility);
      window.removeEventListener("resize", updateVisibility);
    };
  }, []);

  const current = moments[active] ?? moments[0];
  if (!current) return null;

  const scenes = moments.map((m, i) => {
    const poster = Boolean(m.presentation);
    return (
      <section
        key={m.id}
        data-idx={i}
        ref={(el) => { sectionRefs.current[i] = el; }}
        className={`journey-scene relative isolate overflow-clip ${poster ? "poster-scene" : "snapshot-scene"} ${m.id === "perch-arrives" ? "arrival-scene" : ""} ${m.id}`}
        aria-label={`${m.date}: ${m.title}`}
      >
        {poster ? (
          <div className="poster-stage sticky top-0 flex h-svh min-h-[600px] items-end overflow-hidden">
            {!(["guilt", "emotions"].includes(m.id)) && <img src={m.image} alt={m.imageAlt} width={1536} height={1024} loading="eager" fetchPriority={m.id === "perch-arrives" ? "high" : "auto"} className="poster-image absolute inset-0 h-full w-full object-cover" />}
             {!(m.id === "guilt" || m.id === "emotions") && <div className="poster-shade absolute inset-0" />}
             {!(m.id === "guilt" || m.id === "emotions") && <div className="poster-copy relative z-10 mb-36 ml-16 mr-5 max-w-2xl text-card md:mb-24 md:ml-28 lg:ml-36">
              <div className="mb-4 flex flex-wrap items-center gap-x-3 gap-y-1 font-sans text-[0.65rem] font-semibold uppercase text-card/90">
                <span className="bg-sage-soft px-2.5 py-1 text-ink">Day {m.day}</span><span className="text-gold">/</span><span>{m.date}</span>
             </div>
              {m.eyebrow && <p className="mb-3 font-sans text-xs uppercase text-gold">{m.eyebrow}</p>}
              <h2 className="text-4xl leading-[1.05] md:text-7xl">{m.title}</h2>
              <p className="mt-4 max-w-lg text-sm leading-relaxed md:mt-6 md:text-xl">{m.line}</p>
              {m.phone && <div className="mt-6"><a href="tel:+18335673724" className="relative z-20 inline-block font-serif text-2xl underline decoration-gold underline-offset-8 md:text-4xl">(833) 56-PERCH</a><p className="mt-2 text-xs text-card/85"><a href="tel:+18335673724" className="relative z-20 underline underline-offset-2">(833) 567-3724</a> — Try it. Call now.</p></div>}
            </div>}
          </div>
        ) : (
          <div className="scene-stage sticky top-0 h-svh min-h-[600px]">
            <div className="scene-photo absolute left-[12%] top-[22%] w-[80%] max-w-5xl bg-card p-2 pb-8 shadow-2xl md:left-[12%] md:w-[76%] md:p-3 md:pb-11">
              <div className="aspect-[4/3] overflow-hidden md:aspect-[3/2]">
                 <img src={m.image} alt={m.imageAlt} width={1536} height={1024} loading="eager" className={`h-full w-full object-cover ${m.color ? "" : "grayscale"}`} />
              </div>
            </div>
            <div className="scene-caption absolute left-[15%] top-[55%] z-10 w-[80%] max-w-2xl border-l-2 border-gold bg-card px-5 py-5 text-foreground shadow-xl md:left-[28%] md:top-[56%] md:w-[55%] md:px-9 md:py-9">
              <div className="mb-4 flex flex-wrap items-center gap-x-3 gap-y-2 font-sans text-[0.65rem] font-medium uppercase text-muted-foreground">
                 <span className="bg-sage-soft px-2.5 py-1 text-ink">Day {m.day}</span>
                <span>{m.date}</span>
              </div>
              <h2 className="text-3xl leading-[1.05] md:text-5xl lg:text-6xl">{m.title}</h2>
              <p className="mt-4 max-w-lg text-sm leading-relaxed md:text-lg">{m.line}</p>
            </div>
          </div>
        )}
      </section>
    );
  });

  return (
     <div ref={containerRef} className="relative z-10" id="journey">
       <nav aria-label="Journey timeline" aria-hidden={!inJourney} className={`fixed left-3 top-1/2 z-30 flex h-[62svh] max-h-[620px] -translate-y-1/2 flex-col items-center justify-between transition-opacity duration-500 md:left-7 lg:left-10 ${inJourney ? "opacity-100" : "pointer-events-none opacity-0"}`}>
        <span className="timeline-endpoint">APR ’25</span>
        <div className="relative flex w-full flex-1 flex-col items-center justify-between py-4">
          <div className="absolute inset-y-5 left-1/2 w-px -translate-x-1/2 bg-card/50" />
          <div className="absolute left-1/2 top-5 w-px -translate-x-1/2 bg-gold transition-[height] duration-500" style={{ height: `calc((100% - 2.5rem) * ${active / (moments.length - 1)})` }} />
          {moments.map((m, i) => (
            <Button
              key={m.id}
              type="button"
               tabIndex={inJourney ? 0 : -1}
              aria-label={`${m.date}: ${m.title}`}
              aria-current={i === active ? "step" : undefined}
              title={`${m.date} · ${m.title}`}
              onClick={() => sectionRefs.current[i]?.scrollIntoView({ behavior: "smooth", block: "start" })}
              variant="ghost"
              size="icon"
              className={`relative z-10 grid h-5 w-5 place-items-center rounded-full p-0 transition-transform duration-300 hover:scale-125 hover:bg-transparent ${i === active ? "scale-125" : ""}`}
            >
               <span className={`block rounded-full transition-all duration-300 ${i === active ? "h-3 w-3 bg-gold" : i < active ? "h-2 w-2 bg-gold/75" : "h-2 w-2 bg-card/70"}`} />
               {i === active && !m.presentation && <span className="absolute left-6 whitespace-nowrap bg-ink/90 px-1.5 py-1 font-sans text-[0.6rem] font-medium text-card md:left-9">{m.date}</span>}
            </Button>
          ))}
        </div>
        <span className="timeline-endpoint">AUG ’26</span>
      </nav>

      <Meters
        momentValue={current.moment}
        baselineValue={current.baseline}
        {...(current.callout ? { callout: current.callout } : {})}
        visible={inJourney}
      />

      {scenes.slice(0, 7)}
       <div className="handoff-chapter relative isolate bg-ink">
        <div aria-hidden="true" className="handoff-backdrop pointer-events-none sticky top-0 h-svh overflow-hidden">
          <img src={moments[7]?.image} alt="" className="handoff-guilt absolute inset-0 h-full w-full object-cover" />
          <div className="handoff-dark absolute inset-0 bg-ink" />
          <img src={moments[9]?.image} alt="" className="handoff-emotions absolute inset-0 h-full w-full object-cover" />
           {[moments[7], moments[9]].map((m) => m && (
             <div key={m.id} className={`handoff-copy handoff-copy-${m.id} absolute inset-0 flex items-end`}>
               <div className="mb-36 ml-16 mr-5 max-w-2xl text-card md:mb-24 md:ml-28 lg:ml-36">
                 <div className="mb-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.65rem] font-semibold uppercase text-card/90"><span className="bg-sage-soft px-2.5 py-1 text-ink">Day {m.day}</span><span className="text-gold">/</span><span>{m.date}</span></div>
                 {m.eyebrow && <p className="mb-3 text-xs uppercase text-gold">{m.eyebrow}</p>}
                 <h2 className="text-4xl leading-[1.05] md:text-7xl">{m.title}</h2>
                 <p className="mt-4 max-w-lg text-sm leading-relaxed md:mt-6 md:text-xl">{m.line}</p>
               </div>
             </div>
           ))}
        </div>
        {scenes.slice(7, 10)}
      </div>
      {scenes.slice(10)}
    </div>
  );
}
