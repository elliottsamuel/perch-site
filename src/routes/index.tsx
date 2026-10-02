import { useEffect, useRef, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Journey } from "@/components/Journey";
import { ContactDialog } from "@/components/ContactDialog";
import { Button } from "@/components/ui/button";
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
      { title: "Perch – Giving caregivers a place to land" },
      {
        name: "description",
        content:
          "Perch gives caregivers a place to land — evidence-informed software for the emotional journey of caring for a loved one.",
      },
      {
        property: "og:title",
        content: "Perch – Giving caregivers a place to land",
      },
      {
        property: "og:description",
        content:
          "Perch gives caregivers a place to land — evidence-informed software for the emotional journey of caring for a loved one.",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.my-perch.com/og-perch.jpg" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: "https://www.my-perch.com/og-perch.jpg" },
    ],
  }),
  component: Index,
});

const team = [
  {
    name: "Christina Cha Lemberger",
    photo: christina.url,
    bio: "Christina co-founded Perch after her mother was diagnosed with early-onset dementia. She is a National Board Certified Health & Wellness Coach and former corporate communications executive.",
  },
  {
    name: "Elliott Lemberger",
    photo: elliott.url,
    bio: "Former head of design at Tesla. Stanford d.school lecturer. Named inventor on 100+ patents. Dedicated to helping more people heal.",
  },
];

function Index() {
  const [journeyReady, setJourneyReady] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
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
    // WebKit reports scroll-timeline support but composites the fixed sage wash
    // and moving third quote a frame late. Drive those two surfaces together.
    const safari = /AppleWebKit/.test(navigator.userAgent) && !/(Chrome|Chromium|CriOS)/.test(navigator.userAgent);
    const openingGreen = openingRef.current?.querySelector<HTMLElement>(".opening-green");
    const thirdCard = evidenceRef.current?.querySelector<HTMLElement>(".evidence-third-frame .evidence-card");
    if (safari) {
      openingGreen?.style.setProperty("animation", "none");
      thirdCard?.style.setProperty("animation", "none");
    }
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
         // Once the opening has passed, keep its fixed logo out of later handoffs.
         if (introRef.current) introRef.current.style.visibility = scrolled > 2.5 ? "hidden" : "visible";
         if (openingRef.current) openingRef.current.style.visibility = scrolled > 8 ? "hidden" : "visible";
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
          if (safari && scrolled <= 8) {
            openingGreen?.style.setProperty("opacity", String(clamp((scrolled - 4.7) / 1.05) * (1 - clamp((scrolled - 7.335) / 0.315))));
          }
          if ((!cssDriven || safari) && scrolled <= 8 && thirdCard) {
            thirdCard.style.transform = `translateY(${-100 * clamp((scrolled - 4.95) / 0.95)}svh)`;
          }
          if (cssDriven || scrolled > 8) return;
        const pinned = scrolled >= 1;
         const green = clamp((scrolled - 4.95) / 1.05);
         const callout = clamp((scrolled - 6) / 0.15);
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
          <section id="evidence" ref={evidenceRef} className="evidence-scroll relative z-40">
            <div className="evidence-first relative h-[150svh]">
             <div className="evidence-frame evidence-first-frame sticky top-0 flex h-svh items-center justify-center px-8 py-8 md:px-24 md:py-12">
               <div className="evidence-card mx-auto w-full max-w-4xl text-foreground">
                    <p className="font-serif text-[1.8125rem] leading-snug md:text-[2.625rem]">63 million Americans are caring for a loved one with a serious health condition.</p>
                   <p className="mt-5 max-w-3xl text-xs leading-relaxed text-muted-foreground md:text-sm">AARP and National Alliance for Caregiving, 2025</p>
               </div>
             </div>
            </div>
            <div className="evidence-second relative h-[170svh]">
             <div className="evidence-frame evidence-second-frame sticky top-0 flex h-svh items-center justify-center px-8 py-8 md:px-24 md:py-12">
               <div className="evidence-card mx-auto w-full max-w-4xl text-foreground">
                       <p className="font-serif text-[1.8125rem] leading-snug md:text-[2.625rem]">Across 54 trials, caregiver support was a deciding factor in keeping patients out of the hospital after discharge.</p>
                   <p className="mt-5 max-w-3xl text-xs leading-relaxed text-muted-foreground md:text-sm">Levoy et al., 2022</p>
               </div>
             </div>
             </div>
             <div className="evidence-third relative h-[270svh]">
              <div className="evidence-frame evidence-third-frame sticky top-0 flex h-svh items-center justify-center px-8 py-8 md:px-24 md:py-12">
                <div className="evidence-card mx-auto w-full max-w-4xl text-foreground">
                  <p className="font-serif text-[1.8125rem] leading-snug md:text-[2.625rem]">Across 23 trials of parents of children with chronic illness, helping parents cope improved quality of life for both parents and their children.</p>
                  <p className="mt-5 max-w-3xl text-xs leading-relaxed text-muted-foreground md:text-sm">Zhou et al., <cite>JAMA Pediatrics</cite>, 2024</p>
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
                    <p className="font-serif text-[clamp(1.95rem,4vw,3.3rem)] leading-[1.08] text-ink md:text-[clamp(1.9rem,3vw,2.8rem)]"><span className="text-gold">Perch</span> is a new company dedicated to helping <span className="text-gold">caregivers</span> navigate <span className="text-sage">the emotional journey</span> of <span className="text-gold">caring for a loved one</span>.</p>
             </div>
                   {journeyReady ? <a href="#journey" onClick={(event) => { event.preventDefault(); journeyRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }); }} className="platform-link absolute bottom-[calc(7%+12px)] flex flex-col items-center gap-2 text-primary-foreground transition-opacity hover:opacity-70 md:bottom-[9%]" aria-label="Learn more">
                    <span className="ready-content flex flex-col items-center gap-0"><span className="font-serif text-center text-xl leading-tight md:text-2xl">Learn more</span>
                    <ArrowDown className="h-8 w-6 stroke-[1.25]" aria-hidden="true" /></span>
                </a> : <div role="status" aria-label="Preparing the journey" className="platform-link absolute bottom-[7%] flex h-20 items-center justify-center text-primary-foreground md:bottom-[9%]"><span className="loading-spinner" /></div>}
           </div>
         </section>

          <div ref={journeyRef} className="journey-entrance relative"><Journey /></div>

         <div className="contact-transition-scope relative">
          <div className="contact-wash pointer-events-none absolute inset-0 z-0 bg-sage" aria-hidden="true" />
         {/* Team */}
          <section className="closing-chapter relative z-10">
          <div className="sticky top-0 flex min-h-svh flex-col justify-center px-8 py-6 md:px-24 md:py-24">
          <p className="label-eyebrow">Who’s building Perch</p>
          <div className="mt-6 grid max-w-5xl gap-9 md:mt-14 md:grid-cols-2 md:gap-16">
            {team.map((p) => (
              <div key={p.name}>
                <img
                  src={p.photo}
                  alt={p.name}
                  className="h-24 w-24 rounded-full object-cover md:h-40 md:w-40"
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
         <section id="contact" className="contact-chapter closing-chapter relative z-20">
            <div className="contact-frame sticky top-0 flex h-svh flex-col items-center px-6 pb-6 pt-6 text-center md:pb-8 md:pt-8">
               <div className="flex w-full flex-1 flex-col items-center gap-8 pb-[clamp(1rem,4svh,3rem)]">
             <div className="flex min-h-0 flex-1 flex-col items-center justify-center pt-[clamp(1.5rem,5svh,4rem)]">
                <img src={logo.url} alt="Perch" className="h-auto w-[min(79vw,390px)] brightness-0 invert opacity-90 md:w-[min(43vw,570px)]" />
               <p className="mt-2 font-serif text-[clamp(1.45rem,4.2vw,2.5rem)] leading-snug text-linen/80 md:mt-3">Giving caregivers a place to land</p>
             </div>
              <div className="flex flex-col items-center">
                   <div className="max-w-[min(90vw,620px)] text-linen">
                      <h2 className="font-sans text-base font-normal leading-snug md:text-[1.375rem]">Perch is currently in its first pilot.</h2>
                     <p className="mt-5 font-sans text-base leading-snug md:text-[1.375rem]">We’re just getting started, and we’d love to hear from you.</p>
                 </div>
                 <Button type="button" onClick={() => setContactOpen(true)} className="contact-call mt-12 inline-flex min-h-[4.5rem] touch-manipulation items-center justify-center rounded-full border border-linen/70 bg-linen px-11 py-4 font-serif text-[clamp(1.45rem,4vw,2.4rem)] font-normal leading-none text-ink hover:bg-linen/90 md:mt-14 md:min-h-[5.5rem] md:px-14">
                 Stay in touch.
               </Button>
             </div>
              </div>
              <p className="shrink-0 text-xs text-linen/55">© {new Date().getFullYear()} Perch</p>
           </div>
         </section>
         </div>
      </main>
      <ContactDialog open={contactOpen} onOpenChange={setContactOpen} />
    </div>
  );
}
