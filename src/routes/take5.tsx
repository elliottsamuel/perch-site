import { useEffect, useRef, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Mic, Square } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Input } from "@/components/ui/input";
import logo from "@/assets/perch-logo.png.asset.json";
import { TAKE5_QUESTIONS, looksLikeCrisis, type Take5Answers } from "@/lib/take5-questions";
import { finishTake5, polishTake5Speech, reflectTake5, saveTake5Progress } from "@/lib/take5.functions";

const TITLE = "Take five with Perch – Share your caregiving experience";
const DESCRIPTION = "Five quiet questions for caregivers. Your reflections help shape Perch, a place to land for families navigating serious illness.";

export const Route = createFileRoute("/take5")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Take5Page,
});

const EMPTY: Take5Answers = { whoYouCareFor: "", experience: "", overlooked: "", hardWay: "", easier: "" };
type Reflection = { kind: "loading" } | { kind: "crisis" } | { kind: "reflection"; text: string; perchLine?: boolean };

function Bird({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 28" className={className} aria-hidden>
      <path d="M6 18c0-7 6-12 13-12 4 0 7 2 9 5l7-2-5 5c0 6-6 10-13 10-6 0-11-2-11-6Z" className="fill-sage-deep" />
      <path d="M12 16c3 2 8 2 12-1" className="fill-none stroke-paper" strokeWidth="1.4" strokeLinecap="round" />
      <circle cx="25" cy="10" r="1.2" className="fill-paper" />
      <path d="M17 24v3M21 24v3" className="stroke-sage-deep" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );
}

function ProgressPerch({ step }: { step: number }) {
  const at = Math.min(step, 4);
  return (
    <div className="relative mx-auto h-14 w-full max-w-xs" role="img" aria-label={`Question ${at + 1} of 5`}>
      <div className="absolute inset-x-0 bottom-3 h-px bg-sage/40" />
      {[0, 1, 2, 3, 4].map((i) => (
        <span key={i} className={`absolute bottom-3 h-px w-6 -translate-x-1/2 rotate-[-14deg] origin-left transition-colors duration-700 ${i <= at ? "bg-sage-deep" : "bg-sage/40"}`} style={{ left: `${10 + i * 20}%` }} />
      ))}
      <Bird className="take5-bird absolute bottom-[0.85rem] h-7 w-10 -translate-x-1/2" />
      <style>{`.take5-bird{left:${10 + at * 20}%;transition:left 900ms cubic-bezier(.5,-0.3,.4,1.3)}@media (prefers-reduced-motion:reduce){.take5-bird{transition:none}}`}</style>
    </div>
  );
}

type SpeechRec = { continuous: boolean; interimResults: boolean; lang: string; start(): void; stop(): void; onresult: ((e: { resultIndex: number; results: ArrayLike<{ 0: { transcript: string }; isFinal: boolean }> }) => void) | null; onend: (() => void) | null; onerror: (() => void) | null };

function AnswerField({ id, label, value, onChange }: { id: string; label: string; value: string; onChange: (v: string) => void }) {
  const ref = useRef<HTMLTextAreaElement>(null);
  const rec = useRef<SpeechRec | null>(null);
  const base = useRef("");
  const spoken = useRef("");
  const [supported, setSupported] = useState(false);
  const [listening, setListening] = useState(false);
  const [polishing, setPolishing] = useState(false);

  useEffect(() => {
    const w = window as unknown as { SpeechRecognition?: new () => SpeechRec; webkitSpeechRecognition?: new () => SpeechRec };
    setSupported(Boolean(w.SpeechRecognition || w.webkitSpeechRecognition));
    return () => rec.current?.stop();
  }, []);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${el.scrollHeight}px`;
  }, [value]);

  const toggle = () => {
    if (listening) { rec.current?.stop(); return; }
    const w = window as unknown as { SpeechRecognition?: new () => SpeechRec; webkitSpeechRecognition?: new () => SpeechRec };
    const Ctor = w.SpeechRecognition || w.webkitSpeechRecognition;
    if (!Ctor) return;
    const r = new Ctor();
    r.continuous = true; r.interimResults = true; r.lang = navigator.language || "en-US";
    base.current = value ? `${value.trimEnd()} ` : "";
    spoken.current = "";
    r.onresult = (e) => {
      let finals = "", interim = "";
      for (let i = 0; i < e.results.length; i++) { const res = e.results[i]; if (!res) continue; if (res.isFinal) finals += res[0].transcript; else interim += res[0].transcript; }
      spoken.current = (finals + interim).trim();
      onChange(base.current + spoken.current);
    };
    r.onerror = () => setListening(false);
    r.onend = async () => {
      setListening(false);
      const said = spoken.current;
      if (!said) return;
      setPolishing(true);
      try {
        const { text } = await polishTake5Speech({ data: { text: said } });
        onChange(base.current + text);
      } finally { setPolishing(false); }
    };
    rec.current = r;
    r.start();
    setListening(true);
  };

  return (
    <div className="relative">
      <label htmlFor={id} className="sr-only">{label}</label>
      <textarea
        ref={ref}
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        rows={6}
        maxLength={8000}
        placeholder="Write as much or as little as you like…"
        className="block min-h-[11rem] w-full resize-none overflow-hidden rounded-2xl border border-hairline bg-linen/60 px-5 py-4 pr-16 text-lg leading-relaxed text-ink placeholder:text-body/50 focus:border-sage focus:outline-none focus:ring-2 focus:ring-sage/30"
      />
      {supported && (
        <button type="button" onClick={toggle} aria-pressed={listening} aria-label={listening ? "Stop recording" : "Speak your answer"}
          className={`absolute bottom-3 right-3 grid size-12 place-items-center rounded-full transition-colors ${listening ? "take5-pulse bg-sage-deep text-paper" : "bg-paper text-sage-deep ring-1 ring-hairline hover:bg-sage-soft"}`}>
          {listening ? <Square className="size-4 fill-current" /> : <Mic className="size-5" />}
        </button>
      )}
      <p className="mt-2 min-h-5 text-sm text-body/70" aria-live="polite">{listening ? "Listening… tap the square to stop." : polishing ? "Tidying your words…" : ""}</p>
    </div>
  );
}

function ReflectionBlock({ r }: { r: Reflection | undefined }) {
  if (!r) return null;
  if (r.kind === "loading") return <div className="mb-8 space-y-2" aria-label="Writing a reflection"><div className="take5-shimmer h-4 w-11/12 rounded-full" /><div className="take5-shimmer h-4 w-2/3 rounded-full" /></div>;
  if (r.kind === "crisis") return (
    <div className="mb-8 rounded-2xl bg-sage-soft px-5 py-4 text-body" role="note">
      <p className="font-serif text-xl text-ink">You don’t have to carry this alone.</p>
      <p className="mt-2 leading-relaxed">If you’re thinking about harming yourself or feel you might be in crisis, please reach out now. You can call or text <a href="tel:988" className="font-semibold text-sage-deep underline underline-offset-4">988</a> to reach the 988 Suicide &amp; Crisis Lifeline, any time, day or night.</p>
    </div>
  );
  return (
    <div className="mb-8 font-serif text-xl leading-relaxed text-sage-deep">
      <p>{r.text}</p>
      {r.perchLine && <p className="mt-3 text-lg text-body">Perch exists to help families feel more empowered while navigating life’s hardest challenges.</p>}
    </div>
  );
}

function Pill({ name, value, checked, onChange }: { name: string; value: string; checked: boolean; onChange: () => void }) {
  return (
    <label className="cursor-pointer">
      <input type="radio" name={name} value={value} checked={checked} onChange={onChange} className="peer sr-only" />
      <span className="inline-block min-h-12 rounded-full border border-sage/60 px-6 py-3 text-base text-sage-deep transition-colors peer-checked:border-sage-deep peer-checked:bg-sage-deep peer-checked:text-paper peer-focus-visible:ring-2 peer-focus-visible:ring-sage/50">{value}</span>
    </label>
  );
}

function Take5Page() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Take5Answers>(EMPTY);
  const [reflections, setReflections] = useState<Record<number, Reflection>>({});
  const [ids, setIds] = useState<{ id?: string; token?: string }>({});
  const [aboutOpen, setAboutOpen] = useState(false);
  const [stay, setStay] = useState<boolean | null>(null);
  const [contact, setContact] = useState({ name: "", email: "", phone: "", method: "", time: "" });
  const [wantsCopy, setWantsCopy] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const top = useRef<HTMLDivElement>(null);

  const go = (n: number) => { setError(""); setStep(n); requestAnimationFrame(() => top.current?.scrollIntoView({ behavior: "smooth", block: "start" })); };

  const next = () => {
    const q = TAKE5_QUESTIONS[step];
    if (!q) return;
    const text = answers[q.key].trim();
    if (looksLikeCrisis(text)) setReflections((r) => ({ ...r, [step + 1]: { kind: "crisis" } }));
    else if (step <= 1) {
      setReflections((r) => ({ ...r, [step + 1]: { kind: "loading" } }));
      reflectTake5({ data: { step, answer: text } })
        .then((res) => setReflections((r) => ({ ...r, [step + 1]: res.kind === "crisis" ? { kind: "crisis" } : res })))
        .catch(() => setReflections((r) => ({ ...r, [step + 1]: { kind: "reflection", text: "Thank you for sharing that." } })));
    } else setReflections((r) => { const c = { ...r }; delete c[step + 1]; return c; });
    saveTake5Progress({ data: { ...ids, answers } }).then(setIds).catch(() => {});
    go(step + 1);
  };

  const submit = async () => {
    if (sending) return;
    setError("");
    if (stay && (!contact.name.trim() || !contact.email.trim() || !contact.method || !contact.time)) return setError("Please add your name, email, and how and when we can reach you.");
    if (wantsCopy && !contact.email.trim()) return setError("Please add an email so we can send your copy.");
    if (contact.phone && !/^[0-9+().\-\s]*$/.test(contact.phone)) return setError("Please enter a valid phone number (numbers only).");
    setSending(true);
    try {
      await finishTake5({ data: {
        ...ids, answers, stayConnected: Boolean(stay), wantsCopy,
        name: contact.name.trim() || undefined, email: contact.email.trim() || undefined,
        phone: stay ? contact.phone.trim() || undefined : undefined,
        preferredMethod: stay ? (contact.method as "Email" | "Text" | "Call") : undefined,
        preferredTime: stay ? (contact.time as "Morning" | "Afternoon" | "Evening") : undefined,
      } });
      go(6);
    } catch (e) {
      setError(e instanceof Error && !e.message.startsWith("[") ? e.message : "We couldn't send your responses. Please check your details and try again.");
    } finally { setSending(false); }
  };

  const q = step < 5 ? TAKE5_QUESTIONS[step] ?? null : null;
  const field = "h-12 rounded-xl border-hairline bg-linen/60 px-4 text-base text-ink";

  return (
    <div className="min-h-dvh bg-paper text-body">
      <div className="h-1 bg-sage" />
      <main ref={top} className="mx-auto flex min-h-[calc(100dvh-4px)] max-w-[620px] flex-col px-6 pb-10 pt-6 text-[1.0625rem]">
        <div className="h-14">{step <= 6 && <ProgressPerch step={step === 6 ? 4 : step} />}</div>

        <div key={step} className="take5-screen flex-1 pt-8">
          {step > 0 && step < 6 && (
            <button type="button" onClick={() => go(step - 1)} className="mb-8 inline-flex min-h-11 items-center gap-2 text-sm text-sage-deep hover:underline">
              <ArrowLeft className="size-4" /> Back
            </button>
          )}

          {step === 0 && (
            <div className="mb-10 text-center">
              <img src={logo.url} alt="Perch" className="mx-auto h-auto w-[min(40vw,150px)]" />
              <p className="mx-auto mt-8 max-w-md text-lg leading-relaxed">
                We’d be really grateful if you could take five to share your experience. It will help us as we build{" "}
                <Popover>
                  <PopoverTrigger className="text-sage-deep underline decoration-sage/50 underline-offset-4">Perch</PopoverTrigger>
                  <PopoverContent className="w-72 rounded-2xl border-hairline bg-paper p-5 font-serif text-base leading-relaxed text-body">
                    Perch is a new company dedicated to helping people become more empowered while navigating life’s hardest challenges.
                  </PopoverContent>
                </Popover>.
              </p>
              <button type="button" onClick={() => setAboutOpen(true)} className="mt-3 min-h-11 text-sm text-sage-deep underline decoration-sage/40 underline-offset-4">Who’s behind Perch?</button>
            </div>
          )}

          {q && (
            <>
              <ReflectionBlock r={reflections[step]} />
              <h1 className="mb-6 font-serif text-[clamp(1.75rem,7vw,2.5rem)] font-normal leading-tight text-ink">{q.label}</h1>
              <AnswerField id={`q-${q.key}`} label={q.label} value={answers[q.key]} onChange={(v) => setAnswers((a) => ({ ...a, [q.key]: v }))} />
              <Button type="button" onClick={next} disabled={!answers[q.key].trim()} className="mt-4 h-14 w-full rounded-full bg-sage-deep font-serif text-lg text-paper hover:bg-sage-panel">Next</Button>
              {step === 0 && <p className="mt-5 text-center text-sm text-body/75">Your answers are private and only used to help us build Perch.</p>}
            </>
          )}

          {step === 5 && (
            <div>
              <h1 className="font-serif text-[clamp(1.75rem,7vw,2.5rem)] font-normal leading-tight text-ink">Would you like to stay connected with the Perch team?</h1>
              <p className="mt-3 leading-relaxed">Completely optional. If you’d like to learn more about what we’re building, leave your details and we’ll follow up.</p>
              <div role="radiogroup" aria-label="Stay connected" className="mt-6 flex gap-3">
                <Pill name="stay" value="Yes" checked={stay === true} onChange={() => setStay(true)} />
                <Pill name="stay" value="No" checked={stay === false} onChange={() => setStay(false)} />
              </div>

              {stay !== null && (
                <div className="take5-screen mt-8 space-y-5">
                  {stay && (
                    <div>
                      <label htmlFor="t5-name" className="mb-2 block text-sm font-medium text-ink">Name</label>
                      <Input id="t5-name" autoComplete="name" maxLength={120} value={contact.name} onChange={(e) => setContact({ ...contact, name: e.target.value })} className={field} />
                    </div>
                  )}
                  {(stay || wantsCopy) && (
                    <div>
                      <label htmlFor="t5-email" className="mb-2 block text-sm font-medium text-ink">Email</label>
                      <Input id="t5-email" type="email" autoComplete="email" maxLength={254} value={contact.email} onChange={(e) => setContact({ ...contact, email: e.target.value })} className={field} />
                    </div>
                  )}
                  {stay && (
                    <>
                      <div>
                        <label htmlFor="t5-phone" className="mb-2 block text-sm font-medium text-ink">Phone <span className="font-normal text-body/70">(optional)</span></label>
                        <Input id="t5-phone" type="tel" autoComplete="tel" maxLength={40} value={contact.phone} onChange={(e) => setContact({ ...contact, phone: e.target.value })} className={field} />
                      </div>
                      <fieldset>
                        <legend className="mb-2 text-sm font-medium text-ink">Preferred way to reach you</legend>
                        <div className="flex flex-wrap gap-2">{["Email", "Text", "Call"].map((m) => <Pill key={m} name="method" value={m} checked={contact.method === m} onChange={() => setContact({ ...contact, method: m })} />)}</div>
                      </fieldset>
                      <fieldset>
                        <legend className="mb-2 text-sm font-medium text-ink">Best time</legend>
                        <div className="flex flex-wrap gap-2">{["Morning", "Afternoon", "Evening"].map((m) => <Pill key={m} name="time" value={m} checked={contact.time === m} onChange={() => setContact({ ...contact, time: m })} />)}</div>
                      </fieldset>
                    </>
                  )}
                  <label className="flex min-h-11 cursor-pointer items-start gap-3 pt-2">
                    <input type="checkbox" checked={wantsCopy} onChange={(e) => setWantsCopy(e.target.checked)} className="mt-1 size-5 accent-sage-deep" />
                    <span className="leading-relaxed">Email me a copy of my responses</span>
                  </label>
                  {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
                  <Button type="button" onClick={submit} disabled={sending} className="h-14 w-full rounded-full bg-sage-deep font-serif text-lg text-paper hover:bg-sage-panel">{sending ? "Sending…" : "Send"}</Button>
                </div>
              )}
            </div>
          )}

          {step === 6 && (
            <div className="pt-6 text-center" role="status">
              <h1 className="font-serif text-4xl font-normal text-ink">Thank you.</h1>
              <p className="mx-auto mt-5 max-w-md text-lg leading-relaxed">Thank you so much for taking the time to share your thoughts and your reflections with us.</p>
              <p className="mx-auto mt-3 max-w-md leading-relaxed">
                {stay ? "We’ll be in touch soon, in the way and at the time you chose." : "Please keep an eye on our website for updates."}
                {wantsCopy && " A copy of your responses is on its way to your inbox."}
              </p>
              <Button asChild className="mt-8 h-12 rounded-full bg-sage-deep px-8 text-paper hover:bg-sage-panel"><Link to="/families">Learn more about Perch</Link></Button>
            </div>
          )}
        </div>

        {step === 0 && <p className="mt-10 text-center text-sm"><Link to="/practitioners" className="text-body/70 underline decoration-body/30 underline-offset-4 hover:text-sage-deep">Medical practitioner? Click here</Link></p>}
      </main>

      <Dialog open={aboutOpen} onOpenChange={setAboutOpen}>
        <DialogContent className="max-w-md rounded-2xl border-0 bg-paper px-8 py-10 text-body">
          <DialogTitle className="font-serif text-3xl font-normal text-ink">Who’s behind Perch</DialogTitle>
          <DialogDescription className="mt-2 text-base leading-relaxed text-body">
            Perch was started by Christina and Elliott Lemberger. Christina brings her experience caring for her mother. Elliott brings a 25-year career designing products that make people’s lives easier.
          </DialogDescription>
          <Link to="/families" className="mt-4 text-sage-deep underline underline-offset-4">Learn more about Perch</Link>
        </DialogContent>
      </Dialog>
    </div>
  );
}
