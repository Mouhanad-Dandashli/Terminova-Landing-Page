"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";
import { DrawLine } from "@/components/motion/draw-line";
import { SectionHeading } from "@/components/sections/section-heading";
import { TerminalWindow } from "./terminal-window";

type Step = { title: string; description: string };

export function Process() {
  const t = useTranslations("process");
  const steps = t.raw("steps") as Step[];
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section id="process" className="scroll-mt-24 py-24 md:py-36">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <SectionHeading eyebrow={t("eyebrow")} title={t("title")} index="03" />

        <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
          <ol className="relative space-y-10">
            <DrawLine className="absolute inset-y-1 start-2 w-0.5 text-primary/30" />
            {steps.map((step, i) => (
              <li
                key={step.title}
                className={`flex gap-5 transition-opacity duration-500 ${
                  i === activeStep ? "opacity-100" : "opacity-45"
                }`}
              >
                <span
                  className="relative mt-1 self-start bg-background pb-2 font-mono text-sm font-bold text-primary"
                  aria-hidden
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="text-xl font-medium">{step.title}</h3>
                  <p className="mt-2 font-light leading-relaxed text-muted-foreground">
                    {step.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>

          <div className="lg:sticky lg:top-28">
            <TerminalWindow onStepChange={setActiveStep} />
          </div>
        </div>
      </div>
    </section>
  );
}
