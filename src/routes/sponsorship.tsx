import { createFileRoute, Link, useRouter } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BriefingPasswordGate } from "@/components/BriefingPasswordGate";
import { getSponsorship } from "@/lib/updates.functions";
import logo from "@/assets/perch-logo.png.asset.json";

export const Route = createFileRoute("/sponsorship")({
  head: () => ({ meta: [
    { title: "Perch — Private Sponsorship Opportunities" },
    { name: "description", content: "A private sponsorship document from Perch." },
    { name: "robots", content: "noindex, nofollow" },
    { property: "og:title", content: "Perch — Private Sponsorship Opportunities" },
    { property: "og:description", content: "A private sponsorship document from Perch." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  loader: () => getSponsorship(),
  component: SponsorshipPage,
});

function BackToPilot() {
  return <Button asChild variant="ghost" className="text-sage-deep hover:bg-sage-soft"><Link to="/pilot"><ArrowLeft />Back to pilot</Link></Button>;
}

function SponsorshipPage() {
  const d = Route.useLoaderData();
  const router = useRouter();
  if (!d) return <BriefingPasswordGate documentLabel="sponsorship document" onUnlock={() => router.invalidate()} backLink={<BackToPilot />} />;
  return <main className="min-h-svh bg-linen text-ink">
    <div className="mx-auto max-w-5xl px-5 sm:px-8 lg:px-12">
      <header className="flex items-center justify-between gap-3 border-b border-ink/15 py-6"><img src={logo.url} alt="Perch" className="h-12 w-auto" /><BackToPilot /></header>
      <article className="pb-10 text-base leading-relaxed">
        <div className="py-10 md:py-14">
          <p className="text-xs font-medium text-sage-deep">{d.institution}</p>
          <h1 className="mt-4 max-w-2xl font-serif text-4xl leading-tight md:text-5xl">{d.title}</h1>
          <p className="mt-6 max-w-3xl text-muted-foreground">{d.intro}</p>
          <p className="mt-6 max-w-3xl border-l-2 border-gold pl-5">{d.approach}</p>
        </div>
        {d.groups.map((group, index) => <section key={group.title} aria-labelledby={`group-${index}`} className="border-t border-ink/15 py-10">
          <p className="text-xs text-sage-deep">{String(index + 1).padStart(2, "0")}</p>
          <h2 id={`group-${index}`} className="mt-2 font-serif text-3xl">{group.title}</h2>
          <div className="mt-7 grid gap-5 md:grid-cols-2">{group.items.map(item => <div key={item.title} className="flex min-w-0 flex-col rounded-sm border border-sage/30 bg-card p-5 sm:p-6">
            <p className="text-xs font-medium text-sage-deep">{item.category}</p>
            <h3 className="mt-3 font-serif text-2xl leading-tight">{item.title}{item.note && <sup className="ml-1 text-xs"><a href={`#note-${item.note}`} aria-label={`Read note ${item.note}`} className="text-sage-deep underline underline-offset-4">{item.note}</a></sup>}</h3>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{item.description}</p>
            <div className="mt-auto pt-6"><p className="font-serif text-2xl text-sage-deep">{item.amount}</p><p className="mt-2 text-xs leading-relaxed text-muted-foreground">{item.terms}</p></div>
          </div>)}</div>
        </section>)}
        <section aria-labelledby="notes-heading" className="border-t border-ink/15 py-10">
          <h2 id="notes-heading" className="font-serif text-3xl">Notes</h2>
          <ol className="mt-6 space-y-5">{d.notes.map((note, i) => <li key={note} id={`note-${i + 1}`} className="flex scroll-mt-6 gap-4 text-sm"><span className="text-sage-deep">{i + 1}.</span><p>{note}</p></li>)}</ol>
          <p className="mt-6 border-l-2 border-gold pl-4 text-sm text-muted-foreground">{d.privacy}</p>
        </section>
        <section aria-labelledby="contact-heading" className="border-t border-ink/15 py-8"><h2 id="contact-heading" className="font-serif text-2xl">Contact</h2><p className="mt-4">{d.contact}</p><Button asChild variant="link" className="h-auto px-0 py-2 text-base text-sage-deep"><a href={`mailto:${d.email}`}>{d.email}<ArrowUpRight /></a></Button></section>
        <footer className="flex flex-wrap items-center justify-between gap-5 border-t border-ink/15 pt-7"><div><p className="font-serif text-xl text-sage-deep">{d.tagline}</p><p className="mt-3 text-xs text-muted-foreground">{d.footer}</p></div><BackToPilot /></footer>
      </article>
    </div>
  </main>;
}