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

  useEffect(() => {
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        if (!introRef.current) return;
        const progress = Math.min(1, Math.max(0, window.scrollY / (window.innerHeight * 0.8)));
          introRef.current.style.setProperty("--intro-dim", String(progress));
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
         <section id="evidence" className="evidence-scroll relative z-10 bg-sage-deep">
           <div className="sticky top-0 flex h-svh items-center justify-center px-4 py-5 md:px-12 md:py-10">
             <div className="evidence-card flex max-h-full w-full max-w-5xl flex-col justify-center gap-7 overflow-y-auto border border-card/20 bg-sage-panel px-7 py-8 text-card shadow-soft md:gap-14 md:px-16 md:py-14">
               <div>
                 <p className="font-serif text-[clamp(1.45rem,2.6vw,2.5rem)] leading-snug">Across 14 studies of 1,646 parents of children with cancer, parents’ distress was significantly linked to their child’s quality of life.</p>
                 <p className="mt-3 max-w-3xl text-[0.68rem] leading-relaxed text-sage-soft md:mt-5 md:text-sm">Bakula, D. M., Mullins, L. L., et al. (2020). The Relationship Between Parent Distress and Child Quality of Life in Pediatric Cancer: A Meta-Analysis. Journal of Pediatric Nursing, 50, 14–19.</p>
               </div>
               <div className="border-t border-card/25 pt-7 md:pt-12">
                 <p className="font-serif text-[clamp(1.45rem,2.6vw,2.5rem)] leading-snug">Across 54 randomized trials and more than 31,000 patients, care-transition programs that engaged caregivers reduced rehospitalizations. Programs that didn’t showed no meaningful reduction.</p>
                 <p className="mt-3 max-w-3xl text-[0.68rem] leading-relaxed text-sage-soft md:mt-5 md:text-sm">Levoy, K., et al. (2022). Caregiver Engagement Enhances Outcomes Among Randomized Control Trials of Transitional Care Interventions. Medical Care.</p>
               </div>
             </div>
           </div>
         </section>

         <section className="platform-scroll relative z-10 bg-sage-deep">
           <div className="sticky top-0 flex h-svh flex-col items-center justify-center px-5 py-8 md:px-12">
             <div className="platform-card w-full max-w-4xl border border-gold/50 bg-linen px-7 py-9 shadow-soft md:px-16 md:py-16">
               <p className="font-serif text-[clamp(1.9rem,4.2vw,3.6rem)] leading-snug text-ink"><span className="text-gold">Perch</span> is a new platform dedicated to helping <span className="text-gold">caretakers</span> navigate <span className="text-sage">the emotional journey of caring for a loved one.</span></p>
             </div>
             <a href="#journey" className="mt-8 flex flex-col items-center text-card transition-opacity hover:opacity-70 md:mt-10" aria-label="See how Perch works">
               <span className="font-serif text-xl italic md:text-2xl">See how Perch works</span>
               <svg className="mt-1 h-12 w-12 text-gold" viewBox="0 0 48 48" fill="none" aria-hidden="true"><path d="M13 5c-3 14 2 26 17 35M19 34l11 6 2-12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
             </a>
           </div>
         </section>

         <Journey />

        {/* Where we are */}
          <section id="after-journey" className="relative z-10 bg-background px-8 py-28 md:px-24 md:py-36">
          <div className="grid max-w-5xl gap-10 md:grid-cols-[14rem_1fr]">
            <p className="label-eyebrow md:pt-2">Where we are</p>
            <p className="max-w-2xl text-lg leading-relaxed text-muted-foreground md:text-xl">
              Perch is in its early stages, a concept we’re deeply committed to
              building. We already have valuable partners on board, and we’re
              looking for aligned, interested parties to help bring it to life.
            </p>
          </div>
        </section>

        {/* Team */}
         <section className="relative z-10 border-t border-border bg-background px-8 py-28 md:px-24 md:py-36">
          <p className="label-eyebrow">The team</p>
          <div className="mt-14 grid max-w-5xl gap-16 md:grid-cols-2">
            {team.map((p) => (
              <div key={p.name}>
                <img
                  src={p.photo}
                  alt={p.name}
                  className="h-40 w-40 rounded-full object-cover grayscale"
                />
                <h3 className="mt-7 text-2xl">{p.name}</h3>
                 <p className="mt-4 max-w-md text-base leading-relaxed text-muted-foreground">
                  {p.bio}
                </p>
              </div>
            ))}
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
