"use client";

import { useTranslations } from "next-intl";
import { LoaderMark } from "@/components/motion/loader-mark";

/**
 * Client component on purpose: getTranslations() here would read request
 * state and opt the whole locale route out of static generation. The
 * NextIntlClientProvider in the layout supplies the messages.
 */
export default function Loading() {
  const t = useTranslations("common");

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed inset-0 z-50 flex items-center justify-center bg-background"
    >
      <LoaderMark size={64} className="text-brand" />
      <span className="sr-only">{t("loading")}</span>
    </div>
  );
}
