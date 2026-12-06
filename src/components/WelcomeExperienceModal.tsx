import { useEffect, useRef, useState } from 'react';
import { ArrowRight, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { CORPORATE_IMAGES } from '../data/company';
import { CORPORATE_SERVICES } from '../data/services';
import { useRouter } from '../router/RouterContext';
import { CorporateImage } from './CorporateImage';
import { ServiceIcon } from './ServiceIcon';
import { SheizaLogo } from './SheizaLogo';

const WELCOME_SESSION_KEY = 'sheiza_welcome_modal_seen_v2';

const WELCOME_FEATURED_SLUGS = [
  'consultoria-empresarial',
  'legalizacao-de-empresas',
  'recursos-humanos',
  'contabilidade',
];

export function WelcomeExperienceModal() {
  const { pathname, navigate } = useRouter();
  const shouldReduceMotion = useReducedMotion();

  const [isOpen, setIsOpen] = useState(false);
  const modalRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const navigatingRef = useRef(false);

  const featuredServices = CORPORATE_SERVICES.filter((s) =>
    WELCOME_FEATURED_SLUGS.includes(s.slug)
  );

  // Trigger welcome experience shortly after homepage loads, once per browser session
  useEffect(() => {
    if (pathname !== '/') return;

    let alreadySeen = false;
    try {
      alreadySeen = window.sessionStorage.getItem(WELCOME_SESSION_KEY) === '1';
    } catch {
      alreadySeen = false;
    }

    if (alreadySeen) return;

    const timer = window.setTimeout(() => {
      previousFocusRef.current =
        document.activeElement instanceof HTMLElement
          ? document.activeElement
          : null;
      try {
        window.sessionStorage.setItem(WELCOME_SESSION_KEY, '1');
      } catch {
        // Ignore storage restrictions cleanly
      }
      setIsOpen(true);
    }, 800);

    return () => window.clearTimeout(timer);
  }, [pathname]);

  // Lock background page scroll, manage keyboard Escape & focus trap while open
  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 50);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setIsOpen(false);
        return;
      }

      if (e.key === 'Tab' && modalRef.current) {
        const focusable = modalRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;

        const firstEl = focusable[0];
        const lastEl = focusable[focusable.length - 1];

        if (e.shiftKey && document.activeElement === firstEl) {
          e.preventDefault();
          lastEl.focus();
        } else if (!e.shiftKey && document.activeElement === lastEl) {
          e.preventDefault();
          firstEl.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
      if (!navigatingRef.current) {
        previousFocusRef.current?.focus();
      }
      navigatingRef.current = false;
    };
  }, [isOpen]);

  const handleClose = () => {
    navigatingRef.current = false;
    setIsOpen(false);
  };

  const handleNavigate = (path: string) => {
    navigatingRef.current = true;
    setIsOpen(false);
    navigate(path);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="presentation"
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.25 }}
          onClick={handleClose}
          className="fixed inset-0 z-[100] flex items-start sm:items-center justify-center p-3 sm:p-5 bg-[#020B24]/80 backdrop-blur-md overflow-y-auto"
        >
          <motion.div
            ref={modalRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="welcome-modal-heading"
            initial={
              shouldReduceMotion
                ? { opacity: 1 }
                : { opacity: 0, y: 16, scale: 0.97 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              shouldReduceMotion
                ? { opacity: 0 }
                : { opacity: 0, y: 10, scale: 0.98 }
            }
            transition={{
              duration: shouldReduceMotion ? 0 : 0.28,
              ease: [0.16, 1, 0.3, 1],
            }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-[680px] my-auto bg-[#020B24] text-white border border-[#D6A23A]/45 rounded-[16px] shadow-[0_24px_60px_-15px_rgba(0,0,0,0.85)] overflow-hidden"
          >
            {/* Refined Close Button */}
            <button
              ref={closeButtonRef}
              type="button"
              onClick={handleClose}
              aria-label="Fechar janela de boas-vindas"
              className="absolute top-3 right-3 z-20 w-9 h-9 flex items-center justify-center rounded-[9px] bg-[#071630]/90 hover:bg-[#E9A000] text-white/85 hover:text-[#020B24] border border-[#D6A23A]/40 hover:border-[#E9A000] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E9A000]"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
              {/* Mobile Top Photograph */}
              <div className="lg:hidden relative h-28 sm:h-32 overflow-hidden">
                <CorporateImage
                  src={CORPORATE_IMAGES.aboutConsultation}
                  alt="Equipa executiva da Sheiza Servers em consultoria corporativa"
                  priority
                  className="w-full h-full object-cover object-top"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#020B24] via-[#020B24]/35 to-transparent"
                />
                <div
                  aria-hidden="true"
                  className="absolute top-3 left-3 w-8 h-8 rounded-[9px] bg-[#020B24]/85 backdrop-blur-sm border border-[#D6A23A]/45 flex items-center justify-center overflow-hidden shadow-md"
                >
                  <img
                    src="/assets/aistudio/Nessita_Unhas_-_Ao_Domic_lio___1__2265a3f7.png"
                    alt=""
                    className="w-6 h-6 object-contain [transform:translate(-9.6%,1.2%)_scale(2)] pointer-events-none"
                  />
                </div>
              </div>

              {/* LEFT COLUMN: Compact Welcome Copy + 4 Featured Mini-Cards + CTAs */}
              <div className="lg:col-span-7 p-4 sm:p-5 lg:p-6 flex flex-col justify-between">
                <div>
                  <div className="mb-3">
                    <SheizaLogo variant="dark" />
                  </div>

                  <div className="w-10 h-0.5 bg-[#E9A000] mb-2.5" />

                  <h2
                    id="welcome-modal-heading"
                    className="font-display font-semibold text-lg sm:text-xl text-white leading-tight [text-wrap:balance] mb-1.5 pr-8 lg:pr-0"
                  >
                    Seja Bem-Vindo à Sheiza Servers.
                  </h2>

                  <p className="text-xs sm:text-[13px] font-medium text-[#E9A000] leading-snug mb-1">
                    Somos o parceiro estratégico para organizar, desenvolver e
                    fortalecer o seu negócio.
                  </p>

                  <p className="text-xs text-white/75 leading-relaxed mb-4">
                    Descubra as nossas soluções empresariais e conheça como podemos
                    apoiar o crescimento da sua organização.
                  </p>

                  {/* 4 Featured Services Mini-Cards */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-4">
                    {featuredServices.map((service) => (
                      <a
                        key={service.slug}
                        href={service.route}
                        onClick={(e) => {
                          e.preventDefault();
                          handleNavigate(service.route);
                        }}
                        className="group p-2.5 sm:p-3 bg-[#071630] hover:bg-[#0B1933] border border-[#D6A23A]/30 hover:border-[#E9A000] rounded-[12px] transition-all duration-200 hover:-translate-y-0.5 flex items-start gap-2.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E9A000]"
                      >
                        <div className="w-7 h-7 shrink-0 flex items-center justify-center rounded-[7px] bg-[#020B24] border border-[#D6A23A]/40 text-[#E9A000] group-hover:border-[#E9A000] transition-colors mt-0.5">
                          <ServiceIcon iconKey={service.iconKey} className="w-3.5 h-3.5" />
                        </div>
                        <div className="min-w-0">
                          <h3 className="font-display font-bold text-[13px] text-white group-hover:text-[#E9A000] transition-colors leading-snug mb-0.5">
                            {service.title}
                          </h3>
                          <p className="text-[11px] text-white/65 leading-snug line-clamp-1">
                            {service.shortDescription}
                          </p>
                        </div>
                      </a>
                    ))}
                  </div>
                </div>

                {/* Modal Actions */}
                <div className="flex flex-wrap items-center gap-2.5 pt-3 border-t border-white/10">
                  <button
                    type="button"
                    onClick={() => handleNavigate('/servicos')}
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 bg-[#E9A000] hover:bg-[#D6A23A] text-[#020B24] font-semibold text-[11px] tracking-wider uppercase rounded-[8px] shadow-md shadow-black/25 hover:-translate-y-0.5 transition-all duration-200 cursor-pointer whitespace-nowrap"
                  >
                    <span>Explorar os Nossos Serviços</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleNavigate('/contactos')}
                    className="inline-flex items-center justify-center px-4 py-2.5 border border-[#D6A23A]/45 hover:border-[#E9A000] text-white hover:text-[#E9A000] font-semibold text-[11px] tracking-wider uppercase rounded-[8px] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Fale Connosco
                  </button>
                </div>
              </div>

              {/* RIGHT COLUMN: Corporate Executive Photography (Desktop) */}
              <div className="hidden lg:block lg:col-span-5 relative min-h-[340px]">
                <CorporateImage
                  src={CORPORATE_IMAGES.aboutConsultation}
                  alt="Consultores da Sheiza Servers em reunião estratégica em Maputo"
                  priority
                  className="w-full h-full object-cover object-center"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#020B24]/80 via-[#020B24]/20 to-transparent"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#020B24] to-transparent"
                />
                <div className="absolute bottom-4 left-4 right-4">
                  <div
                    aria-hidden="true"
                    className="w-8 h-8 mb-2 rounded-[9px] bg-[#020B24]/85 backdrop-blur-sm border border-[#D6A23A]/45 flex items-center justify-center overflow-hidden shadow-md"
                  >
                    <img
                      src="/assets/aistudio/Nessita_Unhas_-_Ao_Domic_lio___1__2265a3f7.png"
                      alt=""
                      className="w-6 h-6 object-contain [transform:translate(-9.6%,1.2%)_scale(2)] pointer-events-none"
                    />
                  </div>
                  <p className="text-[10px] font-semibold tracking-widest uppercase text-[#E9A000] mb-0.5">
                    Maputo · Moçambique
                  </p>
                  <p className="text-[11px] text-white/85 leading-snug">
                    Consultoria Empresarial, Recursos Humanos, Contabilidade e
                    Auditoria para organizações exigentes.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
