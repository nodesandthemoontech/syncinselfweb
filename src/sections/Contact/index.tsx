import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Button } from "@/components/ui/button";

// GAS doPost expects JSON: { firstName, email, message }
const CONTACT_SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbwoGU8tqaDool-AUTE2qiGyt3hOzsCgx_KHwXoIRNhPXv5bAZyW6EuoSIHCbXKNwlVizQ/exec";

const ContactSection = () => {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-80px" });

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    const form = e.currentTarget;
    const name = (
      form.elements.namedItem("name") as HTMLInputElement
    ).value.trim();
    const email = (
      form.elements.namedItem("email") as HTMLInputElement
    ).value.trim();
    const message = (
      form.elements.namedItem("message") as HTMLTextAreaElement
    ).value.trim();

    setLoading(true);
    try {
      const body = JSON.stringify({ name, email, message });
      await fetch(CONTACT_SCRIPT_URL, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "application/json" },
        body,
      });
      setSubmitted(true);
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="bg-muted/20 py-16 md:py-24 lg:py-32 section-padding"
    >
      <div className="container-padding w-full max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="max-w-md mx-auto"
        >
          <h2 className="font-heading text-4xl md:text-5xl font-semibold tracking-tight text-foreground mb-2">
            Contact Me
          </h2>
          <p className="font-body text-muted-foreground mb-8">
            Get in touch. I’d love to hear from you.
          </p>

          {submitted ? (
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-lg bg-primary/10 border border-primary/20 px-4 py-4 font-body text-foreground/90 font-medium"
            >
              Thank you. I’ll be in touch soon.
            </motion.p>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              {error && (
                <p className="font-body text-sm text-destructive">{error}</p>
              )}
              <div>
                <label
                  htmlFor="contact-name"
                  className="font-heading text-sm font-medium text-foreground block mb-1.5"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  required
                  placeholder="Your name"
                  className="w-full"
                  disabled={loading}
                />
              </div>
              <div>
                <label
                  htmlFor="contact-email"
                  className="font-heading text-sm font-medium text-foreground block mb-1.5"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  required
                  placeholder="you@example.com"
                  className="w-full"
                  disabled={loading}
                />
              </div>
              <div>
                <label
                  htmlFor="contact-message"
                  className="font-heading text-sm font-medium text-foreground block mb-1.5"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  rows={4}
                  placeholder="Your message..."
                  className="w-full resize-y min-h-[100px]"
                  disabled={loading}
                />
              </div>
              <Button
                type="submit"
                size="lg"
                className="w-full sm:w-auto"
                disabled={loading}
              >
                {loading ? "Sending…" : "Send"}
              </Button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
};

export default ContactSection;
