import { useState } from "react";
import { Link } from "react-router-dom";
import { Instagram, Linkedin } from "lucide-react";
import SyncInSelfLogo from "@/assets/SyncInSelfLogo.png";
import { Button } from "@/components/ui/button";
import { createSubscriber } from "@/lib/subscriberApi";
import type { CreateSubscriberResponse } from "@/lib/subscriberApi";

const navItems = [
  { label: "Our Story", href: "/#our-story" },
  { label: "Featured", href: "/#featured" },
  { label: "Blogs & Articles", href: "/blogs" },
  { label: "Our Programmes", href: "/#programmes" },
  { label: "Contact Me", href: "/#contact" },
];

const Footer = () => {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState<CreateSubscriberResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    const value = email.trim();
    if (!value) return;
    setError(null);
    setResponse(null);
    setLoading(true);
    try {
      const res = await createSubscriber({ email: value });
      setResponse(res);
      setEmail("");
    } catch (err: unknown) {
      const msg =
        (err as { response?: { data?: { message?: string } } })?.response?.data
          ?.message ||
        (err as Error)?.message ||
        "Something went wrong. Please try again.";
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <footer className="border-t border-border bg-muted/40">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-16 lg:py-20">
        <div className="max-w-6xl mx-auto">
          {/* Top: Brand + Links */}
          <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-12 lg:gap-16">
            {/* Brand block: logo + text stacked */}
            <Link
              to="/"
              className="flex flex-col items-start gap-4 group transition-opacity hover:opacity-85 w-fit"
            >
              <img
                src={SyncInSelfLogo}
                alt="SyncInSelf"
                className="h-20 sm:h-24 md:h-28 w-auto object-contain"
              />
              <div className="flex flex-col gap-0.5">
                <span className="font-heading text-xl md:text-2xl font-semibold text-foreground">
                  SyncInSelf
                </span>
                <span className="font-body text-sm text-muted-foreground">
                  by NodesAndTheMoon
                </span>
                <p className="font-body text-sm text-muted-foreground/80 mt-2 max-w-xs">
                  Understand your emotions, before they understand you.
                </p>
              </div>
            </Link>

            {/* Nav links */}
            <div className="flex flex-col gap-4">
              <span className="font-heading text-sm font-medium uppercase tracking-wider text-foreground/70">
                Explore
              </span>
              <nav className="flex flex-col gap-3">
                {navItems.map((item) => (
                  <Link
                    key={item.href}
                    to={item.href}
                    className="font-body text-base text-muted-foreground hover:text-foreground transition-colors w-fit"
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
            </div>

            {/* Contact */}
            <div className="flex flex-col gap-4">
              <span className="font-heading text-sm font-medium uppercase tracking-wider text-foreground/70">
                Contact
              </span>
              <div className="flex flex-col gap-3">
                <a
                  href="mailto:swati@syncinself.com"
                  className="font-body text-base text-muted-foreground hover:text-foreground transition-colors w-fit"
                >
                  swati@syncinself.com
                </a>
                <a
                  href="tel:+919537559556"
                  className="font-body text-base text-muted-foreground hover:text-foreground transition-colors w-fit"
                >
                  +91 95375 59556
                </a>
                <div className="flex items-center gap-3 pt-1">
                  <a
                    href="https://www.instagram.com/syncinself/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-foreground transition-colors"
                    aria-label="Instagram"
                  >
                    <Instagram className="h-5 w-5" />
                  </a>
                  <a
                    href="https://www.linkedin.com/company/sync-in-self/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-foreground transition-colors"
                    aria-label="LinkedIn"
                  >
                    <Linkedin className="h-5 w-5" />
                  </a>
                </div>
              </div>
            </div>

            {/* For Regular Updates */}
            <div className="flex flex-col gap-4">
              <span className="font-heading text-sm font-medium uppercase tracking-wider text-foreground/70">
                For Regular Updates
              </span>
              <form
                onSubmit={handleSubscribe}
                className="flex flex-col sm:flex-row gap-2"
              >
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email"
                  required
                  disabled={loading}
                  className="flex-1 min-w-0"
                  aria-label="Email for updates"
                />
                <Button type="submit" disabled={loading} size="default">
                  {loading ? "Subscribing…" : "Subscribe"}
                </Button>
              </form>
              {error && (
                <p className="font-body text-sm text-destructive">{error}</p>
              )}
              {response && (
                <div className="rounded-lg bg-primary/10 border border-primary/20 px-3 py-2 font-body text-sm text-foreground/90 space-y-1">
                  {response.message && <p className="font-medium">{response.message}</p>}
                  {response.data != null && (
                    <pre className="text-xs text-muted-foreground overflow-x-auto whitespace-pre-wrap wrap-break-word">
                      {typeof response.data === "object"
                        ? JSON.stringify(response.data, null, 2)
                        : String(response.data)}
                    </pre>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Bottom: Copyright + Powered by */}
          <div className="mt-14 lg:mt-16 pt-8 border-t border-border/70 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <p className="font-body text-sm text-muted-foreground">
              © {new Date().getFullYear()} SyncInSelf. All rights reserved.
            </p>
            <p className="font-body text-sm text-muted-foreground/80 sm:text-right">
              Powered by Nodes and The Moon
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
