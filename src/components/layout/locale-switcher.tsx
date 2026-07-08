"use client";

import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";

export function LocaleSwitcher() {
  const t = useTranslations("nav");
  const locale = useLocale();
  const pathname = usePathname();
  const other = locale === "ar" ? "en" : "ar";

  return (
    <Link
      href={pathname}
      locale={other}
      className={`text-sm text-muted-foreground transition-colors hover:text-foreground ${
        other === "ar" ? "font-arabic" : "font-sans"
      }`}
    >
      {t("switchLocale")}
    </Link>
  );
}
