import Link from "next/link";

export default function NotFound() {
  return (
    <section className="container-x flex min-h-[80svh] flex-col justify-center pt-[var(--header-h)]">
      <p className="text-[15px] text-ink-2">404</p>
      <h1 className="t-display mt-4 max-w-[14ch]">This page doesn&apos;t exist.</h1>
      <div className="mt-10">
        <Link href="/" className="btn-wipe inline-block border border-ink px-5 py-3 font-medium">
          Go to the home page
        </Link>
      </div>
    </section>
  );
}
