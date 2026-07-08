import { useTranslations } from "next-intl";
import { SectionHeading } from "@/components/sections/section-heading";
import { ScrollVideo } from "./scroll-video";

/**
 * Pinned scroll-scrubbed video between hero and services. Deliberately not a
 * .snap-section: the html-level proximity snap would fight the scrub runway.
 */
export function Showcase() {
  const t = useTranslations("showcase");
  const beats = t.raw("beats") as string[];

  return (
    <section id="showcase" className="scroll-mt-24">
      <ScrollVideo
        src="/showcase/showcase.mp4"
        poster="/showcase/poster.jpg"
        beats={beats}
        videoLabel={t("videoLabel")}
      >
        <SectionHeading eyebrow={t("eyebrow")} title={t("title")} index="01" />
      </ScrollVideo>
    </section>
  );
}
