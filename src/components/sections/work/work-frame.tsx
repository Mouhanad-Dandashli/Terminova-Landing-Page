import Image from "next/image";

type Props = {
  name: string;
  /** Real case-study imagery lands here later — falls back to the >_ mark. */
  image?: string;
};

export function WorkFrame({ name, image }: Props) {
  return (
    <div className="relative aspect-[4/3] overflow-hidden rounded-lg border border-border bg-secondary">
      {image ? (
        <Image
          src={image}
          alt={name}
          fill
          className="object-cover"
          sizes="(min-width: 768px) 33vw, 100vw"
        />
      ) : (
        <div className="flex h-full items-center justify-center">
          <span
            dir="ltr"
            className="font-mono text-5xl font-bold text-primary/25 transition-colors duration-500 group-hover:text-primary/50"
            aria-hidden
          >
            &gt;_
          </span>
        </div>
      )}
      <div className="tm-hairline absolute inset-x-6 bottom-0" aria-hidden />
    </div>
  );
}
