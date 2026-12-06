interface SheizaLogoProps {
  variant?: 'dark' | 'light';
  compact?: boolean;
}

export function SheizaLogo({ variant = 'dark', compact = false }: SheizaLogoProps) {
  const textColor = variant === 'dark' ? 'text-white' : 'text-[#020B24]';

  return (
    <span className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 select-none">
      <span
        aria-hidden="true"
        className={`relative inline-flex items-center justify-center shrink-0 overflow-hidden ${
          compact ? 'w-6 h-6' : 'w-7 h-7'
        } ${variant === 'light' ? 'bg-[#020B24] rounded-[7px]' : ''}`}
      >
        <img
          src="/assets/aistudio/Nessita_Unhas_-_Ao_Domic_lio___1__2265a3f7.png"
          alt=""
          className="w-full h-full object-contain [transform:translate(-9.6%,1.2%)_scale(2)] pointer-events-none"
          decoding="async"
        />
      </span>
      <span
        className={`font-brand font-bold tracking-[-0.015em] -ml-0.5 ${
          compact ? 'text-[15px]' : 'text-[17px]'
        } ${textColor}`}
      >
        Sheiza Servers
      </span>
    </span>
  );
}
