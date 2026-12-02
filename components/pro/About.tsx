import { chapter } from "@/content/visibility";
import Image from "next/image";
import { about } from "@/content/professional";
import { site } from "@/content/site";
import { Section } from "@/components/ui/Section";
import { ScrollWords } from "@/components/ui/ScrollWords";
import { FadeIn } from "@/components/ui/Reveal";

export function About() {
  return (
    <Section id="about" index={chapter("pro", "about")} label="About" title={["Hello.", <>I connect <span className="serif-accent text-brand">models</span> to the</>, "messy middle."]}>
      <div className="grid gap-12 lg:grid-cols-12">
        {site.portrait && (
          <FadeIn className="max-w-[320px] lg:col-span-3 lg:max-w-none">
            <figure>
              <div className="relative aspect-[4/5] overflow-hidden border border-line bg-surface">
                <Image src={site.portrait.src} alt={site.portrait.alt} fill sizes="(min-width: 1024px) 25vw, 320px" className="object-cover" />
              </div>
              <figcaption className="t-meta mt-2 flex justify-between text-xs text-ink-2">
                <span>Frame 001</span>
                <span>{site.name}</span>
              </figcaption>
            </figure>
          </FadeIn>
        )}
        <div className={site.portrait ? "lg:col-span-5" : "lg:col-span-7 lg:col-start-3"}>
          <p className="t-h3 mb-6">{about.lede}</p>
          <ScrollWords text={about.body} className="t-body-lg" />
          <p className="t-meta mt-8 text-ink-2">
            {site.motto.join(" · ")} — <span className="text-ink">{site.quote}</span>
          </p>
        </div>
        <FadeIn className="lg:col-span-3 lg:col-start-10">
          <dl className="divide-y divide-line border-y border-line">
            {about.facts.map((f) => (
              <div key={f.k} className="flex justify-between gap-4 py-3">
                <dt className="t-meta text-ink-2">{f.k}</dt>
                <dd className="text-right text-[15px]">{f.v}</dd>
              </div>
            ))}
          </dl>
        </FadeIn>
      </div>
    </Section>
  );
}
