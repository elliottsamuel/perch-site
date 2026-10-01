import { useEffect, useRef, useState } from "react";
import { moments } from "./journey-data";
import { Button } from "@/components/ui/button";
import road from "@/assets/journey-river-sparse.jpg";

export function Journey() {
  const [showSkip, setShowSkip] = useState(false);
  const sectionRefs = useRef<(HTMLElement | null)[]>([]);
  const roadRef = useRef<HTMLDivElement | null>(null);
  const skipRef = useRef<HTMLButtonElement | null>(null);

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
        setShowSkip(false);
        skipRef.current?.style.setProperty("--skip-opacity", "0");
        roadRef.current?.style.setProperty("--road-opacity", "0");
        return;
      }
      const dayTwo = sectionRefs.current[1]?.getBoundingClientRect();
      const perchScene = document.querySelector<HTMLElement>(".perch-sequence")?.getBoundingClientRect();
      // Perch starts appearing at 13% of its view timeline and settles at 20%.
      const dayTwoLeaving = Boolean(dayTwo && (viewport - dayTwo.top) / (dayTwo.height + viewport) >= 0.65);
      const perchProgress = perchScene ? (viewport - perchScene.top) / (perchScene.height + viewport) : 0;
      const skipOpacity = dayTwoLeaving ? Math.min(1, Math.max(0, (0.2 - perchProgress) / 0.07)) : 0;
      skipRef.current?.style.setProperty("--skip-opacity", String(skipOpacity));
      setShowSkip(skipOpacity > 0.01);

      // The road is present as soon as the story starts fading in over the
      // opening, so the entrance is one continuous fade instead of a pop.
      const roadVisible = firstRect.top < viewport && lastRect.bottom > viewport * 0.45;
      roadRef.current?.style.setProperty("--road-opacity", roadVisible ? "1" : "0");
      // The fixed repeating image repaints on every background-position change.
      // Keep it still during the expensive opening crossfade, then resume the
      // existing parallax once the first story frame has fully arrived.
      if (roadVisible && firstRect.top <= 0) roadRef.current?.style.setProperty("--road-offset", `${Math.round(-window.scrollY * 0.45)}px`);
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

  const sequenceMoments = moments.slice(6, 10);
  const arrival = sequenceMoments[0];
  const guilt = sequenceMoments[1];
  const scan = sequenceMoments[2];
  const emotions = sequenceMoments[3];
  if (!arrival || !guilt || !scan || !emotions) return null;

  const posterCopy = (m: typeof arrival) => (
    <div className="poster-copy relative z-10 mb-36 ml-9 mr-5 max-w-2xl text-card md:mb-24 md:ml-20 lg:ml-28">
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
              <div className="poster-copy relative z-10 mb-36 ml-9 mr-5 max-w-2xl text-card md:mb-24 md:ml-20 lg:ml-28">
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
              <div className="scene-photo absolute left-[7%] top-[22%] w-[80%] max-w-5xl bg-card p-2 pb-8 shadow-soft md:relative md:left-auto md:top-auto md:w-[min(66vw,52svh,700px)] md:max-w-none md:shrink-0 md:p-3 md:pb-8 lg:w-[min(72vw,62svh,850px)]">
              <div className="aspect-[4/3] overflow-hidden md:aspect-[3/2]">
                  <img src={m.image} alt={m.imageAlt} width={1536} height={1024} loading={i === 0 ? "eager" : "lazy"} fetchPriority={i === 0 ? "high" : "auto"} className={`h-full w-full object-cover ${m.color ? "" : "grayscale"}`} />
              </div>
            </div>
              <div className="scene-caption absolute left-[8%] top-[55%] z-10 w-[80%] max-w-2xl bg-card px-5 py-5 text-foreground shadow-soft md:relative md:left-auto md:right-auto md:top-auto md:mx-0 md:w-max md:max-w-[calc(100%-3rem)] md:shrink-0 md:px-6 md:py-4 lg:px-7 lg:py-5">
              <div className="mb-4 flex flex-wrap items-center gap-x-3 gap-y-2 font-sans text-[0.65rem] font-medium uppercase text-muted-foreground">
                 <span className="bg-sage-soft px-2.5 py-1 text-ink">Day {m.day}</span>
                <span>{m.date}</span>
              </div>
               <h2 className="text-3xl leading-[1.05] md:text-3xl lg:text-4xl">{m.title}</h2>
                <p className="mt-4 max-w-lg text-sm leading-relaxed md:mt-3 md:max-w-none md:text-base lg:text-[1.0625rem]">{m.line}</p>
            </div>
          </div>
        )}
      </section>
    );
  });

  const perchSequence = (
    <section className="perch-sequence relative isolate" aria-label="Perch support journey">
      <span ref={(el) => { sectionRefs.current[6] = el; }} className="sequence-marker marker-arrival" aria-hidden="true" />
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
            <div className="sequence-scan-photo absolute left-[7%] top-[18%] w-[80%] max-w-5xl bg-card p-2 pb-8 shadow-soft md:relative md:left-auto md:top-auto md:w-[min(66vw,52svh,700px)] md:max-w-none md:shrink-0 md:p-3 md:pb-8 lg:w-[min(72vw,62svh,850px)]">
             <div className="aspect-[4/3] overflow-hidden md:aspect-[3/2]"><img src={scan.image} alt={scan.imageAlt} width={1536} height={1024} loading="lazy" className="h-full w-full object-cover" /></div>
          </div>
            <div className="sequence-scan-caption absolute left-[8%] top-[52%] z-10 w-[80%] max-w-2xl bg-card px-5 py-5 text-foreground shadow-soft md:relative md:left-auto md:right-auto md:top-auto md:mx-0 md:w-max md:max-w-[calc(100%-3rem)] md:shrink-0 md:px-6 md:py-4 lg:px-7 lg:py-5">
            <div className="mb-4 flex flex-wrap items-center gap-x-3 gap-y-2 font-sans text-[0.65rem] font-medium uppercase text-muted-foreground"><span className="bg-sage-soft px-2.5 py-1 text-ink">Day {scan.day}</span><span>{scan.date}</span></div>
              <h2 className="text-3xl leading-[1.05] md:text-3xl lg:text-4xl">{scan.title}</h2>
              <p className="mt-4 max-w-lg text-sm leading-relaxed md:mt-3 md:max-w-none md:text-base lg:text-[1.0625rem]">{scan.line}</p>
          </div>
        </div>
      </div>
    </section>
  );

  return (
      <div className="relative z-10" id="journey">
       <div ref={roadRef} aria-hidden="true" className="journey-road pointer-events-none fixed inset-0 z-0" style={{ backgroundImage: `url(${road})` }} />
       <Button
         ref={skipRef}
         type="button"
         variant="secondary"
         tabIndex={showSkip ? 0 : -1}
         aria-hidden={!showSkip}
         onClick={() => sectionRefs.current[6]?.scrollIntoView({ behavior: "smooth", block: "start" })}
          className={`journey-skip fixed bottom-7 left-1/2 z-30 h-9 -translate-x-1/2 rounded-full border border-border px-4 font-sans text-xs shadow-soft md:bottom-10 ${showSkip ? "" : "pointer-events-none"}`}
       >
         Skip to Day 154
       </Button>

       {scenes.slice(0, 6)}
       {perchSequence}
      {scenes.slice(10)}
    </div>
  );
}
