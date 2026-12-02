import { site } from "@/content/site";

const lastCut = new Date().toISOString().slice(0, 10);

export function SiteFooter() {
  return (
    <footer className="border-t border-line pb-6 pt-8 md:pb-16">
      <div className="container-x t-meta flex flex-col gap-3 text-ink-2 sm:flex-row sm:items-center sm:justify-between">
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
    </footer>
  );
}
