interface CurvedSeparatorProps {
  fillColor: string;
  accentStroke?: boolean;
  flip?: boolean;
  className?: string;
}

export function CurvedSeparator({
  fillColor,
  accentStroke = true,
  flip = false,
  className = '',
}: CurvedSeparatorProps) {
  return (
    <div
      className={`w-full overflow-hidden leading-none pointer-events-none select-none ${
        flip ? 'rotate-180' : ''
      } ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 90"
        preserveAspectRatio="none"
        className="w-full h-12 sm:h-16 md:h-20 block"
      >
        <path
          d="M0,42 C320,92 1080,-8 1440,50 L1440,90 L0,90 Z"
          fill={fillColor}
        />
        {accentStroke && (
          <path
            d="M0,42 C320,92 1080,-8 1440,50"
            fill="none"
            stroke="#D6A23A"
            strokeWidth="1.5"
            strokeOpacity="0.65"
          />
        )}
      </svg>
    </div>
  );
}
