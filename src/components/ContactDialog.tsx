import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { submitContact } from "@/lib/contact.functions";

export function ContactDialog({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (sending) return;
    const form = event.currentTarget;
    const fields = new FormData(form);
    setError("");
    setSending(true);
    try {
      await submitContact({ data: {
        name: String(fields.get("name") || ""),
        email: String(fields.get("email") || ""),
        message: String(fields.get("message") || ""),
      } });
      setSent(true);
      form.reset();
    } catch (failure) {
      setError(failure instanceof Error ? failure.message : "We couldn't send your message. Please try again.");
    } finally {
      setSending(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={(next) => { onOpenChange(next); if (!next) { setSent(false); setError(""); } }}>
      <DialogContent onOpenAutoFocus={(event) => event.preventDefault()} className="fixed inset-0 left-0 top-0 flex h-dvh max-h-dvh w-screen max-w-none translate-x-0 translate-y-0 flex-col overflow-y-auto rounded-none border-0 bg-linen px-6 py-16 text-ink shadow-none sm:rounded-none md:px-12 [&>button]:right-5 [&>button]:top-5 [&>button]:text-ink [&>button_svg]:size-6">
        <div className="m-auto w-full max-w-xl py-8">
          {sent ? (
            <div className="text-center">
              <DialogTitle className="font-serif text-4xl font-normal leading-tight md:text-6xl">Thank you for reaching out.</DialogTitle>
              <DialogDescription className="mt-5 text-base text-sage-deep md:text-lg">Your message has been saved for the Perch team.</DialogDescription>
              <Button type="button" onClick={() => onOpenChange(false)} className="mt-10 h-12 rounded-full bg-sage-deep px-8 text-linen hover:bg-sage-panel">Close</Button>
            </div>
          ) : (
            <>
              <p className="mb-4 text-xs font-semibold uppercase text-sage-deep">Perch</p>
              <DialogTitle className="font-serif text-4xl font-normal leading-tight md:text-6xl">Stay connected.</DialogTitle>
              <DialogDescription className="mt-4 font-serif text-lg leading-snug text-sage-deep md:text-2xl">We’d love to hear from you.</DialogDescription>
              <form onSubmit={handleSubmit} className="mt-10 space-y-6">
                <div>
                  <label htmlFor="contact-name" className="mb-2 block text-sm font-medium">Name</label>
                  <Input id="contact-name" name="name" autoComplete="name" required maxLength={120} className="h-12 rounded-none border-sage-deep/40 bg-transparent px-4 text-base" />
                </div>
                <div>
                  <label htmlFor="contact-email" className="mb-2 block text-sm font-medium">Email</label>
                  <Input id="contact-email" name="email" type="email" autoComplete="email" required maxLength={254} className="h-12 rounded-none border-sage-deep/40 bg-transparent px-4 text-base" />
                </div>
                <div>
                  <label htmlFor="contact-message" className="mb-2 block text-sm font-medium">Message <span className="font-normal text-muted-foreground">(optional)</span></label>
                  <Textarea id="contact-message" name="message" rows={5} maxLength={5000} className="resize-y rounded-none border-sage-deep/40 bg-transparent px-4 py-3 text-base" />
                </div>
                {error && <p role="alert" className="text-sm text-sage-deep">{error}</p>}
                <Button type="submit" disabled={sending} className="h-14 w-full rounded-full bg-sage-deep font-serif text-xl text-linen hover:bg-sage-panel">
                  {sending ? "Sending…" : "Stay connected."}
                </Button>
              </form>
            </>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}