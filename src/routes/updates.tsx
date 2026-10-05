import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { createFileRoute } from "@tanstack/react-router";
import logo from "@/assets/perch-logo.png.asset.json";
import christinaPhoto from "@/assets/christina.jpg.asset.json";
import elliottPhoto from "@/assets/elliott.jpg.asset.json";
import meditation from "@/assets/releasing-guilt.mp3.asset.json";

/* ───────────── Easy-to-update settings ───────────── */
const MAIN_SITE_URL = "https://my-perch.com";
const CONTACT_EMAIL = "elliottlemberger@gmail.com";
const YOUTUBE_URL = ""; // unlisted YouTube link; shows “Video coming soon” when empty
const PHOTOS = { christina: christinaPhoto.url, elliott: elliottPhoto.url };
const PASSWORD = "harmony";
const STORAGE_KEY = "perch-updates-access";

/* ───────────── Update log (newest first — add a new block on top) ───────────── */
const UPDATES: { date: string; title: string; body: string }[] = [
  {
    date: "October 2, 2026",
    title: "UCLA Mattel pilot: plan and next steps",
    body: "The Perch team is preparing for staff and family orientations at UCLA Mattel on October 13–15. A call with Kelli this week will confirm whether the schedule works or needs to change.",
  },
];

const OVERVIEW =
  "Dear [colleague],\n\nI wanted to share Perch, a company we’ll be working with to support the emotional side of caregiving through a mobile app and support line. Their free pilot with up to 20 families through the Chase Child Life Program won’t access medical records or clinical data.\n\nThe team will be on-site October 13–15 for staff and family orientations. Please join us for a brunch catered by Perch on October 14 at 10:00 AM to meet a founder and learn how they hope to support our families.\n\nKelli";

const EMAIL_SUBJECT = "Introducing Perch, a pilot for our families";
const emailBody = () => `Dear [colleague],

I wanted to tell you about Perch, a company we’ll be working with through the Chase Child Life Program. Perch is a wellbeing platform for parents and caregivers of children in treatment, offered through a mobile app and support line. It supports the emotional side of caregiving.

The Perch team is running a pilot with up to 20 families, at no cost to families. They hope to learn more about families’ needs and assess the impact of easy access to guided meditations created specifically for caregivers. Perch does not access medical records or clinical data.

They will be on-site October 13–15 for staff and family orientations. We’ll be holding a brunch catered by Perch on October 14 at 10:00 AM. Please come by to meet a founder and learn how Perch hopes to support the work we do for our families.

You can learn more here: ${MAIN_SITE_URL}${YOUTUBE_URL ? `\n\nA short video from the founders: ${YOUTUBE_URL}` : ""}

If you know a family who might benefit, please let me know.

Best,
Kelli`;

const TIMELINE = [
  { when: "This week", what: "Share a time for a call; confirm or adjust the October 13–15 schedule and identify the Child Life point of contact", who: "Kelli: call availability · Kelli + Perch: logistics" },
  { when: "October 13–15", what: "Staff orientation with Child Life; participant orientation and meet-and-greet for enrolled families", who: "Perch: on-site delivery · Child Life: introductions and space", key: true },
  { when: "Following weeks", what: "Families enrolled and active on the platform; ongoing 24/7 support available", who: "Perch: support" },
  { when: "Pilot close", what: "Post wellbeing assessments; aggregate data report shared with UCLA", who: "Perch: assessments and reporting" },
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
          className="mt-8 w-full rounded-sm border border-ink/20 bg-background px-5 py-3 text-base outline-none focus:border-sage"
        />
        {error && <p className="mt-3 text-sm text-muted-foreground">That password didn’t match. Please try again.</p>}
        <Button type="submit" className="mt-5 min-h-12 w-full rounded-sm bg-ink px-6 text-base text-linen hover:bg-ink/90">Enter</Button>
      </form>
    </main>
  );
}

function AssignmentBadges({ assignments }: { assignments: string }) {
  return <div className="mt-3 flex flex-wrap gap-2">{assignments.split(" · ").flatMap((assignment) => {
    const [names = "", task] = assignment.split(": ");
    return names.split(" + ").map((name) => {
      const label = name === "Perch" ? "Perch team" : name === "Child Life" ? "UCLA Child Life" : name;
      const color = label === "Kelli" ? "bg-assignee-kelli" : label === "Perch team" ? "bg-assignee-perch" : "bg-assignee-child-life";
      return <span key={`${label}-${task}`} className={`inline-flex max-w-full flex-wrap items-center gap-x-1 rounded-sm px-3 py-1.5 text-xs leading-relaxed text-ink ${color}`}><strong>{label}</strong>{task && <span>· {task}</span>}</span>;
    });
  })}</div>;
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
          {owner && <AssignmentBadges assignments={owner} />}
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

function Content() {
  const [emailOpen, setEmailOpen] = useState(false);
  const videoId = YOUTUBE_URL ? youTubeId(YOUTUBE_URL) : undefined;
  const mailto = `mailto:?subject=${encodeURIComponent(EMAIL_SUBJECT)}&body=${encodeURIComponent(emailBody())}`;

  return (
    <main className="min-h-svh bg-linen text-ink">
      <div className="mx-auto max-w-3xl px-6 md:px-10">
        <header className="updates-fade border-b border-ink/15 pb-8 pt-10 md:pb-10 md:pt-16">
          <img src={logo.url} alt="Perch" className="h-14 w-auto md:h-16" />
          <p className="mt-8 text-xs font-semibold uppercase tracking-widest text-sage-deep">UCLA Mattel · Pilot update · October 2, 2026</p>
          <h1 className="mt-3 font-serif text-4xl leading-tight md:text-5xl">Preparing for October 13–15</h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">A free pilot for up to 20 families through the Chase Child Life Program. The Perch team plans to be on-site for staff and family orientations.</p>
        </header>

        <section aria-labelledby="action-title" className="updates-fade border-b border-ink/15 py-8 md:py-10">
          <div className="border-l-[3px] border-gold bg-sage-soft px-5 py-5 md:px-7 md:py-6">
            <p className="text-xs font-semibold uppercase tracking-widest text-sage-deep">Action needed · This week</p>
            <AssignmentBadges assignments="Kelli: To do · Kelli: Share call availability" />
            <h2 id="action-title" className="mt-3 font-serif text-2xl leading-tight md:text-3xl">Please share a time for a call this week.</h2>
            <p className="mt-2 max-w-2xl leading-relaxed">We’ll confirm whether October 13–15 works or if the schedule needs to change, and coordinate the Child Life contact and launch logistics.</p>
          </div>
        </section>

        <div className="updates-fade pb-16 md:pb-24">
          <section aria-labelledby="essentials-title" className="pt-10 md:pt-14">
            <p className="text-xs font-semibold uppercase tracking-widest text-sage-deep">01 / Overview</p>
            <h2 id="essentials-title" className="mt-2 mb-6 font-serif text-3xl md:text-4xl">The essentials</h2>
            <Accordion id="latest" number="01" title="What’s happening now" summary="A free pilot for up to 20 families through Child Life. Perch plans to visit UCLA Mattel October 13–15." owner="Kelli: call availability · Perch: launch preparation">
              <div className="space-y-5">
                {UPDATES.map((u) => <div key={u.date + u.title}><time className="text-xs uppercase tracking-widest text-sage-deep">{u.date}</time><h4 className="mt-2 font-serif text-xl">{u.title}</h4><p className="mt-2">{u.body}</p></div>)}
              </div>
            </Accordion>
            <Accordion id="why" number="02" title="What we believe" summary="Our hypothesis: better emotional support for caregivers through a loved one’s treatment may improve clinical outcomes.">
              <div className="space-y-4">
                <p>The research linking parents’ emotional wellbeing with their children’s quality of life grounds this hypothesis. Our website presents the evidence behind Perch.</p>
                <p>Perch is a wellbeing platform for parents and caregivers of children receiving treatment for cancer and other serious diagnoses. Its app and 24/7 phone line offer tools, content, and emotional support through the long middle of complex medical care.</p>
                <a href={MAIN_SITE_URL} target="_blank" rel="noopener noreferrer" className="inline-block border-b border-sage-deep pb-0.5 text-sage-deep">Read the evidence on our website ↗</a>
              </div>
            </Accordion>
            <Accordion id="pilot" number="03" title="What this pilot is" summary="Two aims: understand families’ needs and assess the impact of easy access to guided meditations made for caregivers." owner="Perch: family conversations and impact assessment">
              <div className="space-y-5">
                <div><h4 className="font-serif text-xl">Listen to families</h4><p className="mt-2">Meet families to understand the emotional experience of caregiving and what would genuinely help.</p></div>
                <div><h4 className="font-serif text-xl">Assess the impact of caregiver meditations</h4><p className="mt-2">The app offers easy access to an existing library of guided meditations created by Christina Lemberger, a National Board Certified Health & Wellness Coach, specifically for caregivers of loved ones in treatment. The pilot will assess how access to this library affects caregivers’ emotional wellbeing.</p></div>
                <div className="border-t border-ink/10 pt-5"><h4 className="font-serif text-xl">Releasing Guilt</h4><p className="mt-1 text-sm text-muted-foreground">Sample meditation from the Perch program · Christina Lemberger</p><audio controls preload="none" aria-label="Releasing Guilt sample meditation" className="mt-4 block h-14 w-full" src={meditation.url}>Your browser does not support audio playback.</audio></div>
                <p>Participation is voluntary and at no cost to families. Perch does not access medical records or clinical data.</p>
              </div>
            </Accordion>
          </section>

          <section aria-labelledby="details-title" className="pt-12 md:pt-16">
            <p className="text-xs font-semibold uppercase tracking-widest text-sage-deep">02 / Coordination</p>
            <h2 id="details-title" className="mt-2 mb-6 font-serif text-3xl md:text-4xl">Working details</h2>
            <Accordion id="plan" title="Pilot plan" summary="Perch provides the platform, materials, on-site orientation, support, and reporting. Child Life connects interested families and helps coordinate launch." owner="Perch: program delivery · UCLA Child Life: introductions and logistics">
              <div className="grid gap-7 md:grid-cols-2">
                <div><h4 className="font-serif text-xl">Perch provides</h4><ul className="mt-3 list-disc space-y-2 pl-5"><li>App, postcards, brochures, and presentation materials</li><li>On-site staff and family orientations</li><li>24/7 phone support for enrolled families</li><li>Pre and post wellbeing assessments</li><li>Aggregate data report and qualitative feedback summary</li></ul></div>
                <div><h4 className="font-serif text-xl">UCLA Child Life provides</h4><ul className="mt-3 list-disc space-y-2 pl-5"><li>Introductions to families who may wish to participate (up to 20)</li><li>A brief staff orientation with the Child Life team</li><li>Space for the participant orientation</li><li>A point of connection for enrolled families</li></ul></div>
              </div>
              <div className="mt-6 border-t border-ink/10 pt-5"><h4 className="font-serif text-xl">Families receive</h4><p className="mt-2">Full platform access during the pilot, including structured caregiving content, connection with other families, and 24/7 phone support. Families complete brief wellbeing assessments at the start and close. Data is anonymized and reported only in aggregate.</p></div>
            </Accordion>
            <Accordion id="timeline" title="Timeline" summary="A call this week, on-site orientations October 13–15, ongoing family support, and a closing report." owner="Kelli + Perch: this week · Perch: launch and follow-through">
              <ol className="divide-y divide-ink/10 border-y border-ink/10">
                  {TIMELINE.map((s) => <li key={s.when} className="grid gap-2 py-4 md:grid-cols-[8.5rem_1fr]"><span className="font-serif text-xl text-sage-deep">{s.when}</span><div><p>{s.what}</p><AssignmentBadges assignments={s.who} /></div></li>)}
              </ol>
            </Accordion>
            <Accordion id="confirm" title="Assessments" summary="Confirm whether the brief pre and post wellbeing assessments require UCLA review or can proceed as program evaluation." owner="Kelli + Perch: confirm together">
              <p>We can adapt the assessments to the appropriate UCLA process, including IRB review if needed. Perch will administer them and share anonymized, aggregate results at the close of the pilot.</p>
            </Accordion>
            <Accordion id="share" title="Share Perch" summary="A short message, founder video, and ready-to-send email for colleagues." owner="Kelli: share where useful · Perch: supply materials">
              <div className="space-y-8">
                <div><h4 className="font-serif text-xl">Short message</h4><p className="mt-2 whitespace-pre-wrap">{OVERVIEW}</p><CopyButton text={OVERVIEW} label="Copy message" className="mt-4" /></div>
                <div className="border-t border-ink/10 pt-6"><h4 className="font-serif text-xl">Meet the founders</h4><div className="mt-4 aspect-video overflow-hidden bg-ink/5">{videoId ? <iframe className="h-full w-full" src={`https://www.youtube-nocookie.com/embed/${videoId}`} title="Elliott and Christina introduce Perch" allow="accelerometer; encrypted-media; picture-in-picture" allowFullScreen /> : <div className="flex h-full flex-col items-center justify-center text-center"><img src={logo.url} alt="" className="h-10 w-auto opacity-60" /><p className="mt-3 font-serif text-lg text-muted-foreground">Video coming soon</p></div>}</div>{YOUTUBE_URL && <CopyButton text={YOUTUBE_URL} label="Copy video link" className="mt-4" />}</div>
                <div className="border-t border-ink/10 pt-6"><h4 className="font-serif text-xl">Email draft</h4><p className="mt-2 text-muted-foreground">An introduction for colleagues.</p><Button type="button" onClick={() => setEmailOpen(true)} className="mt-4 h-11 rounded-sm bg-ink px-5 text-linen hover:bg-ink/90">View email draft</Button></div>
              </div>
            </Accordion>
            <Accordion id="team" expanded title="The team" summary="Christina and Elliott Lemberger are leading the pilot. Elliott will be on-site for launch." owner="Perch: Christina and Elliott Lemberger">
              <div className="space-y-7">
                {[
                  { name: "Christina Lemberger", photo: PHOTOS.christina, bio: "National Board Certified Health & Wellness Coach and former Vice President at a publicly held international investment company. Founded Perch after her mother’s diagnosis with early-onset dementia." },
                  { name: "Elliott Lemberger", photo: PHOTOS.elliott, bio: "Former head of design at Tesla. Stanford d.school lecturer. Named inventor on 100+ patents. Will be on-site at UCLA Mattel for the pilot launch." },
                ].map((p) => <div key={p.name} className="flex items-start gap-4"><img src={p.photo} alt={p.name} loading="lazy" className="h-16 w-16 shrink-0 rounded-full object-cover" /><div><h4 className="font-serif text-xl">{p.name}</h4><p className="mt-1">{p.bio}</p></div></div>)}
              </div>
            </Accordion>
          </section>
        </div>

        <footer className="border-t border-ink/15 py-10 text-sm text-muted-foreground">
          <a href={`mailto:${CONTACT_EMAIL}`} className="text-ink underline underline-offset-4">{CONTACT_EMAIL}</a>
          <p className="mt-3">Perch · Confidential · October 2026</p>
        </footer>
      </div>

      {emailOpen && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-ink/50 md:items-center" onClick={() => setEmailOpen(false)} role="dialog" aria-modal="true" aria-label="Email draft">
          <div className="updates-sheet max-h-[90svh] w-full max-w-xl overflow-y-auto rounded-t-3xl bg-linen p-6 md:rounded-3xl md:p-8" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-start justify-between gap-4">
              <p className="text-xs uppercase tracking-[0.2em] text-sage">Email draft</p>
              <Button type="button" variant="ghost" onClick={() => setEmailOpen(false)} className="-mr-2 -mt-2 h-10 w-10 rounded-sm p-2 text-xl leading-none" aria-label="Close">×</Button>
            </div>
            <p className="mt-4 text-sm text-muted-foreground">Subject</p>
            <p className="font-serif text-xl">{EMAIL_SUBJECT}</p>
            <p className="mt-5 whitespace-pre-wrap rounded-sm bg-background p-5 text-[0.95rem] leading-relaxed">{emailBody()}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <CopyButton text={`Subject: ${EMAIL_SUBJECT}\n\n${emailBody()}`} label="Copy email" />
              <a href={mailto} className="inline-flex min-h-11 items-center rounded-sm bg-ink px-5 text-sm text-linen">Open in email app</a>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
