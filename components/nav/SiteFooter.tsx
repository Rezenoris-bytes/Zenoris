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

        <nav aria-label="Footer" className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 text-[16px]">
          {site.socials.map((s) => (
            <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="link-line">
              {s.label} <span aria-hidden>↗</span>
            </a>
          ))}
          <a href={`mailto:${site.email}`} className="link-line">
            Email
          </a>
          <Link href="/blog" className="link-line">
            Blog
          </Link>
        </nav>

        <div className="t-meta mt-8 flex flex-col gap-3 text-ink-2 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.name} · {site.location}
          </p>
          <p>
            Updated <time dateTime={lastCut}>{lastCut}</time>
          </p>
          <a href="#main" className="link-line self-start text-ink sm:self-auto">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
