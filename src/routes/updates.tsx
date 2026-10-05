import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import { createFileRoute } from "@tanstack/react-router";
import logo from "@/assets/perch-logo.png.asset.json";
import christinaPhoto from "@/assets/christina.jpg.asset.json";
import elliottPhoto from "@/assets/elliott.jpg.asset.json";

/* ───────────── Easy-to-update settings ───────────── */
const MAIN_SITE_URL = "https://my-perch.com";
const CONTACT_EMAIL = "elliottlemberger@gmail.com";
const SCHEDULING_LINK = ""; // e.g. a Calendly link; falls back to email when empty
const YOUTUBE_URL = ""; // unlisted YouTube link; shows “Video coming soon” when empty
const PHOTOS = { christina: christinaPhoto.url, elliott: elliottPhoto.url };
const PASSWORD = "harmony";
const STORAGE_KEY = "perch-updates-access";

/* ───────────── Update log (newest first — add a new block on top) ───────────── */
const UPDATES: { date: string; title: string; body: string }[] = [
  {
    date: "October 2, 2026",
    title: "UCLA Mattel pilot: plan and next steps",
    body: "We’re preparing to launch the Perch pilot with the Chase Child Life Program at UCLA Mattel Children’s Hospital. Our team will be on-site October 13–15. Below you’ll find the full plan, what we need to stay on track, and everything you need to share Perch with colleagues.",
  },
];

const OVERVIEW =
  "Perch is a wellbeing platform for parents and caregivers of children in treatment, offered through a mobile app and a 24/7 phone line. It supports the emotional side of caregiving: tools, content, and connection with other families. Perch is running a pilot with up to 20 families through the Chase Child Life Program, at no cost to families. Perch does not access medical records or clinical data. The Perch team will be on-site October 13–15 for staff and family orientations.";

const EMAIL_SUBJECT = "Introducing Perch, a pilot for our families";
const emailBody = () => `Hi [Name],

I wanted to introduce you to Perch, a wellbeing platform for parents and caregivers of children in treatment. We’re piloting it with up to 20 of our families this fall through Child Life.

Families receive the Perch app, 24/7 phone support and connection with other families, at no cost. Perch doesn’t access medical records or clinical data. The Perch team will be on-site October 13–15 for staff and family orientations.

Here’s a short video from the founders: ${YOUTUBE_URL || "[VIDEO LINK]"}

If you know families who might benefit, or you’d like to join the staff orientation, let me know.

Best,
Kelli`;

const TIMELINE = [
  { when: "This week", what: "Confirm logistics, identify Child Life point of contact, begin family outreach", who: "Kelli + Perch" },
  { when: "October 13–15", what: "Perch team on-site: staff orientation with Child Life, participant orientation and meet-and-greet for enrolled families", who: "Perch (on-site)", key: true },
  { when: "Following weeks", what: "Families enrolled and active on platform; ongoing 24/7 support available", who: "Perch" },
  { when: "Pilot close", what: "Post wellbeing assessments; aggregate data report shared with UCLA", who: "Perch" },
];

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
    <button
      type="button"
      onClick={async () => {
        if (await copyText(text)) {
          setCopied(true);
          setTimeout(() => setCopied(false), 2000);
        }
      }}
      className={`inline-flex min-h-11 items-center justify-center rounded-full border border-ink/20 px-5 text-sm transition-colors hover:bg-ink/5 ${className}`}
    >
      {copied ? "Copied ✓" : label}
    </button>
  );
}

function youTubeId(url: string) {
  const m = url.match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/);
  return m?.[1];
}

function UpdatesPage() {
  const [ready, setReady] = useState(false);
  const [unlocked, setUnlocked] = useState(false);
  useEffect(() => {
    setUnlocked(localStorage.getItem(STORAGE_KEY) === "1");
    setReady(true);
  }, []);
  if (!ready) return <div className="min-h-svh bg-linen" />;
  if (!unlocked) return <Gate onUnlock={() => setUnlocked(true)} />;
  return <Content />;
}

function Gate({ onUnlock }: { onUnlock: () => void }) {
  const [value, setValue] = useState("");
  const [error, setError] = useState(false);
  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (value.trim().toLowerCase() === PASSWORD) {
      localStorage.setItem(STORAGE_KEY, "1");
      onUnlock();
    } else setError(true);
  };
  return (
    <main className="flex min-h-svh items-center justify-center bg-linen px-6 text-ink">
      <form onSubmit={submit} className="updates-fade w-full max-w-sm text-center">
        <img src={logo.url} alt="Perch" className="mx-auto h-16 w-auto" />
        <p className="mt-8 font-serif text-xl leading-snug">This page is private. Please enter the password to continue.</p>
        <input
          type="password"
          value={value}
          onChange={(e) => { setValue(e.target.value); setError(false); }}
          aria-label="Password"
          autoComplete="current-password"
          className="mt-8 w-full rounded-full border border-ink/20 bg-background px-5 py-3 text-base outline-none focus:border-sage"
        />
        {error && <p className="mt-3 text-sm text-muted-foreground">That password didn’t match. Please try again.</p>}
        <button type="submit" className="mt-5 min-h-12 w-full rounded-full bg-ink px-6 text-base text-linen transition-opacity hover:opacity-90">Enter</button>
      </form>
    </main>
  );
}

function scrollToId(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function Section({ eyebrow, title, id, children }: { eyebrow: string; title?: string; id?: string; children: ReactNode }) {
  return (
    <section id={id} className="updates-fade scroll-mt-20 border-t border-ink/10 py-14 md:py-20">
      <p className="text-xs uppercase tracking-[0.2em] text-sage">{eyebrow}</p>
      {title && <h2 className="mt-3 font-serif text-3xl leading-tight md:text-4xl">{title}</h2>}
      <div className="mt-6">{children}</div>
    </section>
  );
}

const MENU = [
  { id: "latest", label: "What's happening" },
  { id: "why", label: "What we believe" },
  { id: "pilot", label: "The pilot" },
  { id: "plan", label: "Pilot plan" },
  { id: "timeline", label: "Timeline" },
  { id: "next-step", label: "Next step" },
  { id: "confirm", label: "Assessments" },
  { id: "share", label: "Share Perch" },
  { id: "team", label: "The team" },
];

function MenuNav() {
  return (
    <nav aria-label="Page sections" className="sticky top-0 z-30 -mx-6 mt-10 border-b border-ink/10 bg-linen/95 px-6 py-3 backdrop-blur-sm">
      <div className="flex gap-2 overflow-x-auto [&::-webkit-scrollbar]:hidden [scrollbar-width:none]">
        {MENU.map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => scrollToId(m.id)}
            className="whitespace-nowrap rounded-full border border-ink/20 bg-background px-4 py-2 text-sm transition-colors hover:bg-ink/5"
          >
            {m.label}
          </button>
        ))}
      </div>
    </nav>
  );
}

function Content() {
  const [emailOpen, setEmailOpen] = useState(false);
  const videoId = YOUTUBE_URL ? youTubeId(YOUTUBE_URL) : undefined;
  const callHref = SCHEDULING_LINK || `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Perch pilot — scheduling a call")}`;
  const mailto = `mailto:?subject=${encodeURIComponent(EMAIL_SUBJECT)}&body=${encodeURIComponent(emailBody())}`;

  return (
    <main className="min-h-svh bg-linen text-ink">
      <div className="mx-auto max-w-2xl px-6">
        <header className="updates-fade pb-14 pt-16 text-center md:pt-24">
          <img src={logo.url} alt="Perch" className="mx-auto h-16 w-auto md:h-20" />
          <h1 className="mt-8 font-serif text-4xl leading-tight md:text-5xl">Perch — Project Updates</h1>
          <p className="mt-3 font-serif text-xl text-muted-foreground">Giving caregivers a place to land</p>
        </header>

        <section className="updates-fade rounded-3xl bg-ink p-7 text-linen md:p-9">
          <p className="text-xs uppercase tracking-[0.2em] text-gold">The short version</p>
          <p className="mt-4 font-serif text-2xl leading-snug md:text-3xl">
            Perch is launching a free pilot for up to 20 families through the Chase Child Life Program at UCLA Mattel — and our team is on-site October 13–15.
          </p>
          <p className="mt-4 text-[0.95rem] leading-relaxed text-linen/75">
            Three things are worth knowing. Skim them here, then dive into whichever you'd like more detail on.
          </p>
          <ol className="mt-6">
            <li className="pt-0">
              <p className="font-serif text-lg leading-snug"><span className="mr-2 text-gold">1.</span>What's happening right now</p>
              <p className="mt-2 text-[0.95rem] leading-relaxed text-linen/75">A free pilot for up to 20 families through Child Life, with our team on-site October 13–15. Our one ask of you: a brief call this week.</p>
              <button type="button" onClick={() => scrollToId("latest")} className="mt-2 text-sm text-gold underline-offset-4 hover:underline">Dive in →</button>
            </li>
            <li className="border-t border-linen/15 pt-6 mt-6">
              <p className="font-serif text-lg leading-snug"><span className="mr-2 text-gold">2.</span>What we believe</p>
              <p className="mt-2 text-[0.95rem] leading-relaxed text-linen/75">Our core hypothesis: better supporting caregivers emotionally through a loved one's treatment can improve clinical outcomes — and the data backs it up.</p>
              <button type="button" onClick={() => scrollToId("why")} className="mt-2 text-sm text-gold underline-offset-4 hover:underline">Dive in →</button>
            </li>
            <li className="border-t border-linen/15 pt-6 mt-6">
              <p className="font-serif text-lg leading-snug"><span className="mr-2 text-gold">3.</span>What this pilot is</p>
              <p className="mt-2 text-[0.95rem] leading-relaxed text-linen/75">Meeting families to understand their needs, and exploring the effect of easy access to a guided meditation library created specifically for caregivers.</p>
              <button type="button" onClick={() => scrollToId("pilot")} className="mt-2 text-sm text-gold underline-offset-4 hover:underline">Dive in →</button>
            </li>
          </ol>
          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href={callHref}
              target={SCHEDULING_LINK ? "_blank" : undefined}
              rel="noreferrer"
              className="inline-flex min-h-12 items-center rounded-full bg-linen px-6 text-ink transition-opacity hover:opacity-90"
            >
              Schedule a call
            </a>
            <button
              type="button"
              onClick={() => scrollToId("latest")}
              className="inline-flex min-h-12 items-center rounded-full border border-linen/40 px-6 transition-colors hover:bg-linen/10"
            >
              Read the full update
            </button>
          </div>
        </section>

        <MenuNav />

        <Section id="latest" eyebrow="Latest update">
          <ol className="space-y-10">
            {UPDATES.map((u) => (
              <li key={u.date + u.title} className="border-l-2 border-gold pl-5">
                <time className="text-sm text-muted-foreground">{u.date}</time>
                <h2 className="mt-1 font-serif text-2xl leading-snug md:text-3xl">{u.title}</h2>
                <p className="mt-3 leading-relaxed">{u.body}</p>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="why" eyebrow="What we believe" title="Why we're doing this">
          <div className="space-y-4 leading-relaxed">
            <p className="font-serif text-2xl leading-snug md:text-[1.65rem]">Our core hypothesis: when caregivers of a loved one going through medical treatment are better supported in the emotional parts of their journey, clinical outcomes can improve.</p>
            <p>This is a belief, but it isn't a guess — it's grounded in data. The research is clear that when parents struggle emotionally, their children's quality of life suffers. Our website walks through that evidence in full; it's the clearest picture of what we're thinking and why we built Perch.</p>
            <p>Perch is the answer we're testing: a wellbeing platform for parents and caregivers of children receiving treatment for cancer and other serious diagnoses — a mobile app and a 24/7 phone line offering tools, content and emotional support for the long middle of complex medical care.</p>
          </div>
          <a href={MAIN_SITE_URL} className="mt-6 inline-block border-b border-sage pb-0.5 text-sage">See the evidence on our website →</a>
        </Section>

        <Section id="pilot" eyebrow="The pilot" title="What this pilot is">
          <p className="leading-relaxed">The pilot has two purposes — one about listening, one about learning:</p>
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            <div className="rounded-2xl bg-background p-6">
              <h3 className="font-serif text-xl">Meet families, understand their needs</h3>
              <p className="mt-3 text-[0.95rem] leading-relaxed">We want to sit with families and hear what the emotional side of caregiving actually looks like for them — and learn what would genuinely help. Before anything else, this pilot is about listening.</p>
            </div>
            <div className="rounded-2xl bg-background p-6">
              <h3 className="font-serif text-xl">Explore access to meditations built for caregivers</h3>
              <p className="mt-3 text-[0.95rem] leading-relaxed">At the heart of the app is a library of guided meditations created by Christina Lemberger, a National Board Certified Health & Wellness Coach, specifically to support caregivers of loved ones in treatment. We want to learn what happens when families simply have easy access to it.</p>
            </div>
          </div>
          <p className="mt-6 text-[0.95rem] leading-relaxed text-muted-foreground">Who's behind it: Christina and Elliott Lemberger — meet the whole team at the bottom of this page. Participation is voluntary and at no cost to families, and Perch does not access medical records or clinical data.</p>
        </Section>

        <Section id="plan" eyebrow="The pilot plan" title="Who does what">
          <div className="grid gap-5 md:grid-cols-2">
            <div className="rounded-2xl bg-background p-6">
              <h3 className="font-serif text-xl">What Perch provides</h3>
              <ul className="mt-4 space-y-3 text-[0.95rem] leading-relaxed">
                {["All program materials: app, postcards, brochures, presentation", "On-site presence for launch week (staff and family orientations)", "24/7 phone support for enrolled families", "Pre and post wellbeing assessments", "Aggregate data report and qualitative feedback summary at close"].map((t) => (
                  <li key={t} className="flex gap-3"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sage" />{t}</li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-gold/50 p-6">
              <h3 className="font-serif text-xl">What we ask of UCLA</h3>
              <ul className="mt-4 space-y-3 text-[0.95rem] leading-relaxed">
                {["Introduction to families who may wish to participate (up to 20)", "A brief staff orientation with the Child Life team", "A room for the participant orientation event", "Child Life team as a point of connection for enrolled families"].map((t) => (
                  <li key={t} className="flex gap-3"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />{t}</li>
                ))}
              </ul>
            </div>
          </div>
          <p className="mt-6 text-sm text-muted-foreground">Participation is voluntary for all families. Perch does not access medical records or clinical data.</p>
          <h3 className="mt-10 font-serif text-xl">What enrolled families receive</h3>
          <p className="mt-3 leading-relaxed">Families enrolled in the Perch pilot receive access to the full platform for the duration of the pilot, at no cost. This includes structured content designed for the emotional experience of caregiving, connection with other families in similar circumstances, and 24/7 phone support. Their participation involves completing a brief wellbeing assessment at the start and close of the pilot. All data is anonymized and reported in aggregate only.</p>
        </Section>

        <Section id="timeline" eyebrow="Timeline" title="The path to launch">
          <ol className="relative ml-2 border-l border-ink/15">
            {TIMELINE.map((s) => (
              <li key={s.when} className={`relative pb-10 pl-7 last:pb-0 ${s.key ? "-ml-px" : ""}`}>
                <span className={`absolute -left-[7px] top-1.5 h-3.5 w-3.5 rounded-full ${s.key ? "bg-gold ring-4 ring-gold/25" : "border border-ink/30 bg-linen"}`} />
                {s.key ? (
                  <div className="rounded-2xl bg-ink p-6 text-linen">
                    <p className="font-serif text-3xl md:text-4xl">{s.when}</p>
                    <p className="mt-3 leading-relaxed">{s.what}</p>
                    <p className="mt-3 text-xs uppercase tracking-[0.18em] text-gold">{s.who}</p>
                  </div>
                ) : (
                  <>
                    <p className="font-serif text-2xl">{s.when}</p>
                    <p className="mt-2 leading-relaxed">{s.what}</p>
                    <p className="mt-2 text-xs uppercase tracking-[0.18em] text-sage">{s.who}</p>
                  </>
                )}
              </li>
            ))}
          </ol>
        </Section>

        <Section id="next-step" eyebrow="What keeps us on track">
          <div className="rounded-2xl bg-sage p-7 text-linen md:p-9">
            <p className="font-serif text-2xl leading-snug md:text-3xl">A brief call this week to confirm logistics and identify the right Child Life contact to coordinate family introductions. Everything else is on us.</p>
            <a href={callHref} target={SCHEDULING_LINK ? "_blank" : undefined} rel="noreferrer" className="mt-7 inline-flex min-h-12 items-center rounded-full bg-linen px-7 text-ink transition-opacity hover:opacity-90">Schedule a call</a>
          </div>
        </Section>

        <Section id="confirm" eyebrow="One thing to confirm together">
          <p className="rounded-2xl border border-ink/10 p-6 text-[0.95rem] leading-relaxed text-muted-foreground"><span className="text-ink">Wellbeing assessments:</span> we’d like to confirm with you whether the brief pre and post assessments need any review at UCLA (such as IRB), or whether they can proceed as program evaluation. We’re happy to adapt them to whatever works best.</p>
        </Section>

        <Section id="share" eyebrow="Share Perch" title="Spread the word">
          <p className="leading-relaxed">Feel free to share Perch with anyone at the hospital who might be interested. Here’s everything you need.</p>
          <div className="mt-8 space-y-8">
            <div className="rounded-2xl bg-background p-6">
              <h3 className="font-serif text-xl">A short overview</h3>
              <p className="mt-3 text-[0.95rem] leading-relaxed">{OVERVIEW}</p>
              <CopyButton text={OVERVIEW} label="Copy" className="mt-5" />
            </div>
            <div className="rounded-2xl bg-background p-6">
              <h3 className="font-serif text-xl">Meet the founders</h3>
              <div className="mt-4 aspect-video overflow-hidden rounded-xl bg-ink/5">
                {videoId ? (
                  <iframe className="h-full w-full" src={`https://www.youtube-nocookie.com/embed/${videoId}`} title="Elliott and Christina introduce Perch" allow="accelerometer; encrypted-media; picture-in-picture" allowFullScreen />
                ) : (
                  <div className="flex h-full flex-col items-center justify-center text-center">
                    <img src={logo.url} alt="" className="h-10 w-auto opacity-60" />
                    <p className="mt-3 font-serif text-lg text-muted-foreground">Video coming soon</p>
                  </div>
                )}
              </div>
              {YOUTUBE_URL && <CopyButton text={YOUTUBE_URL} label="Copy video link" className="mt-5" />}
            </div>
            <div className="rounded-2xl bg-background p-6">
              <h3 className="font-serif text-xl">A ready-to-send email</h3>
              <p className="mt-2 text-[0.95rem] text-muted-foreground">A short introduction you can send to colleagues.</p>
              <button type="button" onClick={() => setEmailOpen(true)} className="mt-5 inline-flex min-h-11 items-center rounded-full bg-ink px-6 text-sm text-linen">View email draft</button>
            </div>
          </div>
        </Section>

        <Section id="team" eyebrow="The team">
          <div className="space-y-10">
            {[
              { name: "Christina Lemberger", photo: PHOTOS.christina, bio: "National Board Certified Health & Wellness Coach and former Vice President at a publicly held international investment company. Founded Perch after her mother’s diagnosis with early-onset dementia." },
              { name: "Elliott Lemberger", photo: PHOTOS.elliott, bio: "Former head of design at Tesla. Stanford d.school lecturer. Named inventor on 100+ patents. Will be on-site at UCLA Mattel for the pilot launch." },
            ].map((p) => (
              <div key={p.name} className="flex gap-5">
                {p.photo ? (
                  <img src={p.photo} alt={p.name} loading="lazy" className="h-20 w-20 shrink-0 rounded-full object-cover" />
                ) : (
                  <span className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-sage font-serif text-2xl text-linen">{p.name[0]}</span>
                )}
                <div>
                  <h3 className="font-serif text-2xl">{p.name}</h3>
                  <p className="mt-2 text-[0.95rem] leading-relaxed">{p.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </Section>

        <footer className="border-t border-ink/10 py-14 text-center text-sm text-muted-foreground">
          <a href={`mailto:${CONTACT_EMAIL}`} className="text-ink underline-offset-4 hover:underline">{CONTACT_EMAIL}</a>
          <p className="mt-4 font-serif text-lg text-ink">Giving caregivers a place to land</p>
          <p className="mt-2">Perch — Confidential · October 2026</p>
        </footer>
      </div>

      {emailOpen && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-ink/50 md:items-center" onClick={() => setEmailOpen(false)} role="dialog" aria-modal="true" aria-label="Email draft">
          <div className="updates-sheet max-h-[90svh] w-full max-w-xl overflow-y-auto rounded-t-3xl bg-linen p-6 md:rounded-3xl md:p-8" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-start justify-between gap-4">
              <p className="text-xs uppercase tracking-[0.2em] text-sage">Email draft</p>
              <button type="button" onClick={() => setEmailOpen(false)} className="-mr-2 -mt-2 p-2 text-xl leading-none" aria-label="Close">×</button>
            </div>
            <p className="mt-4 text-sm text-muted-foreground">Subject</p>
            <p className="font-serif text-xl">{EMAIL_SUBJECT}</p>
            <p className="mt-5 whitespace-pre-wrap rounded-2xl bg-background p-5 text-[0.95rem] leading-relaxed">{emailBody()}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <CopyButton text={`Subject: ${EMAIL_SUBJECT}\n\n${emailBody()}`} label="Copy email" />
              <a href={mailto} className="inline-flex min-h-11 items-center rounded-full bg-ink px-5 text-sm text-linen">Open in email app</a>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
