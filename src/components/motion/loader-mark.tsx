type Props = {
  size?: number;
  className?: string;
};

/**
 * Animated `>_` brand mark used as a loading indicator. The chevron stays
 * solid; the underscore blinks like a terminal cursor (shares the
 * `tm-blink` keyframe used for text-cursor accents elsewhere on the site).
 * Purely decorative — callers own the accessible loading announcement.
 */
export function LoaderMark({ size = 24, className }: Props) {
  return (
    <svg
      viewBox="97.51 75.91 319.82 319.82"
      width={size}
      height={size}
      className={className}
      aria-hidden
    >
      <path
        d="M158.41 154.81 L270.02 230.41 L158.41 306.02"
        fill="none"
        stroke="currentColor"
        strokeWidth={37.8}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <line
        x1="270.02"
        y1="316.82"
        x2="356.42"
        y2="316.82"
        stroke="currentColor"
        strokeWidth={37.8}
        strokeLinecap="round"
        className="tm-loader-blink"
      />
    </svg>
  );
}
