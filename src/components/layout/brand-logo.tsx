import Image from "next/image";
import { useLocale } from "next-intl";

type Props = {
  className?: string;
  height?: number;
};

/**
 * Locale- and theme-aware wordmark. Both theme variants are rendered and
 * toggled with CSS (`dark:`), so there's no hydration flash.
 * "-light" assets are ink-on-transparent for light backgrounds.
 */
export function BrandLogo({ className, height = 22 }: Props) {
  const locale = useLocale();
  const lang = locale === "ar" ? "ar" : "en";
  // The SVG wordmarks are roughly 5.4:1 (en) / 3.4:1 (ar).
  const width = lang === "ar" ? Math.round(height * 3.4) : Math.round(height * 5.4);

  return (
    <span className={className}>
      <Image
        src={`/terminova-brand/svg/light/terminova-${lang}-text-light.svg`}
        alt="Terminova"
        width={width}
        height={height}
        className="dark:hidden"
        priority
      />
      <Image
        src={`/terminova-brand/svg/dark/terminova-${lang}-text-dark.svg`}
        alt="Terminova"
        width={width}
        height={height}
        className="hidden dark:block"
        priority
      />
    </span>
  );
}
