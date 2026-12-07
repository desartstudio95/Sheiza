import { ArrowRight, Check } from 'lucide-react';
import { CorporateImage } from '../components/CorporateImage';
import { CurvedSeparator } from '../components/CurvedSeparator';
import { Reveal } from '../components/Reveal';
import { ServiceIcon } from '../components/ServiceIcon';
import { CORPORATE_IMAGES } from '../data/company';
import { CORPORATE_SERVICES } from '../data/services';
import { useRouter } from '../router/RouterContext';

export function ServicesPage() {
  const { navigate } = useRouter();

  const scrollToService = (slug: string) => {
    const el = document.getElementById(slug);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div>
      {/* Hero */}
      <section className="bg-[#020B24] text-white pt-24 sm:pt-28 lg:pt-30 pb-4">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
          <div className="max-w-2xl mb-7">
            <div className="w-14 h-0.5 bg-[#E9A000] mb-4" />
            <p className="text-[11px] font-semibold tracking-widest uppercase text-[#D6A23A] mb-2">
              Soluções Empresariais Integradas
            </p>
            <h1 className="font-display font-semibold text-2xl sm:text-3xl lg:text-4xl text-white [text-wrap:balance] mb-4">
              Serviços Especializados Para Cada Fase do Seu Negócio.
            </h1>
            <p className="text-sm sm:text-base text-white/80 leading-relaxed">
              Da formalização societária à gestão de recursos humanos, contabilidade,
              auditoria, mentoria comercial e organização administrativa.
            </p>
          </div>

          {/* Quick-Jump Service Directory */}
          <div
            aria-label="Índice rápido de serviços"
            className="flex flex-wrap gap-2 pt-2"
          >
            {CORPORATE_SERVICES.map((service) => (
              <button
                key={service.slug}
                type="button"
                onClick={() => scrollToService(service.slug)}
                className="px-3.5 py-2 bg-[#071630] hover:bg-[#0B1933] border border-[#D6A23A]/30 hover:border-[#E9A000] text-xs font-medium text-white/90 hover:text-[#E9A000] rounded-[8px] transition-colors cursor-pointer whitespace-nowrap"
              >
                <span className="font-mono text-[#D6A23A] mr-1.5">{service.index}</span>
                {service.title}
              </button>
            ))}
          </div>
        </div>
        <CurvedSeparator fillColor="#FFFFFF" />
      </section>

      {/* Detailed Service Sections with varied visual treatments */}
      <section className="bg-white py-10 lg:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 lg:space-y-12">
          {CORPORATE_SERVICES.map((service, idx) => {
            const isDarkBlock = idx % 2 === 1;

            return (
              <Reveal key={service.slug}>
                <article
                  id={service.slug}
                  className={`scroll-mt-24 p-6 sm:p-8 lg:p-9 border rounded-[16px] transition-all duration-200 ${
                    isDarkBlock
                      ? 'bg-[#020B24] text-white border-[#D6A23A]/40 shadow-xl shadow-black/20'
                      : 'bg-[#F5F6F8] text-[#111827] border-[#E8EBF0] shadow-sm'
                  }`}
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
                    {/* Left Overview */}
                    <div className="lg:col-span-5">
                      <div className="flex items-center gap-4 mb-5">
                        <div
                          className={`w-11 h-11 flex items-center justify-center border rounded-[10px] ${
                            isDarkBlock
                              ? 'bg-[#071630] border-[#D6A23A]/45 text-[#E9A000]'
                              : 'bg-[#020B24] border-[#020B24] text-[#E9A000]'
                          }`}
                        >
                          <ServiceIcon iconKey={service.iconKey} className="w-5 h-5" />
                        </div>
                        <span className="text-xs font-mono tabular-nums font-semibold text-[#D6A23A]">
                          ÁREA {service.index}
                        </span>
                      </div>

                      <h2
                        className={`font-display font-semibold text-xl sm:text-2xl mb-3 ${
                          isDarkBlock ? 'text-white' : 'text-[#020B24]'
                        }`}
                      >
                        {service.title}
                      </h2>

                      <p
                        className={`text-sm sm:text-base leading-relaxed mb-6 ${
                          isDarkBlock ? 'text-white/80' : 'text-[#111827]/80'
                        }`}
                      >
                        {service.fullIntro}
                      </p>

                      <div
                        className={`mb-6 overflow-hidden rounded-[12px] border ${
                          isDarkBlock ? 'border-[#D6A23A]/30' : 'border-[#E8EBF0]'
                        }`}
                      >
                        <CorporateImage
                          src={CORPORATE_IMAGES[service.imageKey]}
                          alt={service.imageAlt}
                          className="w-full h-44 object-cover object-[center_20%]"
                        />
                      </div>

                      <div className="flex flex-wrap gap-3">
                        <button
                          type="button"
                          onClick={() =>
                            navigate(
                              `/contactos?servico=${encodeURIComponent(service.title)}`
                            )
                          }
                          className="inline-flex items-center gap-2 px-5 py-3 bg-[#E9A000] hover:bg-[#D6A23A] text-[#020B24] font-semibold text-xs tracking-wider uppercase rounded-[9px] shadow-sm hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
                        >
                          <span>Solicitar Serviço</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => navigate(service.route)}
                          className={`inline-flex items-center gap-2 px-5 py-3 border font-semibold text-xs tracking-wider uppercase rounded-[9px] hover:-translate-y-0.5 transition-all duration-200 cursor-pointer ${
                            isDarkBlock
                              ? 'border-white/25 hover:border-[#E9A000] text-white'
                              : 'border-[#020B24]/25 hover:border-[#020B24] text-[#020B24]'
                          }`}
                        >
                          <span>Detalhes</span>
                        </button>
                      </div>
                    </div>

                    {/* Right Scope List */}
                    <div className="lg:col-span-7">
                      <div
                        className={`p-6 sm:p-7 border rounded-[14px] ${
                          isDarkBlock
                            ? 'bg-[#071630] border-white/10'
                            : 'bg-white border-[#E8EBF0]'
                        }`}
                      >
                        <h3
                          className={`font-semibold text-xs uppercase tracking-widest mb-5 ${
                            isDarkBlock ? 'text-[#E9A000]' : 'text-[#D6A23A]'
                          }`}
                        >
                          Âmbito de Actuação
                        </h3>
                        {service.scopeGroups && service.scopeGroups.length > 0 ? (
                          <div className="space-y-5">
                            {service.scopeGroups.map((group, groupIdx) => (
                              <div
                                key={group.title}
                                className={
                                  groupIdx > 0
                                    ? `pt-4 border-t ${
                                        isDarkBlock
                                          ? 'border-white/10'
                                          : 'border-[#E8EBF0]'
                                      }`
                                    : ''
                                }
                              >
                                <h4
                                  className={`text-[11px] font-semibold uppercase tracking-wider mb-2.5 ${
                                    isDarkBlock ? 'text-[#D6A23A]' : 'text-[#020B24]/70'
                                  }`}
                                >
                                  {group.title}
                                </h4>
                                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5">
                                  {group.items.map((item) => (
                                    <li
                                      key={item}
                                      className="flex items-start gap-2.5 text-sm"
                                    >
                                      <Check className="w-4 h-4 text-[#E9A000] shrink-0 mt-0.5" />
                                      <span
                                        className={
                                          isDarkBlock
                                            ? 'text-white/85'
                                            : 'text-[#111827]/85'
                                        }
                                      >
                                        {item}
                                      </span>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            ))}
                          </div>
                        ) : (
                          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3.5">
                            {service.scopeItems.map((item) => (
                              <li key={item} className="flex items-start gap-2.5 text-sm">
                                <Check className="w-4 h-4 text-[#E9A000] shrink-0 mt-0.5" />
                                <span
                                  className={
                                    isDarkBlock ? 'text-white/85' : 'text-[#111827]/85'
                                  }
                                >
                                  {item}
                                </span>
                              </li>
                            ))}
                          </ul>
                        )}
                        <p
                          className={`mt-6 pt-5 border-t text-xs leading-relaxed ${
                            isDarkBlock
                              ? 'border-white/10 text-white/65'
                              : 'border-[#E8EBF0] text-[#111827]/65'
                          }`}
                        >
                          {service.deliverablesNote}
                        </p>
                      </div>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>
    </div>
  );
}
