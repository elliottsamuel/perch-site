import { useEffect, useRef, useState } from "react";
import { moments } from "./journey-data";
import { Button } from "@/components/ui/button";
import road from "@/assets/journey-river-sparse.jpg";

export function Journey() {
  const [active, setActive] = useState(0);
  const [inJourney, setInJourney] = useState(false);
  const [showSkip, setShowSkip] = useState(false);
  const sectionRefs = useRef<(HTMLElement | null)[]>([]);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const roadRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let frame = 0;
    const updateVisibility = () => {
      const first = sectionRefs.current[0];
      const last = sectionRefs.current[sectionRefs.current.length - 1];
      if (!first || !last) return;
      const viewport = window.innerHeight;
      const firstRect = first.getBoundingClientRect();
      const lastRect = last.getBoundingClientRect();
      // The story is far below the opening for several screens. Avoid reading
      // every scene or repainting the fixed road while the opening animates.
      if (firstRect.top > viewport || lastRect.bottom < 0) {
        setInJourney(false);
        setShowSkip(false);
        roadRef.current?.style.setProperty("--road-opacity", "0");
        return;
      }
      const activeJourney = firstRect.top <= viewport * 0.55 && lastRect.bottom > viewport * 0.45;
      setInJourney(activeJourney);
      const dayTwo = sectionRefs.current[1]?.getBoundingClientRect();
      const perchMarker = sectionRefs.current[6]?.getBoundingClientRect();
      // Offer the shortcut as Day 2 leaves, then remove it as Perch arrives.
      setShowSkip(Boolean(dayTwo && perchMarker &&
         (viewport - dayTwo.top) / (dayTwo.height + viewport) >= 0.65 &&
        perchMarker.top > viewport * 0.45));

      // The road is present as soon as the story starts fading in over the
      // opening, so the entrance is one continuous fade instead of a pop.
      const roadVisible = firstRect.top < viewport && lastRect.bottom > viewport * 0.45;
      roadRef.current?.style.setProperty("--road-opacity", roadVisible ? "1" : "0");
      // The fixed repeating image repaints on every background-position change.
      // Keep it still during the expensive opening crossfade, then resume the
      // existing parallax once the first story frame has fully arrived.
      if (roadVisible && firstRect.top <= 0) roadRef.current?.style.setProperty("--road-offset", `${Math.round(-window.scrollY * 0.45)}px`);
      // The dated marker follows the rendered artwork: it switches only once the
      // graphic has actually arrived in the middle of the screen.
      const width = window.innerWidth;
      const centered = (el: Element | null | undefined) => {
        if (!el) return false;
        const r = el.getBoundingClientRect();
        const cx = r.left + r.width / 2;
        return Number(getComputedStyle(el).opacity) > 0.5 && Math.abs(cx - width / 2) < width * 0.12 && r.top < viewport * 0.7;
      };
      const shown = (el: Element | null | undefined) =>
        !!el && Number(getComputedStyle(el).opacity) > 0.6 && el.getBoundingClientRect().top <= viewport * 0.15;
      const seq = containerRef.current?.querySelector(".perch-sequence");
      let visibleIndex = 0;
      sectionRefs.current.forEach((section, index) => {
        if (!section) return;
        let arrived = false;
        if (index >= 6 && index <= 9) {
          // Lead the scan's visible entrance slightly so its date and readings
          // switch as the artwork starts moving inward, then clear them early.
          const r = seq?.getBoundingClientRect();
          const progress = r ? (viewport - r.top) / (r.height + viewport) : 0;
          const threshold = [0.14, 0.41, 0.55, 0.68][index - 6];
          arrived = threshold !== undefined && progress >= threshold;
        }
        else if (section.classList.contains("snapshot-scene")) {
          const r = section.getBoundingClientRect();
          arrived = centered(section.querySelector(".scene-photo")) || (viewport - r.top) / (r.height + viewport) > 0.5;
        }
        else arrived = shown(section.querySelector(".poster-stage"));
        if (arrived) visibleIndex = index;
      });
      setActive(visibleIndex);
    };
    const scheduleUpdate = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => { frame = 0; updateVisibility(); });
    };
    updateVisibility();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, []);

  const current = moments[active] ?? moments[0];
  if (!current) return null;

  const sequenceMoments = moments.slice(6, 10);
  const arrival = sequenceMoments[0];
  const guilt = sequenceMoments[1];
  const scan = sequenceMoments[2];
  const emotions = sequenceMoments[3];
  if (!arrival || !guilt || !scan || !emotions) return null;

  const posterCopy = (m: typeof arrival) => (
    <div className="poster-copy relative z-10 mb-36 ml-16 mr-5 max-w-2xl text-card md:mb-24 md:ml-28 lg:ml-36">
      <div className="mb-2 flex flex-wrap items-center gap-x-3 gap-y-1 font-sans text-[0.65rem] font-semibold uppercase text-card/90">
        <span className="bg-sage-soft px-2.5 py-1 text-ink">Day {m.day}</span><span className="text-gold">/</span><span>{m.date}</span>
      </div>
      {m.eyebrow && <p className="mb-3"><span className="inline-block bg-gold px-2.5 py-1 font-sans text-xs font-bold uppercase text-ink">{m.eyebrow}</span></p>}
      <h2 className="text-4xl leading-[1.05] md:text-7xl">{m.title}</h2>
      <p className="mt-4 max-w-lg text-sm leading-relaxed md:mt-6 md:text-xl">{m.line}</p>
      {m.phone && <div className="mt-6"><a href="tel:8335673724" target="_top" aria-label="Call Perch at 833-567-3724" className="relative z-20 inline-block touch-manipulation font-serif text-2xl underline decoration-gold underline-offset-8 md:text-4xl">(833) 56-PERCH</a><p className="mt-2 text-xs text-card/85"><a href="tel:8335673724" target="_top" aria-label="Call Perch at 833-567-3724" className="relative z-20 touch-manipulation underline underline-offset-2">(833) 567-3724</a> — Try it. Call now.</p></div>}
    </div>
  );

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
              <img src={m.image} alt={m.imageAlt} width={1536} height={1024} loading="lazy" className="poster-image absolute inset-0 h-full w-full object-cover" />
              <div className="poster-shade absolute inset-0" />
              <div className="poster-copy relative z-10 mb-36 ml-16 mr-5 max-w-2xl text-card md:mb-24 md:ml-28 lg:ml-36">
              <div className="mb-2 flex flex-wrap items-center gap-x-3 gap-y-1 font-sans text-[0.65rem] font-semibold uppercase text-card/90">
                <span className="bg-sage-soft px-2.5 py-1 text-ink">Day {m.day}</span><span className="text-gold">/</span><span>{m.date}</span>
             </div>
              {m.eyebrow && <p className="mb-3"><span className="inline-block bg-gold px-2.5 py-1 font-sans text-xs font-bold uppercase text-ink">{m.eyebrow}</span></p>}
              <h2 className="text-4xl leading-[1.05] md:text-7xl">{m.title}</h2>
              <p className="mt-4 max-w-lg text-sm leading-relaxed md:mt-6 md:text-xl">{m.line}</p>
                {m.phone && <div className="mt-6"><a href="tel:8335673724" target="_top" aria-label="Call Perch at 833-567-3724" className="relative z-20 inline-block touch-manipulation font-serif text-2xl underline decoration-gold underline-offset-8 md:text-4xl">(833) 56-PERCH</a><p className="mt-2 text-xs text-card/85"><a href="tel:8335673724" target="_top" aria-label="Call Perch at 833-567-3724" className="relative z-20 touch-manipulation underline underline-offset-2">(833) 567-3724</a> — Try it. Call now.</p></div>}
             </div>
          </div>
        ) : (
          <div className="scene-stage sticky top-0 h-svh min-h-[600px]">
            <div className="scene-photo absolute left-[12%] top-[22%] w-[80%] max-w-5xl bg-card p-2 pb-8 shadow-soft md:left-[12%] md:w-[76%] md:p-3 md:pb-11">
              <div className="aspect-[4/3] overflow-hidden md:aspect-[3/2]">
                  <img src={m.image} alt={m.imageAlt} width={1536} height={1024} loading={i === 0 ? "eager" : "lazy"} fetchPriority={i === 0 ? "high" : "auto"} className={`h-full w-full object-cover ${m.color ? "" : "grayscale"}`} />
              </div>
            </div>
            <div className="scene-caption absolute left-[15%] top-[55%] z-10 w-[80%] max-w-2xl bg-card px-5 py-5 text-foreground shadow-soft md:left-[28%] md:top-[56%] md:w-[55%] md:px-9 md:py-9">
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

  const perchSequence = (
    <section className="perch-sequence relative isolate" aria-label="Perch support journey">
      <span ref={(el) => { sectionRefs.current[6] = el; }} className="sequence-marker marker-arrival" aria-hidden="true" />
      <span ref={(el) => { sectionRefs.current[7] = el; }} className="sequence-marker marker-guilt" aria-hidden="true" />
      <span ref={(el) => { sectionRefs.current[8] = el; }} className="sequence-marker marker-scan" aria-hidden="true" />
      <span ref={(el) => { sectionRefs.current[9] = el; }} className="sequence-marker marker-emotions" aria-hidden="true" />
      <div className="sequence-stage sticky top-0 h-svh min-h-[600px] overflow-hidden">

        <div className="sequence-poster sequence-emotions emotions absolute inset-0 flex items-end overflow-hidden">
           <img src={emotions.image} alt={emotions.imageAlt} width={1536} height={1024} loading="lazy" className="poster-image absolute inset-0 h-full w-full object-cover" />
          <div className="poster-shade absolute inset-0" />
          {posterCopy(emotions)}
        </div>

        <div className="sequence-poster sequence-guilt guilt absolute inset-0 flex items-end overflow-hidden">
           <img src={guilt.image} alt={guilt.imageAlt} width={1536} height={1024} loading="lazy" className="poster-image absolute inset-0 h-full w-full object-cover" />
          <div className="poster-shade absolute inset-0" />
          {posterCopy(guilt)}
        </div>

        <div className="sequence-poster sequence-arrival absolute inset-0 flex items-end overflow-hidden">
           <img src={arrival.image} alt={arrival.imageAlt} width={1536} height={1024} loading="lazy" className="poster-image absolute inset-0 h-full w-full object-cover" />
          <div className="poster-shade absolute inset-0" />
          {posterCopy(arrival)}
        </div>

        <div className="sequence-scan absolute inset-0">
          <div className="sequence-scan-photo absolute left-[12%] top-[18%] w-[80%] max-w-5xl bg-card p-2 pb-8 shadow-soft md:left-[12%] md:w-[76%] md:p-3 md:pb-11">
             <div className="aspect-[4/3] overflow-hidden md:aspect-[3/2]"><img src={scan.image} alt={scan.imageAlt} width={1536} height={1024} loading="lazy" className="h-full w-full object-cover" /></div>
          </div>
          <div className="sequence-scan-caption absolute left-[15%] top-[52%] z-10 w-[80%] max-w-2xl bg-card px-5 py-5 text-foreground shadow-soft md:left-[28%] md:top-[55%] md:w-[55%] md:px-9 md:py-9">
            <div className="mb-4 flex flex-wrap items-center gap-x-3 gap-y-2 font-sans text-[0.65rem] font-medium uppercase text-muted-foreground"><span className="bg-sage-soft px-2.5 py-1 text-ink">Day {scan.day}</span><span>{scan.date}</span></div>
            <h2 className="text-3xl leading-[1.05] md:text-5xl lg:text-6xl">{scan.title}</h2>
            <p className="mt-4 max-w-lg text-sm leading-relaxed md:text-lg">{scan.line}</p>
          </div>
        </div>
      </div>
    </section>
  );

  return (
      <div ref={containerRef} className="relative z-10" id="journey">
       <div ref={roadRef} aria-hidden="true" className="journey-road pointer-events-none fixed inset-0 z-0" style={{ backgroundImage: `url(${road})` }} />
      <nav aria-label="Journey timeline" aria-hidden={!inJourney} className={`fixed left-3 top-1/2 z-30 flex h-[62svh] max-h-[620px] -translate-y-1/2 flex-col items-center justify-between transition-opacity duration-500 md:left-7 lg:left-10 ${inJourney ? "opacity-100" : "pointer-events-none opacity-0"}`}>
        <span className="timeline-endpoint">APR ’25</span>
        <div className="relative flex w-full flex-1 flex-col items-center justify-between py-4">
           <div className="absolute inset-y-[26px] left-1/2 w-px -translate-x-1/2 bg-sage/35" />
           <div className="absolute left-1/2 top-[26px] w-px -translate-x-1/2 bg-gold transition-[height] duration-500" style={{ height: `calc((100% - 3.25rem) * ${active / (moments.length - 1)})` }} />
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
               <span className={`block rounded-full transition-all duration-300 ${i === active ? "h-3 w-3 bg-gold" : i < active ? "h-2 w-2 timeline-dot-past" : "h-2 w-2 timeline-dot-future"}`} />
               {i === active && !m.presentation && <span className="absolute left-6 whitespace-nowrap bg-sage px-1.5 py-1 font-sans text-[0.6rem] font-medium text-card md:left-9">{m.date}</span>}
            </Button>
          ))}
        </div>
        <span className="timeline-endpoint">AUG ’26</span>
      </nav>
       <Button
         type="button"
         variant="secondary"
         tabIndex={showSkip ? 0 : -1}
         aria-hidden={!showSkip}
         onClick={() => sectionRefs.current[6]?.scrollIntoView({ behavior: "smooth", block: "start" })}
          className={`fixed bottom-7 left-1/2 z-30 h-9 -translate-x-1/2 rounded-full border border-border px-4 font-sans text-xs shadow-soft transition-opacity duration-500 md:bottom-10 ${showSkip ? "opacity-100" : "pointer-events-none opacity-0"}`}
       >
         Skip to Day 154
       </Button>

       {scenes.slice(0, 6)}
       {perchSequence}
      {scenes.slice(10)}
    </div>
  );
}
