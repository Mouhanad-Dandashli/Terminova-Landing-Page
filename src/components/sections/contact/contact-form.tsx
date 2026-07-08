"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";
import { useMemo, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";
import { LoaderMark } from "@/components/motion/loader-mark";
import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { buildContactSchema, type ContactInput } from "@/lib/contact-schema";

export function ContactForm() {
  const t = useTranslations("contact");
  const [submitting, setSubmitting] = useState(false);

  const schema = useMemo(
    () =>
      buildContactSchema({
        nameRequired: t("validation.nameRequired"),
        emailInvalid: t("validation.emailInvalid"),
        messageMin: t("validation.messageMin"),
      }),
    [t],
  );

  const form = useForm<ContactInput>({
    resolver: zodResolver(schema),
    defaultValues: { name: "", email: "", message: "", companyWebsite: "" },
  });

  async function onSubmit(values: ContactInput) {
    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (!res.ok) throw new Error(`status ${res.status}`);
      toast.success(t("success"));
      form.reset();
    } catch {
      toast.error(t("error"));
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6" noValidate>
      <Controller
        control={form.control}
        name="name"
        render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid || undefined}>
            <FieldLabel htmlFor="contact-name">{t("nameLabel")}</FieldLabel>
            <Input
              id="contact-name"
              autoComplete="name"
              placeholder={t("namePlaceholder")}
              aria-invalid={fieldState.invalid || undefined}
              {...field}
            />
            {fieldState.error && (
              <FieldError>{fieldState.error.message}</FieldError>
            )}
          </Field>
        )}
      />

      <Controller
        control={form.control}
        name="email"
        render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid || undefined}>
            <FieldLabel htmlFor="contact-email">{t("emailLabel")}</FieldLabel>
            <Input
              id="contact-email"
              type="email"
              dir="ltr"
              autoComplete="email"
              placeholder={t("emailPlaceholder")}
              aria-invalid={fieldState.invalid || undefined}
              {...field}
            />
            {fieldState.error && (
              <FieldError>{fieldState.error.message}</FieldError>
            )}
          </Field>
        )}
      />

      <Controller
        control={form.control}
        name="message"
        render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid || undefined}>
            <FieldLabel htmlFor="contact-message">
              {t("messageLabel")}
            </FieldLabel>
            <Textarea
              id="contact-message"
              rows={5}
              placeholder={t("messagePlaceholder")}
              aria-invalid={fieldState.invalid || undefined}
              {...field}
            />
            {fieldState.error && (
              <FieldError>{fieldState.error.message}</FieldError>
            )}
          </Field>
        )}
      />

      {/* Honeypot — visually hidden, ignored by humans, filled by bots. */}
      <div className="sr-only" aria-hidden>
        <label htmlFor="contact-company-website">Company website</label>
        <input
          id="contact-company-website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          {...form.register("companyWebsite")}
        />
      </div>

      <Button type="submit" size="lg" disabled={submitting} className="w-full sm:w-auto">
        {submitting && <LoaderMark size={16} />}
        {submitting ? t("sending") : t("submit")}
      </Button>
    </form>
  );
}
