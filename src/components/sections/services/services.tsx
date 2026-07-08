import { Bot, Globe, Smartphone } from "lucide-react";
import { useTranslations } from "next-intl";
import { Reveal } from "@/components/motion/reveal";
import { SpringHover } from "@/components/motion/spring-hover";
import { SectionHeading } from "@/components/sections/section-heading";

const ICONS = [Bot, Globe, Smartphone];

type ServiceItem = { title: string; description: string };

export function Services() {
  const t = useTranslations("services");
  const items = t.raw("items") as ServiceItem[];

  return (
    <section id="services" className="snap-section scroll-mt-24 py-24 md:py-36">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <SectionHeading eyebrow={t("eyebrow")} title={t("title")} index="02" />

        <Reveal staggerMs={110}>
          {items.map((item, i) => {
            const Icon = ICONS[i] ?? Bot;
            return (
              <SpringHover key={item.title} scale={1}>
                <article className="group grid grid-cols-[auto_1fr] items-baseline gap-x-6 gap-y-4 border-t border-border py-10 transition-colors duration-300 last:border-b md:grid-cols-[6rem_1fr_minmax(0,26rem)_auto] md:items-center md:gap-x-10 md:py-12">
                  <span
                    className="font-mono text-sm font-bold tracking-widest text-primary"
                    aria-hidden
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="text-heading font-display text-balance transition-colors duration-300 group-hover:text-primary">
                    {item.title}
                  </h3>
                  <p className="col-span-2 font-light leading-relaxed text-muted-foreground md:col-span-1">
                    {item.description}
                  </p>
                  <Icon
                    className="hidden size-6 text-muted-foreground/50 transition-colors duration-300 group-hover:text-primary md:block"
                    strokeWidth={1.5}
                    aria-hidden
                  />
                </article>
              </SpringHover>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
