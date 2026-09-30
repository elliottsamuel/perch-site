import { useEffect, useRef } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Journey } from "@/components/Journey";
import { moments } from "@/components/journey-data";
import logo from "@/assets/perch-logo.png.asset.json";
import christina from "@/assets/christina.jpg.asset.json";
import elliott from "@/assets/elliott.jpg.asset.json";
import { ArrowDown } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    links: [...new Set(moments.map((m) => m.image))].map((href) => ({ rel: "preload", as: "image", href })),
    meta: [
      { title: "Perch — Supporting the emotional journey of healing" },
      {
        name: "description",
        content:
          "Perch is evidence-informed software supporting the emotional journey of healing, starting with caretakers.",
      },
      {
        property: "og:title",
        content: "Perch — Supporting the emotional journey of healing",
      },
      {
        property: "og:description",
        content:
          "Evidence-informed software supporting the emotional journey of healing, starting with caretakers.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const team = [
  {
    name: "Christina Cha Lemberger",
    photo: christina.url,
    bio: "National Board Certified Health & Wellness Coach and former corporate communications executive. Came up with the idea behind Perch while caring for her mother through early-onset dementia.",
  },
  {
    name: "Elliott Lemberger",
    photo: elliott.url,
    bio: "Former head of design at Tesla. Stanford d.school lecturer. Named inventor on 100+ patents. Dedicated to helping more people heal.",
  },
];

function Index() {
  const introRef = useRef<HTMLDivElement>(null);
  const evidenceRef = useRef<HTMLElement>(null);
  const platformRef = useRef<HTMLElement>(null);
  const openingRef = useRef<HTMLDivElement>(null);
  const journeyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        if (!introRef.current) return;
        const progress = Math.min(1, Math.max(0, window.scrollY / (window.innerHeight * 0.8)));
          introRef.current.style.setProperty("--intro-dim", String(progress));
         const viewport = window.innerHeight;
         const clamp = (value: number) => Math.min(1, Math.max(0, value));
         const evidenceBottom = evidenceRef.current?.getBoundingClientRect().bottom ?? viewport * 2;
         const platformTop = platformRef.current?.getBoundingClientRect().top ?? viewport * 2;
         const journeyTop = journeyRef.current?.getBoundingClientRect().top ?? viewport * 2;
         const handoff = clamp((viewport * 1.12 - evidenceBottom) / (viewport * 0.7));
         const story = clamp((viewport * 0.9 - journeyTop) / (viewport * 0.9));
          const callout = clamp((-platformTop - viewport * 0.15) / (viewport * 0.2));
          evidenceRef.current?.style.setProperty("--evidence-bg-opacity", String(1 - handoff));
         openingRef.current?.style.setProperty("--green-opacity", String(handoff * (1 - story)));
         platformRef.current?.style.setProperty("--statement-opacity", String(1 - story));
         platformRef.current?.style.setProperty("--statement-rise", `${(1 - handoff) * 110}svh`);
          platformRef.current?.style.setProperty("--callout-opacity", String(callout * (1 - story)));
          platformRef.current?.style.setProperty("--statement-links", callout > 0.6 && story < 0.5 ? "auto" : "none");
         journeyRef.current?.style.setProperty("--story-opacity", String(story));
      });
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <main>
        {/* Intro */}
          <section className="intro-scroll fixed inset-0 h-svh bg-background">
          <div ref={introRef} className="intro-frame flex h-svh flex-col items-center justify-center bg-background px-6 pb-24 pt-16 text-center">
          <div className="w-full max-w-4xl">
            <h1><img src={logo.url} alt="Perch" className="mx-auto block h-auto w-full max-w-[780px]" /></h1>
            <p className="mx-auto mt-2 max-w-2xl font-serif text-2xl leading-snug text-muted-foreground md:mt-5 md:text-4xl">Giving caregivers a place to land</p>
          </div>
          <a href="#evidence" aria-label="Scroll to the evidence" className="absolute bottom-9 flex flex-col items-center gap-3 text-muted-foreground transition-colors hover:text-foreground">
             <span className="text-[0.65rem] font-medium uppercase">Scroll</span>
            <ArrowDown className="h-6 w-6 animate-bounce" aria-hidden="true" />
          </a>
           <div aria-hidden="true" className="intro-dim pointer-events-none absolute inset-0 bg-background" />
         </div>
        </section>
         <div aria-hidden="true" className="h-svh" />

        {/* Evidence */}
          <section id="evidence" ref={evidenceRef} className="evidence-scroll relative z-10">
            <div className="evidence-frame sticky top-0 flex h-svh items-center justify-center px-8 py-8 md:px-24 md:py-12">
              <div className="evidence-card mx-auto flex max-h-full w-full max-w-4xl flex-col justify-center gap-14 overflow-y-auto text-foreground md:gap-20">
               <div>
                   <p className="font-serif text-2xl leading-snug md:text-4xl">Across 14 studies of 1,646 parents of children with cancer, when parents struggled emotionally, their children’s quality of life suffered too.</p>
                  <p className="mt-5 max-w-3xl text-xs leading-relaxed text-muted-foreground md:text-sm">Bakula, D. M., Mullins, L. L., et al. (2020). The Relationship Between Parent Distress and Child Quality of Life in Pediatric Cancer: A Meta-Analysis. Journal of Pediatric Nursing, 50, 14–19.</p>
               </div>
                <div>
                   <p className="font-serif text-2xl leading-snug md:text-4xl">Across 54 trials, including caregivers was what made the difference in keeping patients out of the hospital after discharge.</p>
                  <p className="mt-5 max-w-3xl text-xs leading-relaxed text-muted-foreground md:text-sm">Levoy, K., et al. (2022). Caregiver Engagement Enhances Outcomes Among Randomized Control Trials of Transitional Care Interventions. Medical Care.</p>
               </div>
             </div>
           </div>
         </section>

          <div ref={openingRef} className="opening-overlay pointer-events-none fixed inset-0 z-10" aria-hidden="true">
            <div className="opening-green absolute inset-0 bg-sage-deep" />
          </div>
           <section ref={platformRef} className="platform-scroll pointer-events-none relative z-10">
            <div className="platform-frame pointer-events-none fixed inset-0 flex h-svh flex-col items-center justify-center px-5 md:px-12">
               <div className="platform-card flex aspect-square w-[min(82vw,48svh,560px)] items-center justify-center bg-card px-6 py-6 text-center shadow-soft md:px-10">
                 <p className="font-serif text-[clamp(2.05rem,4.2vw,3.5rem)] leading-[1.08] text-ink"><span className="text-gold">Perch</span> is a new platform dedicated to helping <span className="text-gold">caretakers</span> navigate <span className="text-sage">the emotional journey of caring for a loved one.</span></p>
             </div>
               <a href="#journey" onClick={(event) => { event.preventDefault(); journeyRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }); }} className="platform-link absolute bottom-[7%] flex flex-col items-center gap-2 text-card transition-opacity hover:opacity-70" aria-label="See how Perch works">
                 <span className="font-serif text-center text-xl leading-tight md:text-2xl">See how<br />Perch works</span>
                 <ArrowDown className="h-10 w-6 stroke-[1.25] text-gold" aria-hidden="true" />
             </a>
           </div>
         </section>

          <div ref={journeyRef} className="journey-entrance"><Journey /></div>

        {/* Where we are */}
          <section id="after-journey" className="closing-chapter relative z-10 bg-background">
          <div className="sticky top-0 flex min-h-svh items-center bg-background px-8 py-16 md:px-24 md:py-24">
          <div className="grid w-full max-w-5xl gap-10 md:grid-cols-[14rem_1fr]">
            <p className="label-eyebrow md:pt-2">Where we are</p>
            <p className="max-w-2xl text-lg leading-relaxed text-muted-foreground md:text-xl">
              Perch is in its early stages, a concept we’re deeply committed to
              building. We already have valuable partners on board, and we’re
              looking for aligned, interested parties to help bring it to life.
            </p>
          </div>
          </div>
        </section>

        {/* Team */}
         <section className="closing-chapter relative z-10 border-t border-border bg-background">
          <div className="sticky top-0 flex min-h-svh flex-col justify-center bg-background px-8 py-6 md:px-24 md:py-24">
          <p className="label-eyebrow">Who we are</p>
          <div className="mt-6 grid max-w-5xl gap-5 md:mt-14 md:grid-cols-2 md:gap-16">
            {team.map((p) => (
              <div key={p.name}>
                <img
                  src={p.photo}
                  alt={p.name}
                  className="h-24 w-24 rounded-full object-cover grayscale md:h-40 md:w-40"
                />
                <h3 className="mt-3 text-2xl md:mt-7">{p.name}</h3>
                 <p className="mt-1 max-w-md text-base leading-relaxed text-muted-foreground md:mt-4">
                  {p.bio}
                </p>
              </div>
            ))}
          </div>
          </div>
        </section>

        {/* Contact */}
        <section
          id="contact"
           className="relative z-10 border-t border-border bg-card px-8 py-28 text-center md:py-40"
        >
          <a
            href="#contact"
            className="inline-block border border-sage px-10 py-4 font-serif text-lg text-sage transition-colors duration-500 hover:bg-sage hover:text-primary-foreground"
          >
            Get in touch
          </a>
        </section>
      </main>

       <footer className="relative z-10 flex flex-col items-center bg-background px-8 pb-12 pt-24 text-center md:pt-32">
        <img src={logo.url} alt="Perch" className="h-auto w-full max-w-[680px]" />
        <p className="mt-2 font-serif text-2xl leading-snug text-muted-foreground md:mt-4 md:text-4xl">Giving caregivers a place to land</p>
        <p className="mt-16 text-xs text-muted-foreground md:mt-24">
          © {new Date().getFullYear()} Perch
        </p>
      </footer>
    </div>
  );
}
