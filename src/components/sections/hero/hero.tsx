import { ArrowDown } from "lucide-react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { HeroHeadline } from "./hero-headline";
import { ParticleField } from "./particle-field";

export function Hero() {
  const t = useTranslations("hero");

  return (
    <section
      id="top"
      className="snap-section relative flex min-h-[100svh] items-center overflow-hidden"
    >
      <ParticleField className="absolute inset-0 h-full w-full opacity-70" />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-6 md:px-10">
        <p className="tm-prompt font-mono text-sm uppercase tracking-[0.14em] text-muted-foreground">
          {t("eyebrow")}
        </p>

        <div className="mt-6 max-w-4xl">
          <HeroHeadline />
        </div>

        <p className="mt-8 max-w-[52ch] text-lg font-light leading-relaxed text-muted-foreground">
          {t("sub")}
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-4">
          <Button size="lg" asChild>
            <a href="#contact">{t("ctaPrimary")}</a>
          </Button>
          {/*<Button size="lg" variant="outline" asChild>*/}
          {/*  <a href="#work">{t("ctaSecondary")}</a>*/}
          {/*</Button>*/}
        </div>
      </div>

      <a
        href="#services"
        className="absolute bottom-8 start-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-muted-foreground transition-colors hover:text-foreground rtl:translate-x-1/2"
      >
        <span className="font-mono text-xs uppercase tracking-[0.2em]">
          {t("scroll")}
        </span>
        <ArrowDown className="size-4 animate-bounce" aria-hidden />
      </a>
    </section>
  );
}
