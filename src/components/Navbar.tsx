import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { motion, useReducedMotion, useScroll, useSpring } from 'motion/react';
import { CORPORATE_SERVICES } from '../data/services';
import { useScrollMeta } from '../hooks/useScrollDirection';
import { useRouter } from '../router/RouterContext';
import { SheizaLogo } from './SheizaLogo';

export function Navbar() {
  const { pathname, navigate } = useRouter();
  const { direction, scrollY } = useScrollMeta();
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const progressScaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    restDelta: 0.001,
  });

  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const scrolled = scrollY > 32;
  const hiddenOnDown =
    !shouldReduceMotion &&
    direction === 'down' &&
    scrollY > 140 &&
    !mobileOpen &&
    !servicesOpen;

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setServicesOpen(false);
        setMobileOpen(false);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setServicesOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onClickOutside);
    };
  }, []);

  const handleNav = (path: string) => {
    setServicesOpen(false);
    setMobileOpen(false);
    navigate(path);
  };

  const isActive = (target: string) => {
    if (target === '/') return pathname === '/';
    return pathname === target || pathname.startsWith(`${target}/`);
  };

  const navLinkClasses = (active: boolean) =>
    `relative py-1.5 text-[13px] font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E9A000] ${
      active ? 'text-[#E9A000]' : 'text-white/85 hover:text-white'
    }`;

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        hiddenOnDown ? '-translate-y-full' : 'translate-y-0'
      } ${
        scrolled || mobileOpen
          ? 'bg-[#020B24] lg:bg-[#020B24]/95 backdrop-blur-md border-b border-[#D6A23A]/20 shadow-lg shadow-black/20'
          : 'bg-[#020B24] lg:bg-transparent border-b border-[#D6A23A]/15 lg:border-transparent'
      }`}
    >
      {/* Hairline Gold Bi-Directional Reading Progress Thread */}
      {!shouldReduceMotion && (
        <motion.div
          aria-hidden="true"
          style={{ scaleX: progressScaleX }}
          className="absolute bottom-0 left-0 right-0 h-[2px] origin-left bg-gradient-to-r from-[#D6A23A] via-[#E9A000] to-[#F5C147] pointer-events-none"
        />
      )}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-14 md:h-16 flex items-center justify-between gap-6">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleNav('/');
          }}
          className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E9A000] shrink-0"
          aria-label="Sheiza Servers — Página Inicial"
        >
          <span className="hidden xl:inline-flex">
            <SheizaLogo variant="dark" />
          </span>
          <span className="inline-flex xl:hidden">
            <SheizaLogo variant="dark" compact />
          </span>
        </a>

        {/* Zone 2: Desktop Navigation Links */}
        <nav
          aria-label="Navegação Principal"
          className="hidden lg:flex items-center gap-5 xl:gap-6"
        >
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              handleNav('/');
            }}
            className={navLinkClasses(isActive('/'))}
          >
            Início
            {isActive('/') && (
              <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#E9A000]" />
            )}
          </a>

          <a
            href="/sobre-nos"
            onClick={(e) => {
              e.preventDefault();
              handleNav('/sobre-nos');
            }}
            className={navLinkClasses(isActive('/sobre-nos'))}
          >
            Sobre Nós
            {isActive('/sobre-nos') && (
              <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#E9A000]" />
            )}
          </a>

          <div
            ref={dropdownRef}
            className="relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <button
              type="button"
              onClick={() => setServicesOpen((prev) => !prev)}
              aria-expanded={servicesOpen}
              aria-haspopup="true"
              className={`${navLinkClasses(isActive('/servicos'))} inline-flex items-center gap-1.5 cursor-pointer`}
            >
              <span>Serviços</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-150 ${
                  servicesOpen ? 'rotate-180 text-[#E9A000]' : ''
                }`}
              />
              {isActive('/servicos') && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#E9A000]" />
              )}
            </button>

            {servicesOpen && (
              <div className="absolute left-1/2 -translate-x-1/2 top-full pt-3 w-[340px]">
                <div className="bg-[#071630] border border-[#D6A23A]/35 shadow-2xl shadow-black/40 p-2 rounded-[12px]">
                  <button
                    type="button"
                    onClick={() => handleNav('/servicos')}
                    className="w-full text-left px-3.5 py-2.5 text-xs font-semibold tracking-wider uppercase text-[#E9A000] hover:bg-white/5 border-b border-white/10 mb-1 transition-colors cursor-pointer"
                  >
                    Todos os Serviços
                  </button>
                  <div className="grid grid-cols-1 gap-0.5">
                    {CORPORATE_SERVICES.map((service) => (
                      <a
                        key={service.slug}
                        href={service.route}
                        onClick={(e) => {
                          e.preventDefault();
                          handleNav(service.route);
                        }}
                        className={`flex items-center justify-between px-3.5 py-2 text-sm transition-colors rounded-[8px] ${
                          pathname === service.route
                            ? 'bg-[#E9A000]/15 text-[#E9A000] font-medium'
                            : 'text-white/85 hover:text-white hover:bg-white/5'
                        }`}
                      >
                        <span>{service.title}</span>
                        <span className="text-[11px] font-mono tabular-nums text-[#D6A23A]/70">
                          {service.index}
                        </span>
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          <a
            href="/portfolio"
            onClick={(e) => {
              e.preventDefault();
              handleNav('/portfolio');
            }}
            className={navLinkClasses(isActive('/portfolio'))}
          >
            Portfólio
            {isActive('/portfolio') && (
              <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#E9A000]" />
            )}
          </a>

          <a
            href="/sectores-de-actuacao"
            onClick={(e) => {
              e.preventDefault();
              handleNav('/sectores-de-actuacao');
            }}
            className={navLinkClasses(isActive('/sectores-de-actuacao'))}
          >
            Sectores de Actuação
            {isActive('/sectores-de-actuacao') && (
              <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#E9A000]" />
            )}
          </a>

          <a
            href="/contactos"
            onClick={(e) => {
              e.preventDefault();
              handleNav('/contactos');
            }}
            className={navLinkClasses(isActive('/contactos'))}
          >
            Contactos
            {isActive('/contactos') && (
              <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#E9A000]" />
            )}
          </a>
        </nav>

        {/* Zone 3: Primary Action + Mobile Menu Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleNav('/contactos')}
            className="hidden lg:inline-flex items-center justify-center px-4 py-2 text-[11px] font-semibold tracking-wider uppercase bg-[#E9A000] text-[#020B24] hover:bg-[#D6A23A] transition-all duration-150 rounded-[8px] shadow-sm whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Solicitar Consultoria
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 text-white hover:text-[#E9A000] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#020B24] border-t border-white/10 max-h-[82vh] overflow-y-auto">
          <nav
            aria-label="Navegação Mobile"
            className="px-4 py-5 flex flex-col gap-1"
          >
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                handleNav('/');
              }}
              className={`px-3 py-3 text-base font-medium border-b border-white/5 ${
                isActive('/') ? 'text-[#E9A000]' : 'text-white/90'
              }`}
            >
              Início
            </a>
            <a
              href="/sobre-nos"
              onClick={(e) => {
                e.preventDefault();
                handleNav('/sobre-nos');
              }}
              className={`px-3 py-3 text-base font-medium border-b border-white/5 ${
                isActive('/sobre-nos') ? 'text-[#E9A000]' : 'text-white/90'
              }`}
            >
              Sobre Nós
            </a>

            <div className="border-b border-white/5">
              <button
                type="button"
                onClick={() => setMobileServicesOpen((prev) => !prev)}
                className={`w-full flex items-center justify-between px-3 py-3 text-base font-medium cursor-pointer ${
                  isActive('/servicos') ? 'text-[#E9A000]' : 'text-white/90'
                }`}
              >
                <span>Serviços</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${
                    mobileServicesOpen ? 'rotate-180 text-[#E9A000]' : ''
                  }`}
                />
              </button>
              {mobileServicesOpen && (
                <div className="pl-4 pb-3 flex flex-col gap-1">
                  <a
                    href="/servicos"
                    onClick={(e) => {
                      e.preventDefault();
                      handleNav('/servicos');
                    }}
                    className="px-3 py-2 text-sm font-semibold text-[#E9A000]"
                  >
                    Visão Geral dos Serviços
                  </a>
                  {CORPORATE_SERVICES.map((service) => (
                    <a
                      key={service.slug}
                      href={service.route}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNav(service.route);
                      }}
                      className={`px-3 py-2 text-sm ${
                        pathname === service.route
                          ? 'text-[#E9A000] font-medium'
                          : 'text-white/75'
                      }`}
                    >
                      {service.title}
                    </a>
                  ))}
                </div>
              )}
            </div>

            <a
              href="/portfolio"
              onClick={(e) => {
                e.preventDefault();
                handleNav('/portfolio');
              }}
              className={`px-3 py-3 text-base font-medium border-b border-white/5 ${
                isActive('/portfolio') ? 'text-[#E9A000]' : 'text-white/90'
              }`}
            >
              Portfólio
            </a>
            <a
              href="/sectores-de-actuacao"
              onClick={(e) => {
                e.preventDefault();
                handleNav('/sectores-de-actuacao');
              }}
              className={`px-3 py-3 text-base font-medium border-b border-white/5 ${
                isActive('/sectores-de-actuacao') ? 'text-[#E9A000]' : 'text-white/90'
              }`}
            >
              Sectores de Actuação
            </a>
            <a
              href="/contactos"
              onClick={(e) => {
                e.preventDefault();
                handleNav('/contactos');
              }}
              className={`px-3 py-3 text-base font-medium border-b border-white/5 ${
                isActive('/contactos') ? 'text-[#E9A000]' : 'text-white/90'
              }`}
            >
              Contactos
            </a>

            <div className="pt-4">
              <button
                type="button"
                onClick={() => handleNav('/contactos')}
                className="w-full py-3.5 px-5 text-sm font-semibold tracking-wider uppercase bg-[#E9A000] text-[#020B24] rounded-[9px] cursor-pointer"
              >
                Solicitar Consultoria
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
