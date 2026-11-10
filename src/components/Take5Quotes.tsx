import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { TAKE5_QUOTES } from "@/lib/take5-support";

export function Take5Quotes({ step }: { step: number }) {
  const [index, setIndex] = useState(step % TAKE5_QUOTES.length);
  const start = useRef<{ x: number; y: number } | null>(null);
  const quote = TAKE5_QUOTES[index];
  if (!quote) return null;
  const move = (delta: number) => setIndex((i) => (i + delta + TAKE5_QUOTES.length) % TAKE5_QUOTES.length);
  return (
    <section aria-label="Words of encouragement" aria-roledescription="carousel" className="mb-7 border-y border-hairline py-5"
      onTouchStart={(e) => { const p = e.touches[0]; if (p) start.current = { x: p.clientX, y: p.clientY }; }}
      onTouchEnd={(e) => { const p = e.changedTouches[0]; const s = start.current; start.current = null; if (p && s && Math.abs(p.clientX - s.x) > 45 && Math.abs(p.clientX - s.x) > Math.abs(p.clientY - s.y) * 1.5) move(p.clientX < s.x ? 1 : -1); }}>
      <div className="take5-quote-space">
        <figure key={index} className="take5-screen text-center">
          <blockquote className="font-serif text-[1.375rem] leading-snug text-sage-deep">“{quote.text}”</blockquote>
          <figcaption className="mt-3 text-sm text-body"><a href={quote.source} target="_blank" rel="noreferrer" className="underline decoration-sage/30 underline-offset-4">{quote.author}</a>{"work" in quote && <span className="mt-1 block text-xs italic">{quote.work}</span>}</figcaption>
        </figure>
      </div>
      <div className="mt-2 flex items-center justify-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => move(-1)} aria-label="Previous quote" title="Previous quote" className="size-9 text-sage-deep"><ChevronLeft className="size-4" /></Button>
        <div className="flex gap-2">{TAKE5_QUOTES.map((q, i) => <span key={q.text} className={`size-1.5 rounded-full ${i === index ? "bg-sage-deep" : "bg-sage/30"}`} />)}</div>
        <Button variant="ghost" size="icon" onClick={() => move(1)} aria-label="Next quote" title="Next quote" className="size-9 text-sage-deep"><ChevronRight className="size-4" /></Button>
      </div>
    </section>
  );
}