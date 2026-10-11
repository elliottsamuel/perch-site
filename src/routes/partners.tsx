import { useCallback, useEffect, useRef, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Maximize, Minimize } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PartnerSlide } from "@/components/partners/PartnerSlides";
import { ScaledSlide } from "@/components/partners/ScaledSlide";
import { advancePosition, getSlide, normalizePosition, slides, tapDirection } from "@/components/partners/deck-data";

export const Route = createFileRoute("/partners")({
  validateSearch: (search: Record<string, unknown>) => ({ slide: Math.max(1, Math.min(slides.length, Number(search['slide']) || 1)), step: Number(search['step']) || 0, print: search['print'] === true || search['print'] === "true" }),
  head: () => ({ meta: [
    { title: "Perch — A presentation for partners" },
    { name: "description", content: "Meet Perch: our founders, the research behind caregiver well-being and post-traumatic growth, and our pediatric illness pilot." },
    { property: "og:title", content: "Perch — A presentation for partners" },
    { property: "og:description", content: "Our founders, the evidence, and a place to land for caregivers. View the Perch partner presentation." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: Partners,
});

function Partners() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const position = normalizePosition(search.slide - 1, search.step);
  const [growth, setGrowth] = useState(false);
  const [full, setFull] = useState(false);
  const [feedback, setFeedback] = useState<{ direction: 1 | -1; id: number } | null>(null);
  const pointer = useRef<{ x: number; y: number; scroll: number } | null>(null);
  const canvas = useRef<HTMLDivElement>(null);
  const current = getSlide(position.slide);
  const advance = useCallback((direction: 1 | -1) => {
    setFeedback({ direction, id: Date.now() });
    const next = advancePosition(position, direction);
    void navigate({ search: { ...search, slide: next.slide + 1, step: next.step }, replace: true });
  }, [navigate, search, position.slide, position.step]);
  useEffect(() => {
    document.title = `${position.slide + 1}/${slides.length} — ${current.title} | Perch`;
  }, [position.slide, current.title]);
  useEffect(() => {
    if (!feedback) return;
    const timer = window.setTimeout(() => setFeedback(null), 550);
    return () => window.clearTimeout(timer);
  }, [feedback]);
  const toggleFull = useCallback(async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await document.documentElement.requestFullscreen();
    } catch { /* Fullscreen availability varies by browser. */ }
  }, []);
  useEffect(() => {
    const update = () => setFull(Boolean(document.fullscreenElement));
    document.addEventListener("fullscreenchange", update);
    return () => document.removeEventListener("fullscreenchange", update);
  }, []);
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.target instanceof HTMLElement && event.target.closest("button, a, input, textarea")) return;
      if (["ArrowRight", " "].includes(event.key)) { event.preventDefault(); advance(1); }
      if (event.key === "ArrowLeft") { event.preventDefault(); advance(-1); }
      if (event.key === "F5" && window.matchMedia("(min-width: 1101px)").matches) { event.preventDefault(); void toggleFull(); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [advance, toggleFull]);
  if (search.print) return <main className="partner-print">{slides.map((slide,index) => <div className="partner-print-page" key={slide.title}><PartnerSlide index={index} growth /></div>)}</main>;
  return <main className="partner-app">
    <div ref={canvas} className="partner-canvas"
      onPointerDown={event => {
        if (event.target instanceof Element && event.target.closest("button, a")) { pointer.current = null; return; }
        pointer.current = { x: event.clientX, y: event.clientY, scroll: canvas.current?.querySelector(".partner-adaptive")?.scrollTop ?? 0 };
      }}
      onPointerCancel={() => { pointer.current = null; }}
      onClick={event => {
        if (event.target instanceof Element && event.target.closest("button, a")) return;
        const start = pointer.current;
        pointer.current = null;
        if (!start || window.getSelection()?.toString()) return;
        const bounds = event.currentTarget.getBoundingClientRect();
        const direction = tapDirection(event.clientX - bounds.left, bounds.width, Math.hypot(event.clientX-start.x,event.clientY-start.y), Math.abs((canvas.current?.querySelector(".partner-adaptive")?.scrollTop ?? 0)-start.scroll));
        if (direction) advance(direction);
      }}>
      <ScaledSlide key={position.slide} adaptive label={`Slide ${position.slide + 1}: ${current.title}`}><PartnerSlide index={position.slide} growth={growth} onGrowth={setGrowth} /></ScaledSlide>
      {feedback && <div key={feedback.id} className={`partner-tap-feedback ${feedback.direction === 1 ? "tap-right" : "tap-left"}`} aria-hidden="true">{feedback.direction === 1 ? <ArrowRight /> : <ArrowLeft />}</div>}
    </div>
    <Button variant="ghost" size="icon" className="partner-fullscreen-control" aria-label={full ? "Exit fullscreen" : "Enter fullscreen"} title={full ? "Exit fullscreen" : "Enter fullscreen"} onClick={() => void toggleFull()}>{full ? <Minimize /> : <Maximize />}</Button>
    <span className="sr-only" aria-live="polite">Slide {position.slide+1} of {slides.length}: {current.title}</span>
  </main>;
}
