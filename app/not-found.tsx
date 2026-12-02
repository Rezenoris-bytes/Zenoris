import Link from "next/link";

export default function NotFound() {
  return (
    <section className="container-x flex min-h-[80svh] flex-col justify-center pt-[var(--header-h)]">
      <p className="t-meta text-ink-2">Media offline · 404</p>
      <h1 className="t-display mt-4 max-w-[14ch]">
        This clip isn&apos;t on the <span className="serif-accent text-brand">timeline</span>.
      </h1>
      <div className="mt-10 flex flex-wrap gap-3">
        <Link href="/" className="btn-wipe border border-ink px-5 py-3 font-medium">
          V1 · Professional
        </Link>
        <Link href="/personal" className="btn-wipe border border-line-strong px-5 py-3">
          V2 · Personal
        </Link>
      </div>
    </section>
  );
}
