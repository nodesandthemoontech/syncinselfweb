import { useEffect, useState } from "react";
import { Sparkles, X } from "lucide-react";
import { getAnnouncement } from "@/lib/announcementApi";
import type { Announcement } from "@/lib/types/announcement";

function getActiveAnnouncement(list: Announcement[]): Announcement | null {
  const now = Math.floor(Date.now() / 1000);
  return list.find(
    (a) =>
      a.showOnWeb && a.startDate <= now && a.endDate >= now
  ) ?? null;
}

/** Decode HTML entities (e.g. &lt; &gt;) so DOMParser can read the string. */
function decodeHtmlEntities(s: string): string {
  return s
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"');
}

/** Extract { href, text } from subTitle HTML like `<a href="..."> Apply now </a>`. */
function parseSubTitleLink(html: string): { href: string; text: string } | null {
  const decoded = decodeHtmlEntities(html);
  const doc = new DOMParser().parseFromString(decoded, "text/html");
  const a = doc.querySelector("a");
  if (!a || !a.href) return null;
  return { href: a.href, text: (a.textContent || "").trim() || "Apply now" };
}

export default function AnnouncementBar() {
  const [announcement, setAnnouncement] = useState<Announcement | null>(null);
  const [loading, setLoading] = useState(true);
  const [isDismissed, setIsDismissed] = useState(false);

  useEffect(() => {
    getAnnouncement()
      .then((res) => setAnnouncement(getActiveAnnouncement(res.data ?? [])))
      .catch(() => setAnnouncement(null))
      .finally(() => setLoading(false));
  }, []);

  if (loading || !announcement || isDismissed) return null;

  const link = announcement.subTitle ? parseSubTitleLink(announcement.subTitle) : null;

  return (
    <div className="relative w-full bg-linear-to-r from-primary/20 via-primary/15 to-primary/10 border-b border-primary/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 pr-10 sm:pr-12 py-3">
        <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-center">
          <Sparkles className="h-4 w-4 shrink-0 text-primary" aria-hidden />
          <span className="font-heading text-sm sm:text-base font-semibold text-foreground">
            {announcement.title}
          </span>
          {link && (
            <a
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-4 py-1.5 rounded-full bg-primary text-primary-foreground text-sm font-semibold no-underline shadow-sm transition hover:opacity-90 active:scale-[0.98]"
            >
              {link.text}
            </a>
          )}
        </div>
      </div>
      <button
        type="button"
        onClick={() => setIsDismissed(true)}
        className="absolute right-2 top-1/2 -translate-y-1/2 sm:right-4 p-1.5 rounded-md text-muted-foreground hover:text-foreground hover:bg-primary/10 transition-colors"
        aria-label="Close announcement"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  );
}
