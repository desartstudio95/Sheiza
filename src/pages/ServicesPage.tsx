import { ArrowRight, Check } from 'lucide-react';
import { CurvedSeparator } from '../components/CurvedSeparator';
import { Reveal } from '../components/Reveal';
import { ServiceIcon } from '../components/ServiceIcon';
import { CORPORATE_SERVICES } from '../data/services';
import { useRouter } from '../router/RouterContext';

export function ServicesPage() {
  const { navigate } = useRouter();

  return (
    <div>
      {/* Hero */}
      <section className="bg-[#020B24] text-white pt-32 lg:pt-40 pb-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
          <div className="max-w-3xl">
            <div className="w-16 h-0.5 bg-[#E9A000] mb-6" />
            <p className="text-xs font-semibold tracking-widest uppercase text-[#D6A23A] mb-3">
              Soluções Empresariais Integradas
            </p>
            <h1 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-white [text-wrap:balance] mb-6">
              SERVIÇOS ESPECIALIZADOS PARA CADA FASE DO SEU NEGÓCIO.
            </h1>
            <p className="text-base sm:text-lg text-white/80 leading-relaxed">
              Da formalização societária à gestão de recursos humanos, contabilidade,
              auditoria, mentoria comercial e organização administrativa.
            </p>
          </div>
        </div>
        <CurvedSeparator fillColor="#FFFFFF" />
      </section>

      {/* Detailed Service Sections with subtle alternating visual treatments */}
      <section className="bg-white py-12 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 lg:space-y-16">
          {CORPORATE_SERVICES.map((service, idx) => {
            const isDarkBlock = idx % 2 === 1;

            return (
              <Reveal key={service.slug}>
                <article
                  id={service.slug}
                  className={`p-7 sm:p-10 lg:p-12 border rounded-[14px] transition-all duration-200 ${
                    isDarkBlock
                      ? 'bg-[#020B24] text-white border-[#D6A23A]/35 shadow-xl shadow-black/20'
                      : 'bg-[#F3F4F6] text-[#111827] border-[#E8EBF0] shadow-sm'
                  }`}
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                    {/* Left Overview */}
                    <div className="lg:col-span-5">
                      <div className="flex items-center gap-4 mb-5">
                        <div
                          className={`w-12 h-12 flex items-center justify-center border rounded-[10px] ${
                            isDarkBlock
                              ? 'bg-[#071630] border-[#D6A23A]/45 text-[#E9A000]'
                              : 'bg-[#020B24] border-[#020B24] text-[#E9A000]'
                          }`}
                        >
                          <ServiceIcon iconKey={service.iconKey} className="w-6 h-6" />
                        </div>
                        <span className="text-xs font-mono tabular-nums font-semibold text-[#D6A23A]">
                          ÁREA {service.index}
                        </span>
                      </div>

                      <h2
                        className={`font-display font-bold text-2xl sm:text-3xl mb-4 ${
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
                        className={`p-6 sm:p-8 border rounded-[12px] ${
                          isDarkBlock
                            ? 'bg-[#071630] border-white/10'
                            : 'bg-white border-[#E8EBF0]'
                        }`}
                      >
                        <h3
                          className={`font-display font-bold text-xs uppercase tracking-widest mb-5 ${
                            isDarkBlock ? 'text-[#E9A000]' : 'text-[#D6A23A]'
                          }`}
                        >
                          Âmbito de Actuação
                        </h3>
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
