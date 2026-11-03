import { useState, type FormEvent } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { submitFamilyInterest } from "@/lib/families.functions";
import logo from "@/assets/perch-logo.png.asset.json";

const TITLE = "Perch – We want to hear from you";
const DESCRIPTION = "Caring for a child through serious illness is heavy. Share your experience in a short, voluntary conversation and help shape Perch.";

export const Route = createFileRoute("/families")({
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
  component: FamiliesPage,
});

const BUILDING = [
  "Structured relaxation and stress reduction practices, grounded in evidence-informed approaches",
  "Practical resources to reduce the weight of information overload",
  "Curated guidance to help caregivers navigate their child’s care",
  "Ongoing support as needs evolve, available at your own pace",
];

function SectionLabel({ children }: { children: string }) {
  return <h2 className="border-b border-hairline pb-3 text-xs font-semibold uppercase tracking-[0.14em] text-sage-text">{children}</h2>;
}

function Choice({ name, label, options }: { name: string; label: string; options: string[] }) {
  return (
    <fieldset>
      <legend className="mb-2 text-sm font-medium text-paper">{label} <span className="text-paper/70" aria-hidden>*</span></legend>
      <div className="flex flex-wrap gap-2">
        {options.map((o, i) => (
          <label key={o} className="cursor-pointer">
            <input type="radio" name={name} value={o} required={i === 0} className="peer sr-only" />
            <span className="inline-block rounded-full border border-paper/60 bg-paper/10 px-5 py-2.5 text-sm text-paper transition-colors peer-checked:border-paper peer-checked:bg-paper peer-checked:text-sage-solid peer-focus-visible:ring-2 peer-focus-visible:ring-paper/70">{o}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

function FamiliesPage() {
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");
  const [hasPhone, setHasPhone] = useState(false);

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (sending) return;
    const form = event.currentTarget;
    const f = new FormData(form);
    setError("");
    setSending(true);
    try {
      const phone = String(f.get("phone") || "").trim();
      await submitFamilyInterest({ data: {
        name: String(f.get("name") || ""),
        email: String(f.get("email") || ""),
        ...(phone ? { phone, preferredMethod: String(f.get("preferredMethod")) as "Email" | "Phone", preferredTime: String(f.get("preferredTime")) as "Morning" | "Afternoon" | "Evening" } : {}),
      } });
      form.reset();
      setHasPhone(false);
      setDone(true);
    } catch {
      setError("We couldn't send your details. Please check them and try again.");
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="min-h-dvh bg-paper text-body">
      <div className="h-1 bg-sage" />
      <main className="mx-auto max-w-[560px] px-6 pb-12 text-[1.0625rem] md:max-w-[700px]">
        <header className="border-b border-hairline py-8 text-center">
          <Link to="/" aria-label="Perch home">
            <img src={logo.url} alt="Perch" className="mx-auto block h-auto w-[min(44vw,190px)]" />
          </Link>
          <p className="mt-2.5 whitespace-nowrap font-serif text-[0.8125rem] italic leading-snug text-sage-deep/65">Giving caregivers a place to land</p>
        </header>

        <section className="pt-10">
          <h1 className="font-serif text-[clamp(1.5rem,6.5vw,2.25rem)] font-normal leading-tight text-ink md:text-[2.5rem]">You’re carrying a lot right now.</h1>
          <p className="mt-6 text-lg leading-[1.75]">
            When a child is diagnosed with a serious illness, the focus rightfully turns to treatment and care. But caring for a child through serious illness takes an enormous toll on the whole family. Your emotional wellbeing matters, too, and it is not a luxury. Research shows that nearly one in four caregivers of children with serious illness experience clinically significant distress.<sup className="text-[0.6em]">1</sup> Studies also show that when caregivers receive support, children do better.
          </p>
          <p className="mt-4 text-xs leading-relaxed text-muted-foreground"><sup>1</sup> Kazak et al., <em>Journal of Clinical Oncology</em>, 2005.</p>
        </section>

        <section className="mt-10 rounded-2xl bg-sage px-6 py-7 text-paper">
          <h2 className="font-serif text-[1.625rem] font-normal leading-snug text-paper">We want to hear from you.</h2>
          <p className="mt-4 text-lg leading-relaxed">Perch is a wellness resource being built for caregivers. Before we build anything, we want to understand what life is actually like for families like yours. Your experience is the foundation of what we create.</p>
        </section>

        <section className="mt-10">
          <SectionLabel>What we are building</SectionLabel>
          <ul className="mt-5 space-y-3">
            {BUILDING.map((item) => (
              <li key={item} className="flex gap-3 leading-relaxed"><span className="mt-[0.7em] size-1.5 shrink-0 rounded-full bg-sage" aria-hidden /><span>{item}</span></li>
            ))}
          </ul>
        </section>

        <section className="mt-10">
          <SectionLabel>What we are asking of you</SectionLabel>
          <p className="mt-5 border-b border-hairline pb-5 leading-relaxed">A 20 to 30 minute conversation with a Perch co-founder. We want to hear what your experience has been like: what is hard, what helps and what you wish existed.</p>
          <p className="mt-5 text-base leading-relaxed text-muted-foreground">No preparation needed. No commitment beyond the conversation. It is free and completely voluntary.</p>
        </section>

        <section className="mt-10 border-l-4 border-l-sage bg-linen px-6 py-7">
          <SectionLabel>Help us build it</SectionLabel>
          <p className="mt-5 leading-relaxed">Perch is being built with caregivers, not just for them. Your experience, in your own words, is what shapes it. You do not need to have any answers. We just want to hear what your life is actually like. Everything you share is private and confidential and will never be used without your consent.</p>
        </section>

        <section className="mt-12 bg-sage-solid px-6 py-8" aria-labelledby="talk-heading">
          <h2 id="talk-heading" className="font-serif text-3xl font-normal leading-tight text-paper">Would you be willing to talk with us?</h2>
          <p className="mt-3 leading-relaxed text-paper/90">Reach out and we’ll follow up within a few days to find a time that works for you.</p>
          <form onSubmit={onSubmit} className="mt-8 space-y-5">
            <div>
              <label htmlFor="fam-name" className="mb-2 block text-sm font-medium text-paper">Name</label>
              <Input id="fam-name" name="name" autoComplete="name" required maxLength={120} className="h-12 rounded-none border-sage-deep/30 bg-linen px-4 text-base text-ink caret-sage-deep placeholder:text-ink/40 focus-visible:ring-linen/70" />
            </div>
            <div>
              <label htmlFor="fam-email" className="mb-2 block text-sm font-medium text-paper">Email</label>
              <Input id="fam-email" name="email" type="email" autoComplete="email" required maxLength={254} className="h-12 rounded-none border-sage-deep/30 bg-linen px-4 text-base text-ink caret-sage-deep placeholder:text-ink/40 focus-visible:ring-linen/70" />
            </div>
            <div>
              <label htmlFor="fam-phone" className="mb-2 block text-sm font-medium text-paper">Phone <span className="font-normal text-paper/70">(optional)</span></label>
              <Input
                id="fam-phone"
                name="phone"
                type="tel"
                autoComplete="tel"
                maxLength={40}
                pattern="[0-9\s+\(\)\.\-]*"
                title="Numbers only, please"
                onChange={(e) => {
                  e.target.setCustomValidity(/^[0-9+().\-\s]*$/.test(e.target.value) ? "" : "Please enter a valid phone number (numbers only)");
                  setHasPhone(e.target.value.trim().length > 0);
                }}
                className="h-12 rounded-none border-sage-deep/30 bg-linen px-4 text-base text-ink caret-sage-deep placeholder:text-ink/40 focus-visible:ring-linen/70"
              />
            </div>
            {hasPhone && (
              <>
                <Choice name="preferredMethod" label="Preferred method of contact" options={["Email", "Phone"]} />
                <Choice name="preferredTime" label="Preferred time of contact" options={["Morning", "Afternoon", "Evening"]} />
              </>
            )}
            {error && <p role="alert" className="text-sm text-paper">{error}</p>}
            <Button type="submit" disabled={sending} className="h-13 w-full rounded-full bg-paper py-4 font-serif text-lg text-sage-solid hover:bg-linen">
              {sending ? "Sending…" : "Send to the Perch team"}
            </Button>
          </form>
        </section>

        <footer className="mt-6 border-t border-hairline pt-5 text-xs text-muted-foreground">
          <p className="text-center"><span className="block font-serif text-2xl italic text-sage-deep">Giving caregivers a place to land.</span><a href="https://my-perch.com" className="mt-2 inline-block text-sm text-sage-deep underline decoration-sage-deep/30 underline-offset-4 hover:decoration-sage-deep/60">www.my-perch.com</a></p>
        </footer>
      </main>

      <Dialog open={done} onOpenChange={setDone}>
        <DialogContent className="max-w-md rounded-none border-0 bg-paper px-8 py-10 text-center text-body">
          <DialogTitle className="font-serif text-4xl font-normal">Thank you.</DialogTitle>
          <DialogDescription className="mt-2 text-base leading-relaxed text-body">
            We'll reach out soon. Thank you so much for taking the time to help us develop Perch.
          </DialogDescription>
          <Button asChild className="mt-6 h-12 rounded-full bg-sage-deep px-8 text-paper hover:bg-sage-panel">
            <Link to="/">Learn more about Perch</Link>
          </Button>
        </DialogContent>
      </Dialog>
    </div>
  );
}
