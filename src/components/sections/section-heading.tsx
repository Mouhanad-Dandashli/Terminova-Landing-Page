import { Reveal } from "@/components/motion/reveal";
import { SplitHeading } from "@/components/motion/split-heading";

type Props = {
  eyebrow: string;
  title: string;
  /** Section numeral rendered as ghosted viewport-scale type behind the heading. */
  index?: string;
};

export function SectionHeading({ eyebrow, title, index }: Props) {
  return (
    <div className="relative isolate mb-14 md:mb-20">
      {index && (
        <span className="tm-ghost" aria-hidden>
          {index}
        </span>
      )}
      <Reveal>
        <p className="tm-prompt font-mono text-sm uppercase tracking-[0.12em] text-primary">
          {eyebrow}
        </p>
      </Reveal>
      <SplitHeading className="text-heading-lg font-display mt-4 text-balance">
        {title}
      </SplitHeading>
    </div>
  );
}
