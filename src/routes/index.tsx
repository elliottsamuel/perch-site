import { createFileRoute } from "@tanstack/react-router";
import { Journey } from "@/components/Journey";
import logo from "@/assets/perch-logo.png.asset.json";
import christina from "@/assets/christina.jpg.asset.json";
import elliott from "@/assets/elliott.jpg.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Perch — Supporting the emotional journey of healing" },
      {
        name: "description",
        content:
          "Perch is evidence-informed software supporting the emotional journey of healing, starting with caretakers.",
      },
      {
        property: "og:title",
        content: "Perch — Supporting the emotional journey of healing",
      },
      {
        property: "og:description",
        content:
          "Evidence-informed software supporting the emotional journey of healing, starting with caretakers.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const team = [
  {
    name: "Christina Cha Lemberger",
    photo: christina.url,
    bio: "National Board Certified Health & Wellness Coach and former corporate communications executive. Came up with the idea behind Perch while caring for her mother through early-onset dementia.",
  },
  {
    name: "Elliott Lemberger",
    photo: elliott.url,
    bio: "Former head of design at Tesla. Stanford d.school lecturer. Named inventor on 100+ patents.",
  },
];

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="fixed inset-x-0 top-0 z-40 border-b border-border/60 bg-background/85 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <img src={logo.url} alt="Perch" className="h-6 w-auto md:h-7" />
          <a
            href="#contact"
            className="label-eyebrow transition-colors hover:text-sage"
          >
            Get in touch
          </a>
        </div>
      </header>

      <main className="pt-16">
        {/* Intro */}
        <section className="flex min-h-[86svh] items-center px-8 md:px-24">
          <div className="max-w-3xl">
            <p className="label-eyebrow">Perch</p>
            <h1 className="mt-6 text-4xl leading-[1.1] md:text-6xl">
              Evidence-informed software supporting the emotional journey of
              healing.
            </h1>
            <p className="mt-8 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
              Starting with caretakers. What follows is one family's journey
              through a child's long-term medical care.
            </p>
            <p className="label-eyebrow mt-16 block">Scroll to begin</p>
          </div>
        </section>

        <Journey />

        {/* Evidence */}
        <section className="border-y border-border bg-card px-8 py-32 md:px-24 md:py-44">
          <p className="max-w-3xl font-serif text-2xl leading-snug md:text-4xl">
            Research links parents' emotional wellbeing to their child's quality
            of life. Perch is built on that link.
          </p>
        </section>

        {/* Where we are */}
        <section className="px-8 py-28 md:px-24 md:py-36">
          <div className="grid max-w-5xl gap-10 md:grid-cols-[14rem_1fr]">
            <p className="label-eyebrow md:pt-2">Where we are</p>
            <p className="max-w-2xl text-lg leading-relaxed text-muted-foreground md:text-xl">
              Perch is in its early stages, a concept we're deeply committed to
              building. We already have valuable partners on board, and we're
              looking for aligned, interested parties to help bring it to life.
            </p>
          </div>
        </section>

        {/* Team */}
        <section className="border-t border-border px-8 py-28 md:px-24 md:py-36">
          <p className="label-eyebrow">The team</p>
          <div className="mt-14 grid max-w-5xl gap-16 md:grid-cols-2">
            {team.map((p) => (
              <div key={p.name}>
                <img
                  src={p.photo}
                  alt={p.name}
                  className="h-40 w-40 rounded-full object-cover grayscale"
                />
                <h3 className="mt-7 text-2xl">{p.name}</h3>
                <p className="mt-4 max-w-md text-sm leading-relaxed text-muted-foreground">
                  {p.bio}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section
          id="contact"
          className="border-t border-border bg-card px-8 py-28 text-center md:py-40"
        >
          <a
            href="#contact"
            className="inline-block border border-sage px-10 py-4 font-serif text-lg text-sage transition-colors duration-500 hover:bg-sage hover:text-primary-foreground"
          >
            Get in touch
          </a>
        </section>
      </main>

      <footer className="flex flex-col items-center gap-4 px-8 py-16">
        <img src={logo.url} alt="Perch" className="h-5 w-auto opacity-80" />
        <p className="text-xs text-muted-foreground">
          © {new Date().getFullYear()} Perch
        </p>
      </footer>
    </div>
  );
}
