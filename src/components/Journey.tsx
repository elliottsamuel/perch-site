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
    const el = containerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => setInJourney(entries[0]?.isIntersecting ?? false),
      { rootMargin: "-12% 0px -12% 0px", threshold: 0 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const current = moments[active] ?? moments[0];
  if (!current) return null;

  return (
    <div ref={containerRef} className="relative" id="journey">
      <nav aria-label="Journey timeline" className={`fixed left-3 top-1/2 z-30 flex h-[62svh] max-h-[620px] -translate-y-1/2 flex-col items-center justify-between transition-opacity duration-500 md:left-7 lg:left-10 ${inJourney ? "opacity-100" : "pointer-events-none opacity-0"}`}>
        <span className="timeline-endpoint">APR ’25</span>
        <div className="relative flex w-full flex-1 flex-col items-center justify-between py-4">
          <div className="absolute inset-y-5 left-1/2 w-px -translate-x-1/2 bg-card/50" />
          <div className="absolute left-1/2 top-5 w-px -translate-x-1/2 bg-gold transition-[height] duration-500" style={{ height: `calc((100% - 2.5rem) * ${active / (moments.length - 1)})` }} />
          {moments.map((m, i) => (
            <Button
              key={m.id}
              type="button"
              aria-label={`${m.date}: ${m.title}`}
              aria-current={i === active ? "step" : undefined}
              title={`${m.date} · ${m.title}`}
              onClick={() => sectionRefs.current[i]?.scrollIntoView({ behavior: "smooth", block: "start" })}
              variant="ghost"
              size="icon"
              className={`relative z-10 grid h-5 w-5 place-items-center rounded-full p-0 transition-transform duration-300 hover:scale-125 hover:bg-transparent ${i === active ? "scale-125" : ""}`}
            >
              <span className={`block rounded-full border border-card/75 transition-all duration-300 ${i === active ? "h-3 w-3 bg-gold" : i < active ? "h-2 w-2 bg-gold" : "h-2 w-2 bg-card/80"}`} />
              {i === active && <span className="absolute left-7 whitespace-nowrap font-sans text-[0.6rem] font-medium text-card drop-shadow-md md:left-9">{m.date}</span>}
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

      {moments.map((m, i) => (
        <section
          key={m.id}
          data-idx={i}
          ref={(el) => { sectionRefs.current[i] = el; }}
          className={`journey-scene relative isolate flex min-h-[110svh] items-end overflow-hidden bg-ink ${m.id === "perch-arrives" ? "arrival-scene" : ""}`}
          aria-label={`${m.date}: ${m.title}`}
        >
          <div className="absolute inset-0 overflow-hidden">
            <img
              src={m.image}
              alt={m.imageAlt}
              width={1536}
              height={1024}
              loading={i < 2 ? "eager" : "lazy"}
              className={`scene-image h-full w-full object-cover ${m.color ? "" : "grayscale"}`}
            />
          </div>
          <div className="scene-scrim absolute inset-0" />
          <div className="relative z-10 w-full pl-20 pr-6 pb-48 pt-48 text-card md:pl-36 md:pb-28 lg:pl-48 lg:pr-[24rem]">
            <p className="mb-5 font-sans text-[0.7rem] font-medium uppercase text-card/80">{m.date} <span className="mx-2 text-gold">/</span> {String(i + 1).padStart(2, "0")} of {moments.length}</p>
            <h2 className={`max-w-4xl text-4xl leading-[1.05] md:text-7xl lg:text-[6rem] ${m.id === "perch-arrives" ? "text-gold" : ""}`}>{m.title}</h2>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-card/90 md:text-xl">{m.line}</p>
            {m.phone && (
              <div className="mt-8">
                <a href="tel:+18335673724" className="font-serif text-2xl text-card underline decoration-gold underline-offset-8 md:text-4xl">(833) 56-PERCH</a>
                <p className="mt-3 text-sm text-card/80">(833) 567-3724 — Try it. Call now.</p>
              </div>
            )}
          </div>
        </section>
      ))}
    </div>
  );
}
