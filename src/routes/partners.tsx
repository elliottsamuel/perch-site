import { useCallback, useEffect, useRef, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Check, Copy, Grid2X2, Maximize, Minimize, PanelBottom, Play, Printer, X, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PartnerSlide } from "@/components/partners/PartnerSlides";
import { ScaledSlide } from "@/components/partners/ScaledSlide";
import { advancePosition, getSlide, normalizePosition, slides } from "@/components/partners/deck-data";
import logo from "@/assets/perch-logo.png.asset.json";

export const Route = createFileRoute("/partners")({
  validateSearch: (search: Record<string, unknown>) => ({ slide: Math.max(1, Math.min(11, Number(search['slide']) || 1)), step: Number(search['step']) || 0, print: search['print'] === true || search['print'] === "true", presenter: search['presenter'] === true || search['presenter'] === "true" }),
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
  const [grid, setGrid] = useState(false);
  const [notes, setNotes] = useState(false);
  const [full, setFull] = useState(false);
  const [copied, setCopied] = useState(false);
  const [customNotes, setCustomNotes] = useState<Record<number, string>>({});
  const [elapsed, setElapsed] = useState(0);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const channel = useRef<BroadcastChannel | null>(null);
  const timerStart = useRef(0);
  const current = getSlide(position.slide);
  const go = useCallback((slide: number, step = 0) => {
    const next = normalizePosition(slide, step);
    void navigate({ search: { ...search, slide: next.slide + 1, step: next.step }, replace: true });
  }, [navigate, search]);
  const advance = useCallback((direction: 1 | -1) => {
    const next = advancePosition(position, direction);
    go(next.slide, next.step);
  }, [go, position.slide, position.step]);

  useEffect(() => {
    try { const saved = localStorage.getItem("perch-partner-notes"); if (saved) setCustomNotes(JSON.parse(saved)); } catch { /* Notes are optional. */ }
    timerStart.current = Date.now();
    const interval = window.setInterval(() => setElapsed(Math.floor((Date.now() - timerStart.current) / 1000)), 1000);
    return () => window.clearInterval(interval);
  }, []);
  useEffect(() => {
    const bus = new BroadcastChannel("perch-partners");
    channel.current = bus;
    bus.onmessage = event => {
      const data = event.data;
      if (data?.type === "position" && typeof data.slide === "number" && typeof data.step === "number") {
        const next = normalizePosition(data.slide, data.step);
        void navigate({ search: prev => ({ ...prev, slide: next.slide + 1, step: next.step }), replace: true });
        setGrowth(data.growth === true);
      }
    };
    return () => { bus.close(); channel.current = null; };
  }, [navigate]);
  useEffect(() => {
    document.title = `${position.slide + 1}/${slides.length} — ${current.title} | Perch`;
    channel.current?.postMessage({ type: "position", ...position, growth });
  }, [position.slide, position.step, growth, current.title]);
  const toggleFull = useCallback(async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await document.documentElement.requestFullscreen();
    } catch { setFull(value => !value); }
  }, []);
  useEffect(() => {
    const update = () => setFull(Boolean(document.fullscreenElement));
    document.addEventListener("fullscreenchange", update);
    return () => document.removeEventListener("fullscreenchange", update);
  }, []);
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.target instanceof HTMLInputElement || event.target instanceof HTMLTextAreaElement) return;
      if (event.key === " " && event.target instanceof HTMLButtonElement) return;
      if (["ArrowRight", "ArrowDown", " "].includes(event.key)) { event.preventDefault(); advance(1); }
      if (["ArrowLeft", "ArrowUp"].includes(event.key)) { event.preventDefault(); advance(-1); }
      if (event.key.toLowerCase() === "g") setGrid(value => !value);
      if (event.key.toLowerCase() === "n") setNotes(value => !value);
      if (event.key === "F5") { event.preventDefault(); void toggleFull(); }
      if (event.key === "Escape") { setFull(false); setGrid(false); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [advance, toggleFull]);

  if (search.print) return <main className="partner-print">{slides.map((slide, index) => <div className="partner-print-page" key={slide.title}><PartnerSlide index={index} step={slide.steps} growth /></div>)}</main>;
  const copyLink = async () => {
    try { await navigator.clipboard.writeText(window.location.href); setCopied(true); window.setTimeout(() => setCopied(false), 2200); } catch { setCopied(false); }
  };
  return <main className={`partner-app ${full ? "partner-fullscreen" : ""}`}>
    <header className="partner-toolbar">
      <Button asChild variant="ghost" className="partner-home" title="Perch home"><Link to="/"><img src={logo.url} alt="Perch" /></Link></Button>
      <span className="partner-toolbar-label">For our partners</span>
      <div className="partner-toolbar-actions">
        <Button variant="ghost" size="icon" title="All slides" aria-label="All slides" aria-pressed={grid} onClick={() => setGrid(value => !value)}>{grid ? <X /> : <Grid2X2 />}</Button>
        <Button variant="ghost" size="icon" title="Presenter notes" aria-label="Presenter notes" aria-pressed={notes} onClick={() => setNotes(value => !value)}><PanelBottom /></Button>
        <Button variant="ghost" size="icon" title="Copy link to this slide" aria-label="Copy link to this slide" onClick={copyLink}>{copied ? <Check /> : <Copy />}</Button>
        <Button variant="ghost" size="icon" title="Print / Save as PDF" aria-label="Print / Save as PDF" onClick={() => window.open("/partners?print=true", "_blank", "noopener")}><Printer /></Button>
        <Button variant="ghost" size="icon" title="Open presenter view" aria-label="Open presenter view" onClick={() => window.open(`/partners?presenter=true&slide=${position.slide + 1}&step=${position.step}`, "perch-presenter")}><ExternalLink /></Button>
        <Button variant="outline" onClick={() => void toggleFull()} title="Present fullscreen"><Play /><span className="partner-present-label">Present</span></Button>
      </div>
    </header>
    {grid ? <div className="partner-overview">{slides.map((slide, index) => <Button key={slide.title} variant="ghost" className={`partner-thumbnail ${index === position.slide ? "is-current" : ""}`} onClick={() => { go(index); setGrid(false); }}><div className="partner-thumbnail-canvas"><ScaledSlide label={slide.title}><PartnerSlide index={index} step={slide.steps} growth /></ScaledSlide></div><span>{String(index + 1).padStart(2, "0")}<span>{slide.title}</span></span></Button>)}</div> : <div className={`partner-workspace ${search.presenter ? "partner-presenter-workspace" : ""}`}>
      <div className="partner-canvas" onTouchStart={event => { const point = event.touches[0]; if (point) touch.current = { x: point.clientX, y: point.clientY }; }} onTouchEnd={event => { const point = event.changedTouches[0]; const start = touch.current; touch.current = null; if (point && start && Math.abs(point.clientX - start.x) > 50 && Math.abs(point.clientX - start.x) > Math.abs(point.clientY - start.y)) advance(point.clientX < start.x ? 1 : -1); }}>
        <ScaledSlide key={position.slide} adaptive label={`Slide ${position.slide + 1}: ${current.title}`}><PartnerSlide index={position.slide} step={position.step} growth={growth} onGrowth={setGrowth} /></ScaledSlide>
      </div>
      {search.presenter && <aside className="partner-presenter-side"><div className="partner-presenter-time">{Math.floor(elapsed / 60)}:{String(elapsed % 60).padStart(2, "0")}</div><p className="text-sm text-muted-foreground">Next</p><div className="partner-next-preview"><ScaledSlide label="Next slide"><PartnerSlide index={Math.min(10, position.slide + 1)} step={getSlide(Math.min(10, position.slide + 1)).steps} /></ScaledSlide></div><p className="text-sm leading-relaxed whitespace-pre-line">{customNotes[position.slide] ?? current.notes}</p></aside>}
    </div>}
    {(notes || search.presenter) && !grid && <section className="partner-notes"><label htmlFor="partner-notes">Presenter notes</label><textarea id="partner-notes" value={customNotes[position.slide] ?? current.notes} onChange={event => { const updated = { ...customNotes, [position.slide]: event.target.value }; setCustomNotes(updated); try { localStorage.setItem("perch-partner-notes", JSON.stringify(updated)); } catch { /* Storage may be unavailable. */ } }} /></section>}
    <footer className="partner-navigation">
      <span className="partner-current-title">{current.title}</span>
      <div className="partner-nav-controls"><Button variant="ghost" size="icon" aria-label="Previous slide or reveal" title="Previous" disabled={position.slide === 0 && position.step === 0} onClick={() => advance(-1)}><ArrowLeft /></Button><span className="partner-counter">{String(position.slide + 1).padStart(2, "0")} <span>/ {slides.length}</span></span><Button variant="ghost" size="icon" aria-label="Next slide or reveal" title="Next" disabled={position.slide === 10} onClick={() => advance(1)}><ArrowRight /></Button></div>
      <div className="partner-nav-end">{current.steps > 0 && <span className="partner-reveal-dots" aria-label={`Reveal ${position.step} of ${current.steps}`}>{Array.from({ length: current.steps }, (_, i) => <i key={i} className={i < position.step ? "is-on" : ""} />)}</span>}<Button variant="ghost" size="icon" aria-label={full ? "Exit fullscreen" : "Enter fullscreen"} title={full ? "Exit fullscreen" : "Enter fullscreen"} onClick={() => void toggleFull()}>{full ? <Minimize /> : <Maximize />}</Button></div>
    </footer>
  </main>;
}