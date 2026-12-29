import { readPrivate, sendSignInCode, verifySignInCode, googleSignInUrl, signOut, GOOGLE_SIGN_IN } from "@/lib/perch-api";
import { useEffect } from "react";
// The shape comes from the content stored in Supabase (site_private, key "updates").
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type UpdatesData = any;
import { useState, type FormEvent, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { createFileRoute } from "@tanstack/react-router";
import logo from "@/assets/perch-logo.png.asset.json";
import meditation from "@/assets/releasing-guilt.mp3.asset.json";

export const Route = createFileRoute("/updates")({
  head: () => ({
    meta: [
      { title: "Perch — Project Updates" },
      { name: "description", content: "Private project updates from the Perch team." },
      { name: "robots", content: "noindex, nofollow" },
      { property: "og:title", content: "Perch — Project Updates" },
      { property: "og:description", content: "Private project updates from the Perch team." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: UpdatesPage,
});

async function copyText(text: string) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    /* fall through */
  }
  const ta = document.createElement("textarea");
  ta.value = text;
  ta.setAttribute("readonly", "");
  ta.style.position = "fixed";
  ta.style.top = "0";
  ta.style.opacity = "0";
  document.body.appendChild(ta);
  ta.focus();
  ta.setSelectionRange(0, text.length);
  const ok = document.execCommand("copy");
  document.body.removeChild(ta);
  return ok;
}

function CopyButton({ text, label, className = "" }: { text: string; label: string; className?: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <Button
      type="button"
      variant="outline"
      onClick={async () => {
        if (await copyText(text)) {
          setCopied(true);
          setTimeout(() => setCopied(false), 2000);
        }
      }}
      className={`min-h-11 rounded-sm border-ink/20 bg-transparent px-5 text-sm text-ink hover:bg-sage-soft ${className}`}
    >
      {copied ? "Copied ✓" : label}
    </Button>
  );
}

function youTubeId(url: string) {
  const m = url.match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/);
  return m?.[1];
}

function UpdatesPage() {
  const [data, setData] = useState<UpdatesData | null>(null);
  const [state, setState] = useState<"checking" | "signin" | "denied">("checking");
  const load = () => readPrivate<UpdatesData>("updates")
    .then((d) => { if (d === "denied") setState("denied"); else if (d) setData(d); else setState("signin"); })
    .catch(() => setState("signin"));
  useEffect(() => { void load(); }, []);
  if (data) return <Content data={data} />;
  if (state === "checking") return <main className="min-h-svh bg-linen" />;
  return <Gate denied={state === "denied"} onSignedIn={() => { setState("checking"); void load(); }} onSignOut={() => { signOut(); setState("signin"); }} />;
}

function Gate({ denied, onSignedIn, onSignOut }: { denied: boolean; onSignedIn: () => void; onSignOut: () => void }) {
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [step, setStep] = useState<"email" | "code">("email");
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);
  const field = "mt-3 w-full rounded-xl border border-ink/15 bg-white px-5 py-3.5 text-base outline-none transition focus:border-sage focus:ring-4 focus:ring-sage/15";
  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setPending(true); setError("");
    try {
      if (step === "email") { await sendSignInCode(email.trim()); setStep("code"); }
      else if (await verifySignInCode(email.trim(), code)) onSignedIn();
      else setError("That code didn’t work. Check it, or send a new one.");
    } catch (err) { setError(err instanceof Error ? err.message : "Something went wrong. Please try again."); }
    finally { setPending(false); }
  };
  return (
    <main className="flex min-h-svh items-center justify-center bg-linen px-6 text-ink">
      <div className="updates-fade w-full max-w-sm text-center">
        <img src={logo.url} alt="Perch" className="mx-auto h-14 w-auto" />
        {denied ? (<>
          <p className="mt-8 font-serif text-xl leading-snug">This account doesn’t have access to Updates yet.</p>
          <p className="mt-3 text-sm text-muted-foreground">Ask the Perch team to add your email, then sign in again.</p>
          <Button type="button" onClick={onSignOut} className="mt-6 min-h-12 w-full rounded-full bg-ink px-6 text-base text-linen hover:bg-ink/90">Use a different account</Button>
        </>) : (<>
          <p className="mt-8 font-serif text-xl leading-snug">{step === "email" ? "Sign in to see Perch project updates." : `We sent a code to ${email.trim()}.`}</p>
          {step === "code" && <p className="mt-2 text-sm text-muted-foreground">It can take a minute to arrive. Check spam if you don’t see it.</p>}
          {GOOGLE_SIGN_IN && step === "email" && (<>
            <a href={googleSignInUrl(typeof window === "undefined" ? "" : window.location.origin + window.location.pathname)} className="mt-8 flex min-h-12 w-full items-center justify-center gap-3 rounded-full border border-ink/15 bg-white px-6 text-base text-ink transition hover:bg-white/70">
              <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5"><path fill="#4285F4" d="M22.6 12.3c0-.8-.1-1.5-.2-2.3H12v4.3h5.9a5 5 0 0 1-2.2 3.3v2.8h3.6c2.1-1.9 3.3-4.8 3.3-8.1z"/><path fill="#34A853" d="M12 23c3 0 5.5-1 7.3-2.7l-3.6-2.8c-1 .7-2.2 1.1-3.7 1.1-2.9 0-5.3-1.9-6.2-4.5H2.1v2.9A11 11 0 0 0 12 23z"/><path fill="#FBBC05" d="M5.8 14.1a6.6 6.6 0 0 1 0-4.2V7H2.1a11 11 0 0 0 0 10l3.7-2.9z"/><path fill="#EA4335" d="M12 5.4c1.6 0 3.1.6 4.2 1.7l3.2-3.2A11 11 0 0 0 2.1 7l3.7 2.9C6.7 7.3 9.1 5.4 12 5.4z"/></svg>
              Continue with Google
            </a>
            <p className="mt-6 text-xs uppercase tracking-widest text-muted-foreground">or</p>
          </>)}
          <form onSubmit={submit} className={GOOGLE_SIGN_IN && step === "email" ? "mt-2" : "mt-6"}>
            {step === "email"
              ? <input type="email" required value={email} onChange={(e) => { setEmail(e.target.value); setError(""); }} placeholder="Your email" aria-label="Email" autoComplete="email" className={field} />
              : <input inputMode="numeric" required value={code} onChange={(e) => { setCode(e.target.value); setError(""); }} placeholder="Code" aria-label="Sign-in code" autoComplete="one-time-code" className={`${field} text-center tracking-[0.3em]`} />}
            {error && <p role="alert" className="mt-3 text-sm text-muted-foreground">{error}</p>}
            <Button type="submit" disabled={pending} className="mt-5 min-h-12 w-full rounded-full bg-ink px-6 text-base text-linen hover:bg-ink/90">{pending ? "One moment…" : step === "email" ? "Email me a code" : "Sign in"}</Button>
          </form>
          {step === "code" && <button type="button" onClick={() => { setStep("email"); setCode(""); setError(""); }} className="mt-4 text-sm text-sage-deep underline underline-offset-4">Use a different email or send a new code</button>}
        </>)}
      </div>
    </main>
  );
}

function TodoBlock({ assignments }: { assignments: string }) {
  return <aside aria-label="To do" className="mt-4 bg-sage-soft p-4"><p className="text-xs font-semibold uppercase tracking-widest text-sage-deep">To do</p><div className="mt-3 flex flex-wrap gap-2">{assignments.split(" · ").flatMap((assignment) => {
    const [names = "", task] = assignment.split(": ");
    return names.split(" + ").map((name) => {
      const label = name === "Perch" ? "Perch team" : name === "Child Life" ? "UCLA Child Life" : name;
      const color = label === "Kelli" ? "bg-assignee-kelli" : label === "Perch team" ? "bg-assignee-perch" : "bg-assignee-child-life";
      return <span key={`${label}-${task}`} className={`inline-flex max-w-full flex-wrap items-center gap-x-1 rounded-sm px-3 py-1.5 text-xs leading-relaxed text-ink ${color}`}><strong>{label}</strong>{task && <span>· {task}</span>}</span>;
    });
  })}</div></aside>;
}

function Accordion({ id, number, title, summary, owner, expanded = false, children }: { id: string; number?: string; title: string; summary: string; owner?: string; expanded?: boolean; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <section id={id} className="scroll-mt-8 border-t border-ink/15 last:border-b">
      <div className="flex items-start gap-4 py-6 md:gap-7 md:py-7">
        {number && <span className="w-7 shrink-0 pt-1 font-serif text-xl text-sage-deep">{number}</span>}
        <div className="min-w-0 flex-1">
          <h3 className="font-serif text-2xl leading-tight md:text-[1.75rem]">{title}</h3>
          <p className="mt-2 max-w-2xl text-[0.95rem] leading-relaxed text-muted-foreground">{summary}</p>
          {owner && <TodoBlock assignments={owner} />}
          {!expanded && <Button
            type="button"
            variant="ghost"
            aria-expanded={open}
            aria-controls={`${id}-detail`}
            onClick={() => setOpen((value) => !value)}
            className="-ml-3 mt-3 h-10 rounded-sm px-3 text-sm font-medium text-sage-deep hover:bg-sage-soft hover:text-ink"
          >
            {open ? "Less" : "More"} <ChevronDown aria-hidden="true" className={`transition-transform duration-200 ${open ? "rotate-180" : ""}`} />
          </Button>}
          {(expanded || open) && <div id={`${id}-detail`} className="max-w-2xl pb-3 pt-3 text-[0.95rem] leading-relaxed text-ink md:pt-5">{children}</div>}
        </div>
      </div>
    </section>
  );
}

function Content({ data }: { data: UpdatesData }) {
  const [emailOpen, setEmailOpen] = useState(false);
  const videoId = data.YOUTUBE_URL ? youTubeId(data.YOUTUBE_URL) : undefined;
  const mailto = `mailto:?subject=${encodeURIComponent(data.EMAIL_SUBJECT)}&body=${encodeURIComponent(data.emailBody)}`;

  return (
    <main className="min-h-svh bg-linen text-ink">
      <div className="mx-auto max-w-3xl px-6 md:px-10">
        <header className="updates-fade border-b border-ink/15 pb-8 pt-10 md:pb-10 md:pt-16">
          <img src={logo.url} alt={data.text[0]} className="h-14 w-auto md:h-16" />
          <p className="mt-8 text-xs font-semibold uppercase tracking-widest text-sage-deep">{data.text[1]}</p>
          <h1 className="mt-3 font-serif text-4xl leading-tight md:text-5xl">{data.text[2]}</h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">{data.text[3]}</p>
        </header>

        <section aria-labelledby="action-title" className="updates-fade border-b border-ink/15 py-8 md:py-10">
          <div className="py-1">
            <h2 id="action-title" className="mt-3 font-serif text-2xl leading-tight md:text-3xl">{data.text[4]}</h2>
            <p className="mt-2 max-w-2xl leading-relaxed">{data.text[5]}</p>
            <TodoBlock assignments={data.text[6]} />
          </div>
        </section>

        <div className="updates-fade pb-16 md:pb-24">
          <section aria-labelledby="essentials-title" className="pt-10 md:pt-14">
            <p className="text-xs font-semibold uppercase tracking-widest text-sage-deep">{data.text[7]}</p>
            <h2 id="essentials-title" className="mt-2 mb-6 font-serif text-3xl md:text-4xl">{data.text[8]}</h2>
            <Accordion id="latest" number="01" title={data.text[9]} summary={data.text[10]} owner={data.text[11]}>
              <div className="space-y-5">
                {data.UPDATES.map((u: any) => <div key={u.date + u.title}><time className="text-xs uppercase tracking-widest text-sage-deep">{u.date}</time><h4 className="mt-2 font-serif text-xl">{u.title}</h4><p className="mt-2">{u.body}</p></div>)}
              </div>
            </Accordion>
            <Accordion id="why" number="02" title={data.text[12]} summary={data.text[13]}>
              <div className="space-y-4">
                <p>{data.text[14]}</p>
                <p>{data.text[15]}</p>
                <a href={data.MAIN_SITE_URL} target="_blank" rel="noopener noreferrer" className="inline-block border-b border-sage-deep pb-0.5 text-sage-deep">{data.text[16]}</a>
              </div>
            </Accordion>
            <Accordion id="pilot" number="03" title={data.text[17]} summary={data.text[18]} owner={data.text[19]}>
              <div className="space-y-5">
                <div><h4 className="font-serif text-xl">{data.text[20]}</h4><p className="mt-2">{data.text[21]}</p></div>
                <div><h4 className="font-serif text-xl">{data.text[22]}</h4><p className="mt-2">{data.text[23]}</p></div>
                <div className="border-t border-ink/10 pt-5"><h4 className="font-serif text-xl">{data.text[24]}</h4><p className="mt-1 text-sm text-muted-foreground">{data.text[25]}</p><audio controls preload="none" aria-label="Releasing Guilt sample meditation" className="mt-4 block h-14 w-full" src={meditation.url}>{data.text[26]}</audio></div>
                <p>{data.text[27]}</p>
              </div>
            </Accordion>
          </section>

          <section aria-labelledby="details-title" className="pt-12 md:pt-16">
            <p className="text-xs font-semibold uppercase tracking-widest text-sage-deep">{data.text[28]}</p>
            <h2 id="details-title" className="mt-2 mb-6 font-serif text-3xl md:text-4xl">{data.text[29]}</h2>
            <Accordion id="plan" title={data.text[30]} summary={data.text[31]} owner={data.text[32]}>
              <div className="grid gap-7 md:grid-cols-2">
                <div><h4 className="font-serif text-xl">{data.text[33]}</h4><ul className="mt-3 list-disc space-y-2 pl-5"><li>{data.text[34]}</li><li>{data.text[35]}</li><li>{data.text[36]}</li><li>{data.text[37]}</li><li>{data.text[38]}</li></ul></div>
                <div><h4 className="font-serif text-xl">{data.text[39]}</h4><ul className="mt-3 list-disc space-y-2 pl-5"><li>{data.text[40]}</li><li>{data.text[41]}</li><li>{data.text[42]}</li><li>{data.text[43]}</li></ul></div>
              </div>
              <div className="mt-6 border-t border-ink/10 pt-5"><h4 className="font-serif text-xl">{data.text[44]}</h4><p className="mt-2">{data.text[45]}</p></div>
            </Accordion>
            <Accordion id="timeline" title={data.text[46]} summary={data.text[47]} owner={data.text[48]}>
              <ol className="divide-y divide-ink/10 border-y border-ink/10">
                  {data.TIMELINE.map((s: any) => <li key={s.when} className="grid gap-2 py-4 md:grid-cols-[8.5rem_1fr]"><span className="font-serif text-xl text-sage-deep">{s.when}</span><div><p>{s.what}</p><TodoBlock assignments={s.who} /></div></li>)}
              </ol>
            </Accordion>
            <Accordion id="confirm" title={data.text[49]} summary={data.text[50]} owner={data.text[51]}>
              <p>{data.text[52]}</p>
            </Accordion>
            <Accordion id="share" title={data.text[53]} summary={data.text[54]} owner={data.text[55]}>
              <div className="space-y-8">
                <div><h4 className="font-serif text-xl">{data.text[56]}</h4><p className="mt-2 whitespace-pre-wrap">{data.OVERVIEW}</p><CopyButton text={data.OVERVIEW} label={data.text[57]} className="mt-4" /></div>
                <div className="border-t border-ink/10 pt-6"><h4 className="font-serif text-xl">{data.text[58]}</h4><div className="mt-4 aspect-video overflow-hidden bg-ink/5">{videoId ? <iframe className="h-full w-full" src={`https://www.youtube-nocookie.com/embed/${videoId}`} title={data.text[59]} allow="accelerometer; encrypted-media; picture-in-picture" allowFullScreen /> : <div className="flex h-full flex-col items-center justify-center text-center"><img src={logo.url} alt={data.text[60]} className="h-10 w-auto opacity-60" /><p className="mt-3 font-serif text-lg text-muted-foreground">{data.text[61]}</p></div>}</div>{data.YOUTUBE_URL && <CopyButton text={data.YOUTUBE_URL} label={data.text[62]} className="mt-4" />}</div>
                <div className="border-t border-ink/10 pt-6"><h4 className="font-serif text-xl">{data.text[63]}</h4><p className="mt-2 text-muted-foreground">{data.text[64]}</p><Button type="button" onClick={() => setEmailOpen(true)} className="mt-4 h-11 rounded-sm bg-ink px-5 text-linen hover:bg-ink/90">{data.text[65]}</Button></div>
              </div>
            </Accordion>
            <Accordion id="team" expanded title={data.text[66]} summary={data.text[67]}>
              <div className="space-y-7">
                {data.bios.map((p: any) => <div key={p.name} className="flex items-start gap-4"><img src={p.photo} alt={p.name} loading="lazy" className="h-16 w-16 shrink-0 rounded-full object-cover" /><div><h4 className="font-serif text-xl">{p.name}</h4><p className="mt-1">{p.bio}</p></div></div>)}
              </div>
            </Accordion>
          </section>
        </div>

        <footer className="border-t border-ink/15 py-10 text-sm text-muted-foreground">
          <a href={`mailto:${data.CONTACT_EMAIL}`} className="text-ink underline underline-offset-4">{data.CONTACT_EMAIL}</a>
          <p className="mt-3">{data.text[68]}</p>
        </footer>
      </div>

      {emailOpen && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-ink/50 md:items-center" onClick={() => setEmailOpen(false)} role="dialog" aria-modal="true" aria-label="Email draft">
          <div className="updates-sheet max-h-[90svh] w-full max-w-xl overflow-y-auto rounded-t-3xl bg-linen p-6 md:rounded-3xl md:p-8" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-start justify-between gap-4">
              <p className="text-xs uppercase tracking-[0.2em] text-sage">{data.text[69]}</p>
              <Button type="button" variant="ghost" onClick={() => setEmailOpen(false)} className="-mr-2 -mt-2 h-10 w-10 rounded-sm p-2 text-xl leading-none" aria-label="Close">{data.text[70]}</Button>
            </div>
            <p className="mt-4 text-sm text-muted-foreground">{data.text[71]}</p>
            <p className="font-serif text-xl">{data.EMAIL_SUBJECT}</p>
            <p className="mt-5 whitespace-pre-wrap rounded-sm bg-background p-5 text-[0.95rem] leading-relaxed">{data.emailBody}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <CopyButton text={`Subject: ${data.EMAIL_SUBJECT}\n\n${data.emailBody}`} label={data.text[72]} />
              <a href={mailto} className="inline-flex min-h-11 items-center rounded-sm bg-ink px-5 text-sm text-linen">{data.text[73]}</a>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
