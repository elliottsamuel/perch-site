import { useEffect, useRef } from "react";
import { moments } from "./journey-data";
import road from "@/assets/journey-river-sparse.jpg";

export function Journey() {
  const sectionRefs = useRef<(HTMLElement | null)[]>([]);
  const roadRef = useRef<HTMLDivElement | null>(null);
  const quoteRef = useRef<HTMLElement | null>(null);
  const flowRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let frame = 0;
    const safari = /AppleWebKit/.test(navigator.userAgent) && !/(Chrome|Chromium|CriOS)/.test(navigator.userAgent);
    const whatIfStage = sectionRefs.current[6]?.querySelector<HTMLElement>(".poster-stage");
    if (safari) {
      flowRef.current?.classList.add("safari-journey");
      if (whatIfStage) whatIfStage.style.animation = "none";
    }
    const updateVisibility = () => {
      const first = sectionRefs.current[0];
      const last = sectionRefs.current[5];
      if (!first || !last) return;
      const viewport = window.innerHeight;
      const firstRect = first.getBoundingClientRect();
      const lastRect = last.getBoundingClientRect();
      const quote = quoteRef.current;
      if (safari && quote && whatIfStage) {
        const quoteRect = quote.getBoundingClientRect();
        const timeline = Math.min(1, Math.max(0, (viewport - quoteRect.top) / (viewport + quoteRect.height)));
        // Safari's sticky stage is still below the viewport at the start of
        // this interval, so begin its travel before the quote darkens.
        const arrival = Math.min(1, Math.max(0, (timeline - 0.42) / 0.22));
        const offset = (1 - arrival) * viewport;
        whatIfStage.style.transform = `translate3d(0, ${offset}px, 0)`;
      }
      // The story is far below the opening for several screens. Avoid reading
      // every scene or repainting the fixed road while the opening animates.
      if (firstRect.top > viewport || lastRect.bottom < 0) {
        roadRef.current?.style.setProperty("--road-opacity", "0");
        return;
      }
      // The road is present as soon as the story starts fading in over the
      // opening, so the entrance is one continuous fade instead of a pop.
      const roadVisible = firstRect.top < viewport && lastRect.bottom > viewport * 0.45;
      roadRef.current?.style.setProperty("--road-opacity", roadVisible ? "1" : "0");
       // Anchor the parallax to the first scene's entrance, not the page origin:
       // this keeps the background at zero until the story arrives without a jump.
       if (roadVisible) roadRef.current?.style.setProperty("--road-offset", `${Math.round(Math.min(0, firstRect.top) * 0.45)}px`);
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

  const programTitle = (title: string) => {
    const marker = "Perch Program: ";
    if (!title.startsWith(marker)) return title;
    return (<>Perch Program: <em className="italic">{title.slice(marker.length)}</em></>);
  };

  const scenes = moments.map((m, i) => {
    const poster = Boolean(m.presentation);
    return (
      <section
        key={m.id}
        data-idx={i}
        ref={(el) => { sectionRefs.current[i] = el; }}
        className={`journey-scene relative isolate overflow-clip ${poster ? "poster-scene" : "snapshot-scene"} ${m.id}`}
        aria-label={m.id === "remission" || m.id === "perch-arrives" ? m.title : `Day ${m.day}: ${m.title}`}
      >
        {poster ? (
          <div className="poster-stage sticky top-0 flex h-svh min-h-[600px] items-end overflow-hidden">
              <img src={m.image} alt={m.imageAlt} width={1536} height={1024} loading="lazy" className="poster-image absolute inset-0 h-full w-full object-cover" />
              <div className="poster-shade absolute inset-0" />
              <div className="poster-copy relative z-10 mb-36 ml-9 mr-5 max-w-2xl text-card md:mb-24 md:ml-20 lg:ml-28">
              {m.id !== "remission" && m.id !== "perch-arrives" && (
              <div className="mb-4 flex flex-wrap items-center gap-x-3 gap-y-1 font-sans text-[0.65rem] font-semibold uppercase text-card/90">
                 <span className="rounded-md border border-card/60 px-2.5 py-1 text-card/90">Day {m.day}</span>
              </div>
              )}
              {m.eyebrow && <p className="mb-3"><span className="inline-block bg-gold px-2.5 py-1 font-sans text-xs font-bold uppercase text-ink">{m.eyebrow}</span></p>}
              <h2 className="text-4xl leading-[1.05] md:text-7xl">{programTitle(m.title)}</h2>
               <p className="mt-3 max-w-lg whitespace-pre-line text-sm leading-relaxed md:mt-4 md:text-xl">{m.line}</p>
                {m.phone && <div className="mt-6"><a href="tel:8335673724" target="_top" aria-label="Call Perch at 833-567-3724" className="relative z-20 inline-block touch-manipulation font-serif text-2xl underline decoration-gold underline-offset-8 md:text-4xl">(833) 56-PERCH</a></div>}
             </div>
          </div>
        ) : (
          <div className="scene-stage sticky top-0 h-svh min-h-[600px]">
              <div className="scene-photo absolute left-[8%] top-[22%] w-[84%] max-w-5xl bg-card p-2 pb-8 shadow-soft md:relative md:left-auto md:top-auto md:w-[min(86vw,74svh,980px)] md:max-w-none md:shrink-0 md:p-3 md:pb-8 lg:w-[min(82vw,78svh,1020px)]">
              <div className="aspect-[4/3] overflow-hidden md:aspect-[3/2]">
                  <img src={m.image} alt={m.imageAlt} width={1536} height={1024} loading={i === 0 ? "eager" : "lazy"} fetchPriority={i === 0 ? "high" : "auto"} className="h-full w-full object-cover" />
              </div>
            </div>
              <div className="scene-caption absolute left-[8%] top-[55%] z-10 w-[84%] max-w-2xl bg-card px-6 py-6 text-sage-deep shadow-label md:relative md:left-auto md:right-auto md:top-auto md:mx-0 md:w-max md:max-w-[calc(100%-3rem)] md:shrink-0 md:px-7 md:py-5 lg:px-8 lg:py-6">
              <div className="mb-4 flex flex-wrap items-center gap-x-3 gap-y-2 font-sans text-[0.65rem] font-medium uppercase text-muted-foreground">
                 <span className="rounded-md border border-sage/50 px-2.5 py-1 text-sage-deep/80">Day {m.day}</span>
               </div>
                <h2 className="text-[2rem] leading-[1.05] md:text-[2rem] lg:text-[2.5rem]">{programTitle(m.title)}</h2>
                 <p className="mt-2 max-w-lg text-base leading-relaxed text-sage-deep/80 md:mt-1 md:max-w-none md:text-lg lg:text-[1.1875rem]">{m.line}</p>
            </div>
          </div>
        )}
      </section>
    );
  });

  return (
      <div ref={flowRef} className="journey-flow relative z-10" id="journey">
       <div ref={roadRef} aria-hidden="true" className="journey-road pointer-events-none fixed inset-0 z-0" style={{ backgroundImage: `url(${road})` }} />
       {scenes.slice(0, 6)}
        <section ref={quoteRef} className="post-story-quote relative" aria-label="A reflection on family and illness">
          <div className="post-story-quote-stage sticky top-0 h-svh overflow-hidden">
            <div className="post-story-quote-backdrop absolute inset-0" aria-hidden="true" />
            <div className="post-story-quote-panel absolute inset-0 flex items-center justify-center bg-card px-8 py-8 md:px-24 md:py-12">
              <div className="evidence-card mx-auto w-full max-w-4xl text-foreground">
                <blockquote className="font-serif text-[1.8125rem] leading-snug md:text-[2.625rem]">“Any major illness transforms a patient’s—really, an entire family’s—life.”</blockquote>
                <p className="mt-5 max-w-3xl font-sans text-xs leading-relaxed text-muted-foreground md:text-sm">Paul Kalanithi, neurosurgeon and New York Times bestselling author of <cite>When Breath Becomes Air</cite></p>
              </div>
            </div>
          </div>
        </section>
       {scenes.slice(6)}
    </div>
  );
}
