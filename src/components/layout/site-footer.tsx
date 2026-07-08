import { useTranslations } from "next-intl";
import { BrandLogo } from "@/components/layout/brand-logo";

export function SiteFooter() {
  const t = useTranslations("footer");
  const year = new Date().getFullYear();

  return (
    <footer className="overflow-hidden border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col items-start gap-6 px-6 py-12 md:flex-row md:items-center md:justify-between md:px-10">
        <div className="flex flex-col gap-3">
          <BrandLogo height={18} className="flex items-center" />
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">
            {t("slogan")}
          </p>
        </div>
        <p className="text-sm font-light text-muted-foreground">
          {t("rights", { year })}
        </p>
      </div>

      <span className="tm-wordmark h-[10vh] md:h-[28vh]" aria-hidden>
        termin<span className="tm-wordmark-o">o</span>va
      </span>
    </footer>
  );
}
