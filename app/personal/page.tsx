import type { Metadata } from "next";
import { Content, Interests, Learning, PersonalHero, Showreel, TrainingLog } from "@/components/personal/PersonalSections";
import { Gallery } from "@/components/personal/Gallery";
import { Contact } from "@/components/shared/Contact";
import { Section } from "@/components/ui/Section";
import { photos } from "@/content/personal";
import { site } from "@/content/site";
import { chapter, showPlaceholders } from "@/content/visibility";

export const metadata: Metadata = {
  title: "Personal",
  description: `${site.name} off the clock — video editing, content, photography, training and learning.`,
  alternates: { canonical: "/personal" },
};

/** Sections without real content are skipped in production (see content/visibility.ts). */
const on = (id: string) => chapter("personal", id) > 0;

export default function PersonalHome() {
  return (
    <>
      <PersonalHero />
      {on("showreel") && <Showreel />}
      {on("content") && <Content />}
      {on("photography") && (
        <Section
          id="photography"
          index={chapter("personal", "photography")}
          label="Photos"
          title={["Contact", <><span className="serif-accent text-brand">sheet</span>.</>]}
          intro="Select a frame to view it larger. Arrow keys step through; Esc closes."
        >
          <Gallery photos={showPlaceholders ? photos : photos.filter((p) => p.src)} />
        </Section>
      )}
      <Interests />
      {on("training") && <TrainingLog />}
      {on("learning") && <Learning />}
      <Contact mode="personal" />
    </>
  );
}
