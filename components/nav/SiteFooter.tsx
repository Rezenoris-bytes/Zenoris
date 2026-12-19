import Link from "next/link";
import { site } from "@/content/site";
import { Logo } from "@/components/brand/Logo";

const lastCut = new Date().toISOString().slice(0, 10);

export function SiteFooter() {
  return (
    <footer className="border-t border-line pb-6 pt-14 md:pb-16 md:pt-20">
      <div className="container-x">
        {/* full-width wordmark: builds itself when it scrolls into view; hover shifts the E */}
        <Link href="/" aria-label={`Zenoris — ${site.name}, home`} className="group block">
          <Logo height="fluid" play="view" />
        </Link>

        <div className="t-meta mt-10 flex flex-col gap-3 text-ink-2 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.name} · {site.location}
          </p>
          <p>
            {site.tagline} · last cut <time dateTime={lastCut}>{lastCut}</time>
          </p>
          <a href="#main" className="link-line self-start text-ink sm:self-auto">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
