import { ArrowRight } from "lucide-react";

/** Small mono, uppercase text link with an underline and an arrow that nudges on hover. */
export function MonoLink({
  href,
  children,
  external = false,
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  external?: boolean;
  className?: string;
}) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
      className={`t-meta group inline-flex items-center gap-6 border-b border-line-strong pb-1.5 text-[12px] text-ink transition-colors hover:border-ink ${className}`}
    >
      {children}
      <ArrowRight aria-hidden className="size-3.5 transition-transform duration-200 group-hover:translate-x-1" strokeWidth={1.6} />
    </a>
  );
}
