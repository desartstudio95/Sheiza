import { useEffect, useRef, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import { CORPORATE_SERVICES } from '../data/services';
import { useRouter } from '../router/RouterContext';
import { InteractiveServiceCard } from './InteractiveServiceCard';
import { Reveal } from './Reveal';
import { ServicesProgressIndicator } from './ServicesProgressIndicator';

export function ServicesScrollSection() {
  const { navigate } = useRouter();
  const shouldReduceMotion = useReducedMotion();

  const desktopSectionRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const mobileCardRefs = useRef<(HTMLDivElement | null)[]>([]);

  const [maxTranslateX, setMaxTranslateX] = useState(0);
  const [desktopActiveIndex, setDesktopActiveIndex] = useState(0);
  const [mobileActiveIndex, setMobileActiveIndex] = useState(0);

  const serviceCount = CORPORATE_SERVICES.length;

  // Measure horizontal track overflow for responsive desktop scroll scrubbing
  useEffect(() => {
    const updateBounds = () => {
      const viewportEl = viewportRef.current;
      const trackEl = trackRef.current;
      if (!viewportEl || !trackEl) return;
      const overflow = Math.max(0, trackEl.scrollWidth - viewportEl.clientWidth);
      setMaxTranslateX(overflow);
    };

    updateBounds();

    const observer = new ResizeObserver(updateBounds);
    if (viewportRef.current) observer.observe(viewportRef.current);
    if (trackRef.current) observer.observe(trackRef.current);
    window.addEventListener('resize', updateBounds);

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', updateBounds);
    };
  }, []);

  // Scroll-driven vertical -> horizontal mapping for desktop sticky showcase
  const { scrollYProgress } = useScroll({
    target: desktopSectionRef,
    offset: ['start start', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 26,
    mass: 0.3,
  });

  const trackX = useTransform(smoothProgress, [0, 1], [0, -maxTranslateX]);

  useMotionValueEvent(smoothProgress, 'change', (latest) => {
    if (shouldReduceMotion) return;
    const clamped = Math.min(1, Math.max(0, latest));
    const computedIdx = Math.min(
      serviceCount - 1,
      Math.max(0, Math.round(clamped * (serviceCount - 1)))
    );
    setDesktopActiveIndex(computedIdx);
  });

  // Mobile IntersectionObserver for natural active card highlighting while scrolling vertically
  useEffect(() => {
    const cards = mobileCardRefs.current.filter(Boolean) as HTMLDivElement[];
    if (cards.length === 0 || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        let bestIdx = -1;
        let bestRatio = 0;

        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.intersectionRatio >= bestRatio) {
            const idxAttr = entry.target.getAttribute('data-service-index');
            if (idxAttr !== null) {
              bestRatio = entry.intersectionRatio;
              bestIdx = Number(idxAttr);
            }
          }
        });

        if (bestIdx >= 0) {
          setMobileActiveIndex(bestIdx);
        }
      },
      {
        rootMargin: '-28% 0px -36% 0px',
        threshold: [0.25, 0.5, 0.75],
      }
    );

    cards.forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, []);

  const scrollToServiceStep = (targetIndex: number) => {
    const clampedIdx = Math.min(serviceCount - 1, Math.max(0, targetIndex));
    if (shouldReduceMotion) {
      setDesktopActiveIndex(clampedIdx);
      return;
    }

    const container = desktopSectionRef.current;
    if (!container) return;

    const rect = container.getBoundingClientRect();
    const containerTop = window.scrollY + rect.top;
    const scrollableDistance = Math.max(
      1,
      container.offsetHeight - window.innerHeight
    );
    const targetProgress =
      serviceCount > 1 ? clampedIdx / (serviceCount - 1) : 0;

    window.scrollTo({
      top: containerTop + targetProgress * scrollableDistance,
      behavior: 'smooth',
    });
  };

  return (
    <section
      aria-labelledby="services-showcase-heading"
      className="bg-[#020B24] text-white"
    >
      {/* DESKTOP EXPERIENCE (Sticky scroll-driven horizontal presentation) */}
      {shouldReduceMotion ? (
        <div className="hidden lg:block py-16 lg:py-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-end justify-between gap-6 mb-10">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold tracking-widest uppercase text-[#E9A000] mb-2">
                  As Nossas Soluções
                </p>
                <h2
                  id="services-showcase-heading"
                  className="font-display font-semibold text-2xl lg:text-3xl text-white leading-tight [text-wrap:balance] mb-3"
                >
                  Serviços Integrados Para Fortalecer a Sua Empresa.
                </h2>
                <p className="text-base text-white/75 leading-relaxed">
                  Oferecemos soluções empresariais que acompanham diferentes fases do
                  desenvolvimento do seu negócio.
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigate('/servicos')}
                className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-[#E9A000] hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Ver Todos os Serviços</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-3 lg:grid-cols-4 gap-4">
              {CORPORATE_SERVICES.map((service, idx) => (
                <InteractiveServiceCard
                  key={service.slug}
                  service={service}
                  isActive={desktopActiveIndex === idx}
                  onSelect={navigate}
                  onFocusCard={() => setDesktopActiveIndex(idx)}
                />
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div
          ref={desktopSectionRef}
          className="hidden lg:block relative"
          style={{ height: 'clamp(1450px, 185vh, 1900px)' }}
        >
          <div className="sticky top-0 h-screen min-h-[540px] max-h-[780px] flex flex-col justify-center overflow-hidden pt-20 pb-8">
            {/* Subtle Ambient Navy Depth */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_55%_at_50%_0%,rgba(11,25,51,0.9),transparent_70%)]"
            />

            <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
              {/* Section Header + Quick Step Arrows */}
              <div className="flex items-end justify-between gap-6 mb-5">
                <div className="max-w-2xl">
                  <p className="text-xs font-semibold tracking-widest uppercase text-[#E9A000] mb-2">
                    As Nossas Soluções
                  </p>
                  <h2
                    id="services-showcase-heading"
                    className="font-display font-semibold text-2xl lg:text-3xl text-white leading-tight [text-wrap:balance] mb-2"
                  >
                    Serviços Integrados Para Fortalecer a Sua Empresa.
                  </h2>
                  <p className="text-sm sm:text-base text-white/75 leading-relaxed">
                    Oferecemos soluções empresariais que acompanham diferentes fases do
                    desenvolvimento do seu negócio.
                  </p>
                </div>

                <div className="flex items-center gap-4 shrink-0">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => scrollToServiceStep(desktopActiveIndex - 1)}
                      disabled={desktopActiveIndex === 0}
                      aria-label="Serviço anterior"
                      className="w-9 h-9 flex items-center justify-center rounded-[9px] border border-[#D6A23A]/35 bg-[#071630] text-white/85 hover:border-[#E9A000] hover:text-[#E9A000] disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => scrollToServiceStep(desktopActiveIndex + 1)}
                      disabled={desktopActiveIndex === serviceCount - 1}
                      aria-label="Próximo serviço"
                      className="w-9 h-9 flex items-center justify-center rounded-[9px] border border-[#D6A23A]/35 bg-[#071630] text-white/85 hover:border-[#E9A000] hover:text-[#E9A000] disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => navigate('/servicos')}
                    className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-[#E9A000] hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Ver Todos os Serviços</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Scroll-Driven Horizontal Track */}
              <div ref={viewportRef} className="overflow-hidden py-4 -my-4">
                <motion.div
                  ref={trackRef}
                  style={{ x: trackX }}
                  className="flex items-stretch gap-3.5 w-max will-change-transform py-2"
                >
                  {CORPORATE_SERVICES.map((service, idx) => (
                    <div
                      key={service.slug}
                      className="w-[232px] xl:w-[248px] shrink-0"
                    >
                      <InteractiveServiceCard
                        service={service}
                        isActive={desktopActiveIndex === idx}
                        onSelect={navigate}
                        onFocusCard={() => setDesktopActiveIndex(idx)}
                      />
                    </div>
                  ))}
                </motion.div>
              </div>

              {/* Gold Progress Bar + Direct Step Controls */}
              <div className="mt-5">
                <ServicesProgressIndicator
                  services={CORPORATE_SERVICES}
                  activeIndex={desktopActiveIndex}
                  progress={smoothProgress}
                  onSelectStep={scrollToServiceStep}
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MOBILE & TABLET EXPERIENCE (Natural vertical scrolling with active highlight) */}
      <div className="lg:hidden py-14 sm:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <Reveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div className="max-w-xl">
                <p className="text-xs font-semibold tracking-widest uppercase text-[#E9A000] mb-2">
                  As Nossas Soluções
                </p>
                <h2 className="font-display font-semibold text-xl sm:text-2xl text-white leading-tight [text-wrap:balance] mb-2.5">
                  Serviços Integrados Para Fortalecer a Sua Empresa.
                </h2>
                <p className="text-sm sm:text-base text-white/75 leading-relaxed">
                  Oferecemos soluções empresariais que acompanham diferentes fases do
                  desenvolvimento do seu negócio.
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigate('/servicos')}
                className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-[#E9A000] hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start sm:self-auto"
              >
                <span>Ver Todos os Serviços</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
            {CORPORATE_SERVICES.map((service, idx) => (
              <div
                key={service.slug}
                ref={(el) => {
                  mobileCardRefs.current[idx] = el;
                }}
                data-service-index={idx}
              >
                <Reveal variant="unfold" delay={Math.min(idx * 0.04, 0.2)} className="h-full">
                  <InteractiveServiceCard
                    service={service}
                    isActive={mobileActiveIndex === idx}
                    onSelect={navigate}
                  />
                </Reveal>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
