import { useState, type FormEvent } from "react";
import { ArrowUpRight, LockKeyhole, LoaderCircle, Eye, EyeOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { unlockUpdates } from "@/lib/updates.functions";
import logo from "@/assets/perch-logo.png.asset.json";

export function BriefingPasswordGate({ onUnlock, documentLabel = "pilot proposal", backLink }: { onUnlock: () => Promise<void>; documentLabel?: string; backLink?: React.ReactNode }) {
  const [password, setPassword] = useState("");
  const [visible, setVisible] = useState(false);
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);
  async function submit(event: FormEvent) {
    event.preventDefault();
    setPending(true);
    setError("");
    try {
      const result = await unlockUpdates({ data: { password } });
      if (result.ok) await onUnlock();
      else setError("That password didn’t match. Please try again.");
    } catch { setError("We couldn’t open the page. Please try again."); }
    finally { setPending(false); }
  }
  return <main className="flex min-h-svh items-center justify-center bg-linen px-6 text-ink">
    <form className="w-full max-w-sm py-16" onSubmit={submit}>
      <img src={logo.url} alt="Perch" className="h-16 w-auto" />
      <p className="mt-10 text-xs uppercase text-sage-deep">PRIVATE {documentLabel}</p>
      <h1 className="mt-3 font-serif text-4xl">A place to land.</h1>
      <p className="mt-4 leading-relaxed text-muted-foreground">Enter the password to view the {documentLabel}.</p>
      <label htmlFor="briefing-password" className="mt-8 block text-sm">Password</label>
      <div className="relative mt-2">
        <input id="briefing-password" type={visible ? "text" : "password"} autoComplete="current-password" autoCapitalize="none" autoCorrect="off" spellCheck={false} required value={password} onChange={e => { setPassword(e.target.value); setError(""); }} aria-describedby={error ? "briefing-gate-error" : undefined} aria-invalid={Boolean(error)} className="h-12 w-full rounded-sm border border-ink/20 bg-card pl-4 pr-14 text-base outline-none focus:border-sage-deep focus:ring-1 focus:ring-sage-deep" />
        <Button type="button" variant="ghost" size="icon" aria-label={visible ? "Hide password" : "Show password"} title={visible ? "Hide password" : "Show password"} aria-controls="briefing-password" aria-pressed={visible} onClick={() => setVisible(v => !v)} className="absolute right-1 top-1 h-10 w-10 text-sage-deep hover:bg-sage-soft">{visible ? <EyeOff /> : <Eye />}</Button>
      </div>
      {error && <p id="briefing-gate-error" role="alert" className="mt-3 text-sm text-muted-foreground">{error}</p>}
      <Button type="submit" disabled={pending} className="mt-5 h-12 w-full bg-ink text-linen hover:bg-sage-deep">{pending ? <LoaderCircle aria-label="Opening" className="animate-spin motion-reduce:animate-none" /> : <>Open {documentLabel === "pilot proposal" ? "proposal" : "document"} <ArrowUpRight /></>}</Button>
      <div className="mt-8 flex items-center gap-2 text-xs text-muted-foreground"><LockKeyhole className="h-3 w-3" aria-hidden="true" /> Perch · Private</div>
      {backLink && <div className="mt-5">{backLink}</div>}
    </form>
  </main>;
}