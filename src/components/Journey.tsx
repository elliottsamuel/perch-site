import { useEffect, useRef, useState } from "react";
import { moments } from "./journey-data";
import { Meters } from "./Meters";

export function Journey() {
  const [active, setActive] = useState(0);
  const [inJourney, setInJourney] = useState(false);
  const [explainerOpen, setExplainerOpen] = useState(false);
  const shownExplainer = useRef(false);
  const sectionRefs = useRef<(HTMLElement | null)[]>([]);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number((entry.target as HTMLElement).dataset["idx"]);
            setActive(idx);
          }
        });
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 },
    );
    sectionRefs.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => setInJourney(entries[0]?.isIntersecting ?? false),
      { threshold: 0 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (inJourney && !shownExplainer.current) {
      shownExplainer.current = true;
      setExplainerOpen(true);
      const t = setTimeout(() => setExplainerOpen(false), 9000);
      return () => clearTimeout(t);
    }
    return;
  }, [inJourney]);

  const current = moments[active]!;

  return (
    <div ref={containerRef} className="relative" id="journey">
      {/* Left rail */}
      <div className="pointer-events-none fixed left-5 top-1/2 z-30 hidden -translate-y-1/2 md:block lg:left-10">
        <div className="relative flex flex-col items-center gap-5">
          <span className="label-eyebrow absolute -top-10 whitespace-nowrap text-[0.5625rem]">
            Diagnosis
          </span>
          <div className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-border" />
          {moments.map((m, i) => (
            <span
              key={m.id}
              className="transition-calm relative block rounded-full"
              style={{
                width: i === active ? 11 : 6,
                height: i === active ? 11 : 6,
                backgroundColor:
                  i <= active ? "var(--sage)" : "var(--border)",
                opacity: i === active ? 1 : i < active ? 0.75 : 0.6,
              }}
            />
          ))}
          <span className="label-eyebrow absolute -bottom-10 whitespace-nowrap text-[0.5625rem]">
            Remission
          </span>
        </div>
      </div>

      {/* Mobile thin rail */}
      <div className="pointer-events-none fixed inset-y-0 left-0 z-30 w-px bg-border md:hidden">
        <div
          className="transition-calm w-px bg-sage"
          style={{
            height: `${((active + 1) / moments.length) * 100}%`,
          }}
        />
      </div>

      <Meters
        momentValue={current.moment}
        baselineValue={current.baseline}
        {...(current.callout ? { callout: current.callout } : {})}
        explainerOpen={explainerOpen}
        onToggleExplainer={() => setExplainerOpen((v) => !v)}
        visible={inJourney}
      />

      {moments.map((m, i) => (
        <section
          key={m.id}
          data-idx={i}
          ref={(el) => {
            sectionRefs.current[i] = el;
          }}
          className="flex min-h-[100svh] items-center px-8 pb-28 pt-24 md:px-24 lg:pr-72"
        >
          <div
            className="transition-calm max-w-2xl"
            style={{
              opacity: i === active ? 1 : 0.22,
              transform: i === active ? "translateY(0)" : "translateY(8px)",
            }}
          >
            <p className="label-eyebrow">{m.date}</p>
            <h2 className="mt-5 text-3xl leading-tight md:text-5xl">
              {m.title}
            </h2>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
              {m.line}
            </p>

            {m.placeholder && (
              <p className="mt-6 inline-block border border-dashed border-border px-3 py-1.5 text-[0.6875rem] uppercase tracking-[0.18em] text-muted-foreground">
                Placeholder
              </p>
            )}

            {m.phone && (
              <div className="mt-10">
                <a
                  href="tel:+18335673724"
                  className="font-serif text-3xl text-sage underline-offset-8 transition-colors hover:underline md:text-5xl"
                >
                  (833) 56-PERCH
                </a>
                <p className="mt-3 text-sm text-muted-foreground">
                  (833) 567-3724 — Try it. Call now.
                </p>
              </div>
            )}
          </div>
        </section>
      ))}
    </div>
  );
}
