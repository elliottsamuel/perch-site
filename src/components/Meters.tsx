import { Info } from "lucide-react";

function Meter({
  label,
  value,
  tone,
}: {
  label: string;
  value: number;
  tone: "moment" | "baseline";
}) {
  const pct = (value / 10) * 100;
  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative h-44 w-2.5 overflow-hidden rounded-full bg-muted md:h-56 md:w-3">
        <div
          className="transition-calm absolute inset-x-0 bottom-0 rounded-full"
          style={{
            height: `${pct}%`,
            backgroundColor:
              tone === "moment" ? "var(--gold)" : "var(--sage)",
          }}
        />
      </div>
      <div className="text-center">
        <div className="font-serif text-sm text-foreground tabular-nums">
          {value.toFixed(1)}
        </div>
        <div className="label-eyebrow mt-0.5 block text-[0.5625rem] leading-tight">
          {label}
        </div>
      </div>
    </div>
  );
}

function MobileMeter({
  label,
  value,
  tone,
}: {
  label: string;
  value: number;
  tone: "moment" | "baseline";
}) {
  return (
    <div className="flex-1">
      <div className="mb-1 flex items-baseline justify-between">
        <span className="label-eyebrow text-[0.5625rem]">{label}</span>
        <span className="font-serif text-xs tabular-nums">{value.toFixed(1)}</span>
      </div>
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
        <div
          className="transition-calm h-full rounded-full"
          style={{
            width: `${(value / 10) * 100}%`,
            backgroundColor: tone === "moment" ? "var(--gold)" : "var(--sage)",
          }}
        />
      </div>
    </div>
  );
}

export function Meters({
  momentValue,
  baselineValue,
  callout,
  explainerOpen,
  onToggleExplainer,
  visible,
}: {
  momentValue: number;
  baselineValue: number;
  callout?: string;
  explainerOpen: boolean;
  onToggleExplainer: () => void;
  visible: boolean;
}) {
  const explainer = (
    <div className="max-w-64 rounded-sm border border-border bg-card p-4 text-xs leading-relaxed text-muted-foreground shadow-sm">
      Modeled on the Distress Thermometer, a 0–10 scale used in cancer care,
      including with parents. Values shown are illustrative.
      <button
        onClick={onToggleExplainer}
        className="mt-3 block text-[0.6875rem] uppercase tracking-[0.18em] text-sage"
      >
        Close
      </button>
    </div>
  );

  return (
    <>
      {/* Desktop */}
      <div
        className={`transition-calm pointer-events-none fixed right-8 top-1/2 z-30 hidden -translate-y-1/2 lg:block ${
          visible ? "opacity-100" : "opacity-0"
        }`}
      >
        <div className="pointer-events-auto flex items-end gap-6">
          <div className="flex max-w-56 flex-col items-end gap-3">
            {explainerOpen && explainer}
            {callout && !explainerOpen && (
              <div className="transition-calm rounded-sm border-l-2 border-sage bg-card px-4 py-3 text-right text-xs leading-relaxed text-foreground">
                {callout}
              </div>
            )}
          </div>
          <div className="flex items-end gap-5 rounded-sm bg-card/70 px-5 py-6 backdrop-blur-sm">
            <Meter label="In the moment" value={momentValue} tone="moment" />
            <Meter label="Baseline" value={baselineValue} tone="baseline" />
            <button
              onClick={onToggleExplainer}
              aria-label="About these meters"
              className="mb-10 text-muted-foreground transition-colors hover:text-sage"
            >
              <Info className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile */}
      <div
        className={`transition-calm fixed inset-x-0 bottom-0 z-30 lg:hidden ${
          visible ? "translate-y-0 opacity-100" : "translate-y-full opacity-0"
        }`}
      >
        <div className="border-t border-border bg-card/95 px-5 py-3 backdrop-blur-sm">
          {explainerOpen && (
            <div className="mb-3 text-xs leading-relaxed text-muted-foreground">
              Modeled on the Distress Thermometer, a 0–10 scale used in cancer
              care, including with parents. Values shown are illustrative.
              <button
                onClick={onToggleExplainer}
                className="ml-2 uppercase tracking-[0.14em] text-[0.625rem] text-sage"
              >
                Close
              </button>
            </div>
          )}
          {callout && !explainerOpen && (
            <div className="mb-3 border-l-2 border-sage pl-3 text-xs text-foreground">
              {callout}
            </div>
          )}
          <div className="flex items-end gap-5">
            <MobileMeter label="In the moment" value={momentValue} tone="moment" />
            <MobileMeter label="Baseline" value={baselineValue} tone="baseline" />
            <button
              onClick={onToggleExplainer}
              aria-label="About these meters"
              className="pb-0.5 text-muted-foreground"
            >
              <Info className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
