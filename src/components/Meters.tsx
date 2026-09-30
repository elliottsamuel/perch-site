import { useEffect, useRef, useState } from "react";
import { Info, X } from "lucide-react";
import { Button } from "@/components/ui/button";

function Bar({ label, value, onInfo }: { label: string; value: number; onInfo: () => void }) {
  const intensity = value >= 8 ? "bg-stress-high" : value >= 6 ? "bg-stress-elevated" : value >= 4 ? "bg-gold" : "bg-sage";
  return (
    <div className="min-w-0 flex-1">
      <div className="mb-1.5 flex items-baseline justify-between gap-2">
        <span className="text-[0.625rem] font-medium uppercase text-foreground/75 md:text-xs">{label}</span>
        <Button type="button" variant="ghost" onClick={onInfo} aria-label={`About ${label} stress score ${value.toFixed(1)}`} className="h-7 min-w-9 p-0 font-serif text-base tabular-nums text-foreground underline decoration-dotted underline-offset-4">{value.toFixed(1)}</Button>
      </div>
      <div className="h-1.5 w-full overflow-hidden bg-muted md:h-2">
        <div className={`h-full transition-[width,background-color] duration-700 ease-out ${intensity}`} style={{ width: `${value * 10}%` }} />
      </div>
    </div>
  );
}

export function Meters({ momentValue, baselineValue, callout, visible }: {
  momentValue: number;
  baselineValue: number;
  callout?: string;
  visible: boolean;
}) {
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (panelRef.current && !panelRef.current.contains(event.target as Node)) setOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => { if (event.key === "Escape") setOpen(false); };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div className={`fixed bottom-0 right-0 z-40 w-full border-t border-border bg-card/95 px-5 py-3 shadow-lg backdrop-blur-md transition-transform duration-500 md:bottom-6 md:right-6 md:w-[360px] md:border ${visible ? "translate-y-0" : "pointer-events-none translate-y-[120%]"}`} ref={panelRef}>
      {open && (
        <div role="dialog" aria-label="About the stress meter" className="absolute bottom-full left-0 right-0 border border-border bg-card p-5 shadow-lg md:bottom-[calc(100%+0.5rem)]">
          <div className="flex items-start justify-between gap-4">
            <h3 className="font-serif text-xl text-foreground">About the stress meter</h3>
            <Button type="button" variant="ghost" size="icon" onClick={() => setOpen(false)} aria-label="Close stress meter information" className="-mr-2 -mt-2 shrink-0"><X /></Button>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Inspired by the Distress Thermometer, a 0–10 scale used in cancer care, including with parents. “In the moment” reflects an immediate spike; “baseline” reflects the ongoing level. These values are illustrative, not clinical measurements.</p>
        </div>
      )}
      <div className="mb-3 flex items-center justify-between gap-3">
        <span className="text-[0.68rem] font-semibold uppercase text-foreground">Stress meter <span className="ml-1 font-normal text-muted-foreground">/ 0–10</span></span>
        <Button type="button" variant="ghost" size="icon" aria-label="About the stress meter" aria-expanded={open} onClick={() => setOpen((v) => !v)} className="h-7 w-7 text-muted-foreground hover:text-foreground"><Info /></Button>
      </div>
        <div className="flex gap-6"><Bar label="In the moment" value={momentValue} onInfo={() => setOpen(true)} /><Bar label="Baseline" value={baselineValue} onInfo={() => setOpen(true)} /></div>
      {callout && <p className="mt-2 text-[0.7rem] text-muted-foreground">{callout}</p>}
    </div>
  );
}
