import { useTranslations } from "next-intl";
import { Reveal } from "@/components/motion/reveal";
import { SpringHover } from "@/components/motion/spring-hover";
import { SectionHeading } from "@/components/sections/section-heading";
import { Badge } from "@/components/ui/badge";
import { WorkFrame } from "./work-frame";

type WorkItem = { name: string; summary: string; tags: string[] };

/** Concept renders of each (illustrative) case study, by item order. */
const IMAGES = ["/work/ops.jpg", "/work/commerce.jpg", "/work/support.jpg"];

export function SelectedWork() {
  const t = useTranslations("work");
  const items = t.raw("items") as WorkItem[];

  return (
    <section id="work" className="scroll-mt-24 py-24 md:py-36">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <SectionHeading eyebrow={t("eyebrow")} title={t("title")} index="04" />

        <Reveal className="grid gap-8 md:grid-cols-3" staggerMs={110}>
          {items.map((item, i) => (
            <article key={item.name} className="group">
              <SpringHover>
                <WorkFrame name={item.name} image={IMAGES[i]} />
              </SpringHover>
              <div className="mt-5 flex flex-wrap gap-2">
                {item.tags.map((tag) => (
                  <Badge key={tag} variant="outline" className="font-mono text-xs">
                    {tag}
                  </Badge>
                ))}
              </div>
              <h3 className="mt-3 text-lg font-medium">{item.name}</h3>
              <p className="mt-2 font-light leading-relaxed text-muted-foreground">
                {item.summary}
              </p>
              <p className="mt-3 font-mono text-xs uppercase tracking-[0.12em] text-muted-foreground/70">
                {t("comingSoon")}
              </p>
            </article>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
