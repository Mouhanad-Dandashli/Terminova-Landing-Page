import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";

export default function NotFound() {
  const t = useTranslations("notFound");

  return (
    <main className="flex min-h-svh flex-col items-center justify-center gap-6 px-6 text-center">
      <p className="font-mono text-sm font-bold text-primary" dir="ltr">
        &gt;_ 404
      </p>
      <h1 className="text-heading font-display">{t("title")}</h1>
      <p className="font-light text-muted-foreground">{t("description")}</p>
      <Button asChild>
        <Link href="/">{t("back")}</Link>
      </Button>
    </main>
  );
}
