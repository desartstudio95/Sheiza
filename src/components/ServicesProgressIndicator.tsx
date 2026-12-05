import { MotionValue, motion, useReducedMotion } from 'motion/react';
import { CorporateService } from '../data/services';

interface ServicesProgressIndicatorProps {
  services: CorporateService[];
  activeIndex: number;
  progress?: MotionValue<number>;
  onSelectStep: (index: number) => void;
}

export function ServicesProgressIndicator({
  services,
  activeIndex,
  progress,
  onSelectStep,
}: ServicesProgressIndicatorProps) {
  const shouldReduceMotion = useReducedMotion();
  const activeService = services[activeIndex] ?? services[0];
  const fallbackScale =
    services.length > 1 ? activeIndex / (services.length - 1) : 1;

  return (
    <div className="w-full pt-5 border-t border-white/10">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3.5">
        <div className="flex items-center gap-2.5 text-xs text-white/75">
          <span className="font-mono tabular-nums font-semibold text-[#E9A000]">
            {activeService.index} / 0{services.length}
          </span>
          <span aria-hidden="true" className="text-[#D6A23A]/60">
            ·
          </span>
          <span className="font-medium text-white truncate max-w-[260px] sm:max-w-none">
            {activeService.title}
          </span>
        </div>

        {/* Direct Step Selectors */}
        <div
          role="tablist"
          aria-label="Seleccionar serviço em destaque"
          className="flex items-center gap-1.5"
        >
          {services.map((service, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <button
                key={service.slug}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-label={`${service.index} — ${service.title}`}
                onClick={() => onSelectStep(idx)}
                className={`px-2 py-1 text-[11px] font-mono tabular-nums rounded-[6px] transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E9A000] ${
                  isSelected
                    ? 'bg-[#E9A000] text-[#020B24] font-semibold'
                    : 'bg-[#071630] text-white/60 hover:text-white border border-white/10 hover:border-[#D6A23A]/50'
                }`}
              >
                {service.index}
              </button>
            );
          })}
        </div>
      </div>

      {/* Smooth Gold Progress Track */}
      <div
        aria-hidden="true"
        className="relative h-[2px] w-full bg-white/10 overflow-hidden rounded-full"
      >
        {shouldReduceMotion || !progress ? (
          <div
            style={{ transform: `scaleX(${Math.max(0.08, fallbackScale)})` }}
            className="absolute inset-0 origin-left bg-gradient-to-r from-[#D6A23A] via-[#E9A000] to-[#F5C147] transition-transform duration-300"
          />
        ) : (
          <motion.div
            style={{ scaleX: progress }}
            className="absolute inset-0 origin-left bg-gradient-to-r from-[#D6A23A] via-[#E9A000] to-[#F5C147] will-change-transform"
          />
        )}
      </div>
    </div>
  );
}
