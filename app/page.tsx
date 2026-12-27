import { ProHero } from "@/components/pro/Hero";
import { About } from "@/components/pro/About";
import { Toolkit } from "@/components/pro/Toolkit";
import { WorkList } from "@/components/pro/Work";
import { Experience } from "@/components/pro/Experience";
import { BlogTeaser } from "@/components/blog/BlogTeaser";
import { Connect } from "@/components/pro/Connect";
import { Section } from "@/components/ui/Section";
import { site } from "@/content/site";
import { experience } from "@/content/professional";
import { chapter } from "@/content/visibility";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: site.role,
  email: `mailto:${site.email}`,
  address: { "@type": "PostalAddress", addressLocality: "Salem", addressRegion: "Tamil Nadu", addressCountry: "IN" },
  worksFor: { "@type": "Organization", name: experience[experience.length - 1].company },
  url: site.url,
};

export default function ProfessionalHome() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ProHero />
      <About />
      <Toolkit />
      <Section
        id="work"
        index={chapter("work")}
        label="Work"
        title={["Selected", <><span className="text-ink-2">work</span>.</>]}
        intro="Products and automations I've built. Each one opens a case study."
      >
        <WorkList />
      </Section>
      <Experience />
      <BlogTeaser />
      <Connect />
    </>
  );
}
