import { ArrowRight } from 'lucide-react';
import { CorporateService } from '../data/services';
import { ServiceIcon } from './ServiceIcon';

interface InteractiveServiceCardProps {
  service: CorporateService;
  isActive?: boolean;
  onSelect: (route: string) => void;
  onFocusCard?: () => void;
  className?: string;
}

export function InteractiveServiceCard({
  service,
  isActive = false,
  onSelect,
  onFocusCard,
  className = '',
}: InteractiveServiceCardProps) {
  return (
    <article
      onMouseEnter={onFocusCard}
      onFocus={onFocusCard}
      className={`group relative h-full flex flex-col justify-between p-3.5 sm:p-4 rounded-[14px] border transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform ${
        isActive
          ? 'bg-[#0B1933] border-[#E9A000] shadow-[0_14px_32px_-12px_rgba(2,11,36,0.9),0_0_20px_-8px_rgba(233,160,0,0.28)] scale-[1.02] opacity-100'
          : 'bg-[#071630] border-[#D6A23A]/30 hover:border-[#E9A000]/80 shadow-md shadow-black/25 hover:shadow-[0_14px_28px_-12px_rgba(2,11,36,0.85),0_0_16px_-8px_rgba(233,160,0,0.2)] hover:-translate-y-0.5 opacity-85 hover:opacity-100'
      } ${className}`}
    >
      {/* Subtle top warm radial sheen when active or hovered */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 rounded-[14px] bg-[radial-gradient(120%_80%_at_50%_0%,rgba(233,160,0,0.12),transparent_65%)] transition-opacity duration-300 ${
          isActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-80'
        }`}
      />

      <div className="relative z-10">
        {/* Top Row: Gold Line Icon + Editorial Index */}
        <div className="flex items-center justify-between mb-2.5">
          <div
            className={`w-8 h-8 flex items-center justify-center rounded-[8px] border transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
              isActive
                ? 'bg-[#020B24] border-[#E9A000] text-[#E9A000] scale-105'
                : 'bg-[#020B24] border-[#D6A23A]/40 text-[#E9A000] group-hover:border-[#E9A000] group-hover:scale-105'
            }`}
          >
            <ServiceIcon
              iconKey={service.iconKey}
              className="w-3.5 h-3.5 transition-transform duration-300 group-hover:-translate-y-0.5"
            />
          </div>

          <span
            className={`text-[10px] font-mono tabular-nums tracking-wider transition-colors duration-200 ${
              isActive
                ? 'text-[#E9A000] font-semibold'
                : 'text-[#D6A23A]/70 group-hover:text-[#E9A000]'
            }`}
          >
            {service.index}
          </span>
        </div>

        {/* Subtle Gold Decorative Accent Line */}
        <div
          aria-hidden="true"
          className={`h-[2px] bg-gradient-to-r from-[#E9A000] to-[#D6A23A]/20 mb-2 transition-all duration-300 ${
            isActive ? 'w-9' : 'w-6 group-hover:w-9'
          }`}
        />

        <h3
          className={`font-display font-bold text-[15px] leading-snug mb-1 transition-colors duration-200 ${
            isActive ? 'text-white' : 'text-white/90 group-hover:text-white'
          }`}
        >
          {service.title}
        </h3>

        <p
          className={`text-xs leading-relaxed mb-3 line-clamp-4 transition-colors duration-200 ${
            isActive ? 'text-white/85' : 'text-white/70 group-hover:text-white/80'
          }`}
        >
          {service.shortDescription}
        </p>
      </div>

      {/* Card Footer CTA */}
      <div className="relative z-10 pt-2.5 border-t border-white/10">
        <a
          href={service.route}
          onClick={(e) => {
            e.preventDefault();
            onSelect(service.route);
          }}
          className={`inline-flex items-center gap-1.5 text-[10px] font-semibold tracking-wider uppercase transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E9A000] whitespace-nowrap ${
            isActive
              ? 'text-[#E9A000]'
              : 'text-[#D6A23A] group-hover:text-[#E9A000]'
          }`}
        >
          <span>Saber Mais</span>
          <ArrowRight className="w-3 h-3 transition-transform duration-200 group-hover:translate-x-1" />
        </a>
      </div>
    </article>
  );
}
