import { createFileRoute, Link } from "@tanstack/react-router";
import logo from "@/assets/perch-logo.png.asset.json";

const TITLE = "Perch for practitioners – Share your perspective";
const DESCRIPTION = "Healthcare practitioners: share feedback on caregiver support from a professional or institutional perspective with the Perch team.";

export const Route = createFileRoute("/practitioners")({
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
  component: Practitioners,
});

function Practitioners() {
  return (
    <div className="min-h-dvh bg-paper text-body">
      <div className="h-1 bg-sage" />
      <main className="mx-auto max-w-[560px] px-6 py-16 text-center text-[1.0625rem]">
        <Link to="/" aria-label="Perch home"><img src={logo.url} alt="Perch" className="mx-auto h-auto w-[min(40vw,150px)]" /></Link>
        <h1 className="mt-12 font-serif text-[clamp(1.75rem,7vw,2.5rem)] font-normal leading-tight text-ink">For healthcare practitioners</h1>
        <p className="mt-6 text-lg leading-relaxed">If you’re a healthcare practitioner and open to sharing feedback from a professional or institutional perspective, we’d love to hear from you.</p>
        <p className="mt-4 text-lg leading-relaxed">Please include anything you’d like to share about your professional role in the survey. You’ll have the option to share your contact information on the last page if you’d like to stay in touch.</p>
        <p className="mt-8"><Link to="/take5" className="text-sage-deep underline underline-offset-4">Take the survey</Link></p>
      </main>
    </div>
  );
}
