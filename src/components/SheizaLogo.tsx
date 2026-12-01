interface SheizaLogoProps {
  variant?: 'dark' | 'light';
  compact?: boolean;
}

export function SheizaLogo({ variant = 'dark', compact = false }: SheizaLogoProps) {
  const textColor = variant === 'dark' ? 'text-white' : 'text-[#020B24]';

  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 select-none">
      <svg
        width={compact ? 28 : 34}
        height={compact ? 28 : 34}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          width="64"
          height="64"
          rx="8"
          fill={variant === 'dark' ? '#071630' : '#020B24'}
        />
        <rect
          x="3"
          y="3"
          width="58"
          height="58"
          rx="6"
          stroke="#D6A23A"
          strokeOpacity="0.55"
          strokeWidth="1.5"
        />
        <path
          d="M21 22.5C21 19.4624 23.4624 17 26.5 17H42V22.5H27.5C26.3954 22.5 25.5 23.3954 25.5 24.5C25.5 25.6046 26.3954 26.5 27.5 26.5H37.5C40.5376 26.5 43 28.9624 43 32V41.5C43 44.5376 40.5376 47 37.5 47H22V41.5H36.5C37.6046 41.5 38.5 40.6046 38.5 39.5C38.5 38.3954 37.6046 37.5 36.5 37.5H26.5C23.4624 37.5 21 35.0376 21 32V22.5Z"
          fill="#E9A000"
        />
      </svg>
      <span
        className={`font-display font-semibold tracking-[-0.01em] ${
          compact ? 'text-base' : 'text-lg'
        } ${textColor}`}
      >
        Sheiza Servers
      </span>
    </span>
  );
}
