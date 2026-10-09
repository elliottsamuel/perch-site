import { createFileRoute, useRouter } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import { ArrowDown, ArrowUpRight, Check, LockKeyhole, LoaderCircle, Eye, EyeOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getPilot, lockBriefing, unlockUpdates } from "@/lib/updates.functions";
import logo from "@/assets/perch-logo.png.asset.json";

export const Route = createFileRoute("/pilot")({
  head: () => ({ meta: [
    { title: "Perch — Private Pilot Proposal" },
    { name: "description", content: "A private pilot proposal from Perch." },
    { name: "robots", content: "noindex, nofollow" },
    { property: "og:title", content: "Perch — Private Pilot Proposal" },
    { property: "og:description", content: "A private pilot proposal from Perch." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  loader: () => getPilot(),
  component: PilotPage,
});

type Proposal = NonNullable<Awaited<ReturnType<typeof getPilot>>>;

function PilotPage() {
  const data = Route.useLoaderData();
  const router = useRouter();
  return data ? <ProposalPage data={data} onLock={async () => { await lockBriefing(); await router.invalidate(); }} /> : <PasswordGate onUnlock={() => router.invalidate()} />;
}

function PasswordGate({ onUnlock }: { onUnlock: () => Promise<void> }) {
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
      <p className="mt-10 text-xs text-sage-deep">PRIVATE PROPOSAL</p>
      <h1 className="mt-3 font-serif text-4xl">A place to land.</h1>
      <p className="mt-4 leading-relaxed text-muted-foreground">Enter the password to view the pilot proposal.</p>
      <label htmlFor="pilot-password" className="mt-8 block text-sm">Password</label>
      <div className="relative mt-2">
        <input id="pilot-password" type={visible ? "text" : "password"} autoComplete="current-password" autoCapitalize="none" autoCorrect="off" spellCheck={false} required value={password} onChange={e => { setPassword(e.target.value); setError(""); }} aria-describedby={error ? "pilot-gate-error" : undefined} aria-invalid={Boolean(error)} className="h-12 w-full rounded-sm border border-ink/20 bg-card pl-4 pr-14 text-base outline-none focus:border-sage-deep focus:ring-1 focus:ring-sage-deep" />
        <Button type="button" variant="ghost" size="icon" aria-label={visible ? "Hide password" : "Show password"} title={visible ? "Hide password" : "Show password"} aria-controls="pilot-password" aria-pressed={visible} onClick={() => setVisible(v => !v)} className="absolute right-1 top-1 h-10 w-10 text-sage-deep hover:bg-sage-soft">{visible ? <EyeOff /> : <Eye />}</Button>
      </div>
      {error && <p id="pilot-gate-error" role="alert" className="mt-3 text-sm text-muted-foreground">{error}</p>}
      <Button type="submit" disabled={pending} className="mt-5 h-12 w-full bg-ink text-linen hover:bg-sage-deep">{pending ? <LoaderCircle aria-label="Opening" className="animate-spin motion-reduce:animate-none" /> : <>Open proposal <ArrowUpRight /></>}</Button>
      <div className="mt-8 flex items-center gap-2 text-xs text-muted-foreground"><LockKeyhole className="h-3 w-3" aria-hidden="true" /> Perch · Private</div>
    </form>
  </main>;
}

function Owner({ name, children }: { name: string; children?: ReactNode }) {
  const color = name === "Kelli" ? "bg-assignee-kelli" : name === "Perch team" ? "bg-assignee-perch" : "bg-assignee-child-life";
  return <span className={`inline-flex max-w-full flex-wrap gap-x-1 rounded-sm px-3 py-1.5 text-xs leading-relaxed text-ink ${color}`}><strong>{name}</strong>{children && <span>· {children}</span>}</span>;
}

function Chapter({ id, label, title, children }: { id: string; label: string; title: string; children: ReactNode }) {
  return <section id={id} aria-labelledby={`${id}-heading`} className="scroll-mt-24 border-t border-ink/15 py-12 md:scroll-mt-10 md:py-16">
    <p className="text-xs font-medium text-sage-deep">{label}</p>
    <h2 id={`${id}-heading`} className="mt-3 mb-8 max-w-xl font-serif text-3xl leading-tight md:text-4xl">{title}</h2>
    {children}
  </section>;
}

function Items({ items }: { items: string[] }) {
  return <ul className="mt-5 space-y-4">{items.map(item => <li key={item} className="flex items-start gap-3"><Check aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-sage-deep" /><span>{item}</span></li>)}</ul>;
}

function ProposalPage({ data: d, onLock }: { data: Proposal; onLock: () => Promise<void> }) {
  const [active, setActive] = useState("about");
  const [locking, setLocking] = useState(false);
  const [lockError, setLockError] = useState(false);
  useEffect(() => {
    const elements = d.sections.map(s => document.getElementById(s.id)).filter((s): s is HTMLElement => Boolean(s));
    const update = () => {
      const current = elements.filter(el => el.getBoundingClientRect().top < window.innerHeight * 0.4).at(-1);
      if (current) setActive(current.id);
    };
    window.addEventListener("scroll", update, { passive: true });
    update();
    return () => window.removeEventListener("scroll", update);
  }, [d.sections]);
  const sectionLabel = (index: number) => `${String(index + 1).padStart(2, "0")} / ${d.sections[index]?.label ?? ""}`;
  function goTo(id: string) {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
    setActive(id);
    el.setAttribute("tabindex", "-1");
    el.focus({ preventScroll: true });
  }
  return <main className="min-h-svh bg-linen text-ink">
    <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-12">
      <header className="flex items-center justify-between gap-4 border-b border-ink/15 py-7">
        <img src={logo.url} alt="Perch" className="h-12 w-auto" />
        <div className="flex items-center gap-3"><span className="hidden text-xs text-muted-foreground sm:block">Confidential · October 2026</span><Button variant="ghost" size="icon" aria-label={d.lockLabel} title={d.lockLabel} disabled={locking} onClick={async () => { setLocking(true); try { await onLock(); } catch { setLockError(true); } finally { setLocking(false); } }} className="text-sage-deep hover:bg-sage-soft"><LockKeyhole /></Button></div>
      </header>
      {lockError && <p role="alert" className="pt-3 text-sm">Unable to lock the page. Please try again.</p>}
      <div className="grid items-start md:grid-cols-[180px_minmax(0,1fr)] md:gap-10 lg:grid-cols-[210px_minmax(0,1fr)] lg:gap-16">
        <aside className="sticky top-0 z-20 -mx-5 min-w-0 border-b border-ink/15 bg-linen px-3 py-2 sm:-mx-8 md:top-8 md:mx-0 md:border-0 md:bg-transparent md:px-0 md:pt-12">
          <p className="mb-4 hidden text-xs text-muted-foreground md:block">{d.navigationLabel}</p>
          <nav aria-label={d.navigationLabel} className="flex gap-1 overflow-x-auto md:flex-col md:overflow-visible">
            {d.sections.map((s, i) => <Button key={s.id} variant="ghost" aria-current={active === s.id ? "location" : undefined} onClick={() => goTo(s.id)} className={`h-auto min-h-11 shrink-0 justify-start rounded-sm px-3 py-3 text-xs md:text-sm ${active === s.id ? "bg-sage-soft text-sage-deep" : "text-muted-foreground hover:bg-sage-soft hover:text-ink"}`}><span className="hidden w-5 text-xs md:inline">{String(i + 1).padStart(2, "0")}</span>{s.label}</Button>)}
          </nav>
          <p className="mt-10 hidden max-w-36 font-serif text-lg leading-snug text-sage-deep md:block">{d.tagline}</p>
        </aside>
        <article className="min-w-0 text-[0.95rem] leading-relaxed md:text-base">
          <div className="pb-12 pt-10 md:pb-14 md:pt-12">
            <p className="text-xs font-medium text-sage-deep">PILOT PROPOSAL · 2026</p>
            <h1 className="mt-4 max-w-2xl font-serif text-4xl leading-tight lg:text-5xl">{d.title}</h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground">{d.intro}</p>
            <div className="mt-7 border-l-2 border-gold pl-4"><p className="text-xs text-muted-foreground">{d.preparedLabel}</p><p className="mt-1 font-medium">{d.preparedFor}</p><p className="mt-1 text-sm text-muted-foreground">{d.preparedRole}</p></div>
            <dl className="mt-9 grid grid-cols-1 gap-5 border-y border-ink/15 py-6 sm:grid-cols-3 sm:gap-3">{d.facts.map(f => <div key={f.value}><dd className="font-serif text-2xl text-sage-deep">{f.value}</dd><dt className="mt-1 text-xs text-muted-foreground">{f.label}</dt></div>)}</dl>
            <Button variant="ghost" onClick={() => goTo("about")} className="mt-5 -ml-3 text-sage-deep hover:bg-sage-soft">{d.sections[0]?.label}<ArrowDown /></Button>
          </div>
          <Chapter id="about" label={sectionLabel(0)} title={d.about.title}>
            <div className="space-y-5">{d.about.paragraphs.map(p => <p key={p}>{p}</p>)}</div>
            <h3 className="mt-8 font-serif text-2xl">{d.about.partnershipTitle}</h3><p className="mt-3">{d.about.partnership}</p>
            <blockquote className="my-8 border-l-2 border-gold pl-5 font-serif text-2xl leading-snug text-sage-deep">{d.about.quote}</blockquote>
            <div className="border-t border-ink/15 pt-6"><h3 className="text-base font-medium">{d.about.scopeTitle}</h3><p className="mt-3 text-sm leading-relaxed text-muted-foreground">{d.about.scope}</p></div>
          </Chapter>
          <Chapter id="research" label={sectionLabel(1)} title={d.research.title}>
            <div className="grid gap-6 sm:grid-cols-3">{d.research.items.map(r => <div key={r.label} className="border-t-2 border-sage pt-4"><p className="text-xs text-sage-deep">{r.label}</p><p className="mt-3 font-serif text-3xl">{r.value}</p><p className="mt-3 text-sm leading-relaxed">{r.body}</p><p className="mt-4 text-xs leading-relaxed text-muted-foreground">{r.source}</p></div>)}</div>
            <p className="mt-8 border-t border-ink/15 pt-6">{d.research.conclusion}</p>
          </Chapter>
          <Chapter id="program" label={sectionLabel(2)} title={d.program.title}>
            <div className="bg-sage-soft px-5 py-6 sm:px-7"><h3 className="font-serif text-2xl">{d.program.familyTitle}</h3>{d.program.familyParagraphs.map(p => <p key={p} className="mt-4">{p}</p>)}</div>
            <div className="mt-9 grid gap-9 sm:grid-cols-2">{d.program.responsibilities.map(r => <div key={r.title}><Owner name={r.owner} /><h3 className="mt-4 font-serif text-2xl">{r.title}</h3><Items items={r.items} /></div>)}</div>
            <div className="mt-9 border-t border-ink/15 pt-6"><h3 className="text-base font-medium">{d.program.privacyTitle}</h3><p className="mt-3">{d.program.privacy}</p><h3 className="mt-6 text-base font-medium">{d.program.complianceTitle}</h3><p className="mt-3 text-sm text-muted-foreground">{d.program.compliance}</p></div>
          </Chapter>
          <Chapter id="value" label={sectionLabel(3)} title={d.value.title}>
            <div className="grid gap-8 sm:grid-cols-2">{d.value.groups.map(g => <div key={g.title}><h3 className="font-serif text-2xl">{g.title}</h3><Items items={g.items} /></div>)}</div>
            <div className="mt-8 border-t border-ink/15 pt-6"><h3 className="font-serif text-2xl">{d.value.sponsorshipTitle}</h3><p className="mt-3">{d.value.sponsorship}</p></div>
          </Chapter>
          <Chapter id="timeline" label={sectionLabel(4)} title={d.timeline.title}>
            <ol className="divide-y divide-ink/15">{d.timeline.items.map((t, i) => <li key={t.when} className="grid gap-3 py-6 sm:grid-cols-[125px_minmax(0,1fr)]"><div><span className="text-xs text-muted-foreground">{String(i + 1).padStart(2, "0")}</span><h3 className="mt-1 font-serif text-xl text-sage-deep">{t.when}</h3></div><div><p>{t.what}</p><div className="mt-3 flex flex-wrap gap-2">{t.owners.map(o => <Owner key={o} name={o}>{t.note}</Owner>)}</div></div></li>)}</ol>
            <div className="mt-8 border-t-2 border-gold pt-7"><h3 className="font-serif text-3xl">{d.timeline.askTitle}</h3><p className="mt-4">{d.timeline.ask}</p><aside aria-label={d.timeline.todoTitle} className="mt-5 bg-sage-soft p-4"><p className="text-xs font-semibold text-sage-deep">{d.timeline.todoTitle}</p><div className="mt-3 flex flex-wrap gap-2">{d.timeline.todo.map(t => <Owner key={t.owner} name={t.owner}>{t.task}</Owner>)}</div></aside><h4 className="mt-6 font-medium">{d.timeline.agreementTitle}</h4><p className="mt-2 text-sm text-muted-foreground">{d.timeline.agreement}</p><Button asChild className="mt-6 h-12 bg-ink text-linen hover:bg-sage-deep"><a href={`mailto:${d.team.email}`}>{d.timeline.contactAction}<ArrowUpRight /></a></Button></div>
          </Chapter>
          <Chapter id="team" label={sectionLabel(5)} title={d.team.title}>
            <div className="space-y-8">{d.team.bios.map(b => <div key={b.name} className="flex items-start gap-5"><img src={b.photo} alt={b.name} loading="lazy" className="h-20 w-20 shrink-0 rounded-full object-cover sm:h-24 sm:w-24" /><div className="min-w-0"><h3 className="font-serif text-2xl leading-tight">{b.name}</h3><p className="mt-3 text-sm leading-relaxed">{b.bio}</p></div></div>)}</div>
            <div className="mt-10 border-t border-ink/15 pt-7"><p className="text-xs text-sage-deep">{d.team.contactLabel}</p><p className="mt-3">{d.team.contactNames}</p><Button asChild variant="link" className="mt-1 h-auto px-0 py-2 text-base text-sage-deep"><a href={`mailto:${d.team.email}`}>{d.team.email}<ArrowUpRight /></a></Button></div>
          </Chapter>
          <footer className="border-t border-ink/15 py-8"><p className="font-serif text-xl text-sage-deep">{d.tagline}</p><p className="mt-3 text-xs text-muted-foreground">{d.footer}</p></footer>
        </article>
      </div>
    </div>
  </main>;
}