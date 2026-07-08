import { useTranslations } from "next-intl";
import { Reveal } from "@/components/motion/reveal";
import { ContactForm } from "./contact-form";

export function Contact() {
  const t = useTranslations("contact");

  return (
    <section id="contact" className="scroll-mt-24 py-24 md:py-36">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <p className="tm-prompt font-mono text-sm uppercase tracking-[0.12em] text-primary">
              {t("eyebrow")}
            </p>
            <h2 className="text-heading-lg font-display mt-4 text-balance">
              {t("title")}
            </h2>
            <p className="mt-6 max-w-[44ch] text-lg font-light leading-relaxed text-muted-foreground">
              {t("sub")}
            </p>
          </Reveal>

          <Reveal>
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
