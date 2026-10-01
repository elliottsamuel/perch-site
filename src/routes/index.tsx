import { useEffect, useRef, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Journey } from "@/components/Journey";
import { moments } from "@/components/journey-data";
import logo from "@/assets/perch-logo.png.asset.json";
import christina from "@/assets/christina.jpg.asset.json";
import elliott from "@/assets/elliott.jpg.asset.json";
import road from "@/assets/journey-river-sparse.jpg";
import { ArrowDown } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    links: [logo.url, road, moments[0]?.image].filter((href): href is string => Boolean(href)).map((href) => ({ rel: "preload", as: "image", href, fetchPriority: "high" })),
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
  const [journeyReady, setJourneyReady] = useState(false);
  const evidenceRef = useRef<HTMLElement>(null);
  const platformRef = useRef<HTMLElement>(null);
  const openingRef = useRef<HTMLDivElement>(null);
  const journeyRef = useRef<HTMLDivElement>(null);
  const introRef = useRef<HTMLElement>(null);

  useEffect(() => {
    let cancelled = false;
    const load = (src: string) => new Promise<void>((resolve) => {
      const image = new Image();
      const timeout = window.setTimeout(resolve, 6000);
      const done = () => { window.clearTimeout(timeout); resolve(); };
      image.onload = done;
      image.onerror = done;
      image.src = src;
      if (image.complete) done();
    });
    const prepare = async () => {
      // The opening is text and CSS; never block scrolling on story imagery.
      await Promise.all([road, moments[0]?.image].filter((src): src is string => Boolean(src)).map(load));
      if (cancelled) return;
      const later = [...new Set(moments.slice(1).map((moment) => moment.image))];
      for (let index = 0; index < later.length; index += 3) {
        await Promise.all(later.slice(index, index + 3).map(load));
        if (cancelled) return;
      }
      setJourneyReady(true);
    };
    void prepare();
    return () => { cancelled = true; };
  }, []);

  useEffect(() => {
    let frame = 0;
    const firstStage = journeyRef.current?.querySelector<HTMLElement>(".journey-scene[data-idx='0'] .scene-stage");
    const journeyRoad = journeyRef.current?.querySelector<HTMLElement>(".journey-road");
    // Movement is native sticky scrolling and the fades run on the browser's
    // scroll timeline. Script only handles discrete switches, the road, and
    // fades for browsers without scroll timelines.
    const cssDriven = typeof CSS !== "undefined" && CSS.supports("animation-timeline: scroll()");
    let storyAbove: boolean | null = null;
    let linksOn: boolean | null = null;
    let lastStory = -1;
    const update = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const unit = introRef.current?.offsetHeight || window.innerHeight; // 100svh
        const clamp = (value: number) => Math.min(1, Math.max(0, value));
        const scrolled = window.scrollY / unit; // in svh units / 100
        const story = clamp((scrolled - 6.75) / 0.9);
        if (story !== lastStory) {
          lastStory = story;
          journeyRoad?.style.setProperty("--story-opacity", String(story));
        }
        const links = scrolled > 6.32 && scrolled < 7.2;
        if (links !== linksOn) {
          linksOn = links;
          platformRef.current?.style.setProperty("--statement-links", links ? "auto" : "none");
        }
        const shouldBeAbove = story > 0 && story < 1;
        if (shouldBeAbove !== storyAbove) {
          storyAbove = shouldBeAbove;
          if (journeyRef.current) journeyRef.current.style.zIndex = storyAbove ? "40" : "";
        }
        if (cssDriven || scrolled > 8) return;
        const pinned = scrolled >= 1;
        const green = clamp((scrolled - 5) / 0.7);
        const callout = clamp((scrolled - 6.05) / 0.1);
        const statementFade = 1 - clamp((story - 0.65) / 0.35);
        evidenceRef.current?.style.setProperty("--evidence-bg-opacity", pinned ? "0" : "1");
        openingRef.current?.style.setProperty("--opening-base-opacity", pinned ? "1" : "0");
        openingRef.current?.style.setProperty("--green-opacity", String(green * statementFade));
        platformRef.current?.style.setProperty("--statement-opacity", String(statementFade));
        platformRef.current?.style.setProperty("--callout-opacity", String(callout * (1 - story)));
        firstStage?.style.setProperty("--story-opacity", String(story));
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
       <main className="opening-timeline-scope">
        {/* Intro */}
          <section ref={introRef} className="intro-scroll fixed inset-0 h-svh bg-background">
          <div aria-hidden="true" className="intro-dim pointer-events-none absolute inset-0 z-10 bg-ink" />
          <div className="intro-frame flex h-svh flex-col items-center justify-center bg-background px-6 pb-24 pt-16 text-center">
          <div className="w-full max-w-4xl">
            <h1><img src={logo.url} alt="Perch" className="mx-auto block h-auto w-full max-w-[780px]" /></h1>
            <p className="mx-auto mt-2 max-w-2xl font-serif text-2xl leading-snug text-muted-foreground md:mt-5 md:text-4xl">Giving caregivers a place to land</p>
          </div>
          <a href="#evidence" aria-label="Scroll to the evidence" className="absolute bottom-9 flex flex-col items-center gap-3 text-muted-foreground transition-colors hover:text-foreground">
             <span className="text-[0.65rem] font-medium uppercase">Scroll</span>
            <ArrowDown className="h-6 w-6 animate-bounce" aria-hidden="true" />
          </a>
         </div>
        </section>
         <div aria-hidden="true" className="h-svh" />

        {/* Evidence */}
          <section id="evidence" ref={evidenceRef} className="evidence-scroll relative z-20">
            <div className="evidence-first relative h-[150svh]">
             <div className="evidence-frame evidence-first-frame sticky top-0 flex h-svh items-center justify-center px-8 py-8 md:px-24 md:py-12">
               <div className="evidence-card mx-auto w-full max-w-4xl text-foreground">
                       <p className="font-serif text-[1.8125rem] leading-snug md:text-[2.625rem]">“Across 14 studies of parents of children with cancer, when parents struggled emotionally, their children suffered, too.”</p>
                   <p className="mt-5 max-w-3xl text-xs leading-relaxed text-muted-foreground md:text-sm">Bakula, Mullins, et al., 2020</p>
               </div>
             </div>
            </div>
            <div className="evidence-second relative h-[170svh]">
             <div className="evidence-frame evidence-second-frame sticky top-0 flex h-svh items-center justify-center px-8 py-8 md:px-24 md:py-12">
               <div className="evidence-card mx-auto w-full max-w-4xl text-foreground">
                      <p className="font-serif text-[1.8125rem] leading-snug md:text-[2.625rem]">“Across 54 trials, preparing and supporting caregivers was a deciding factor in keeping patients out of the hospital after discharge.”</p>
                   <p className="mt-5 max-w-3xl text-xs leading-relaxed text-muted-foreground md:text-sm">Levoy et al., 2022</p>
               </div>
             </div>
            </div>
             <div className="evidence-third relative h-[170svh]">
              <div className="evidence-frame evidence-third-frame sticky top-0 flex h-svh items-center justify-center px-8 py-8 md:px-24 md:py-12">
                <div className="evidence-card mx-auto w-full max-w-4xl text-foreground">
                  <p className="font-serif text-[1.8125rem] leading-snug md:text-[2.625rem]">“63 million Americans are caring for a loved one with a serious health condition.”</p>
                  <p className="mt-5 max-w-3xl text-xs leading-relaxed text-muted-foreground md:text-sm">AARP and National Alliance for Caregiving, 2025</p>
                </div>
              </div>
             </div>
         </section>

          <div ref={openingRef} className="opening-overlay pointer-events-none fixed inset-0 z-10" aria-hidden="true">
            <div className="opening-base absolute inset-0 bg-card" />
            <div className="opening-green absolute inset-0 bg-opening-sage" />
          </div>
            <section ref={platformRef} className="platform-scroll pointer-events-none relative z-30">
            <div className="platform-frame pointer-events-none sticky top-0 flex h-svh flex-col items-center justify-center px-5 md:px-12">
                 <div className="platform-card flex aspect-square w-[min(82vw,48svh,560px)] items-center justify-center bg-card px-6 py-6 text-center shadow-soft md:w-[min(72vw,58svh,720px)] md:shrink-0 md:px-12">
                    <p className="font-serif text-[clamp(1.95rem,4vw,3.3rem)] leading-[1.08] text-ink md:text-[clamp(1.9rem,3vw,2.8rem)]"><span className="text-gold">Perch</span> is a new company dedicated to helping <span className="text-gold">caretakers</span> navigate <span className="text-sage">the emotional journey</span> of <span className="text-gold">caring for a loved one</span>.</p>
             </div>
                   {journeyReady ? <a href="#journey" onClick={(event) => { event.preventDefault(); journeyRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }); }} className="platform-link absolute bottom-[7%] flex flex-col items-center gap-2 text-primary-foreground transition-opacity hover:opacity-70 md:bottom-[9%]" aria-label="See how Perch works">
                    <span className="ready-content flex flex-col items-center gap-0"><span className="font-serif text-center text-xl leading-tight md:whitespace-nowrap md:text-2xl">See how<br className="md:hidden" />{' '}Perch works</span>
                    <ArrowDown className="h-8 w-6 stroke-[1.25]" aria-hidden="true" /></span>
                </a> : <div role="status" aria-label="Preparing the journey" className="platform-link absolute bottom-[7%] flex h-20 items-center justify-center text-primary-foreground md:bottom-[9%]"><span className="loading-spinner" /></div>}
           </div>
         </section>

          <div ref={journeyRef} className="journey-entrance relative"><Journey /></div>

        {/* Where we are */}
          <section id="after-journey" className="closing-chapter relative z-10 bg-background">
          <div className="sticky top-0 flex min-h-svh items-center bg-background px-8 py-16 md:px-24 md:py-24">
          <div className="grid w-full max-w-5xl gap-10 md:grid-cols-[14rem_1fr]">
            <p className="label-eyebrow md:pt-2">Where we are</p>
            <p className="max-w-2xl text-lg leading-relaxed text-muted-foreground md:text-xl">
              Perch is in its early stages, a concept we’re deeply committed to
              building. We already have valuable partners on board, and we’re
               looking for other aligned, interested parties to help bring it to life.
            </p>
          </div>
          </div>
        </section>

        {/* Team */}
          <section className="closing-chapter relative z-10 bg-background">
          <div className="sticky top-0 flex min-h-svh flex-col justify-center bg-background px-8 py-6 md:px-24 md:py-24">
          <p className="label-eyebrow">Who we are</p>
          <div className="mt-6 grid max-w-5xl gap-9 md:mt-14 md:grid-cols-2 md:gap-16">
            {team.map((p) => (
              <div key={p.name}>
                <img
                  src={p.photo}
                  alt={p.name}
                  className="h-24 w-24 rounded-full object-cover grayscale md:h-40 md:w-40"
                />
                <h3 className="mt-3 text-2xl md:mt-7">{p.name}</h3>
                  <p className="mt-1 max-w-md text-[0.9375rem] leading-relaxed text-muted-foreground md:mt-4">
                  {p.bio}
                </p>
              </div>
            ))}
          </div>
          </div>
        </section>

         {/* Final invitation */}
         <section id="contact" className="contact-chapter closing-chapter relative z-20 bg-background">
           <div className="contact-wash pointer-events-none fixed inset-0 bg-contact-sage" aria-hidden="true" />
            <div className="contact-frame sticky top-0 flex h-svh flex-col items-center px-6 pb-6 pt-6 text-center md:pb-8 md:pt-8">
               <div className="flex w-full flex-1 flex-col items-center justify-center gap-[clamp(3.25rem,10svh,7rem)]">
             <div className="flex flex-col items-center">
               <img src={logo.url} alt="Perch" className="h-auto w-[min(61vw,280px)] brightness-0 invert opacity-90 md:w-[min(27vw,340px)]" />
               <p className="mt-2 font-serif text-[clamp(1rem,2.8vw,1.4rem)] leading-snug text-linen/80 md:mt-3">Giving caregivers a place to land</p>
             </div>
              <div className="flex flex-col items-center">
                 <p className="max-w-[min(82vw,650px)] font-serif text-[clamp(1.9rem,5.3vw,3.7rem)] font-normal leading-[1.08] text-linen"><span className="block">Leave us a</span><span className="block">message with</span><span className="block">your thoughts.</span></p>
                 <a href="tel:8335673724" target="_top" aria-label="Call Perch at 833-567-3724" className="contact-call mt-8 inline-flex min-h-16 touch-manipulation items-center justify-center rounded-full border border-linen/70 bg-linen px-9 py-4 font-serif text-[clamp(1.3rem,3.8vw,2.2rem)] leading-none text-ink md:mt-10 md:min-h-20 md:px-12">
                 (833) 56-PERCH
               </a>
                <div className="mt-5 flex flex-col items-center gap-1 font-sans text-xs text-linen/80" aria-hidden="true">
                  <ArrowDown className="h-5 w-5 rotate-180 stroke-[1.25]" />
                  <span>Try it now</span>
                </div>
             </div>
              </div>
              <p className="shrink-0 text-xs text-linen/55">© {new Date().getFullYear()} Perch</p>
           </div>
         </section>
      </main>
    </div>
  );
}
