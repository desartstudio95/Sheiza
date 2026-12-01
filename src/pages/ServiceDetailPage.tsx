import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import { CorporateImage } from '../components/CorporateImage';
import { CurvedSeparator } from '../components/CurvedSeparator';
import { Reveal } from '../components/Reveal';
import { ServiceIcon } from '../components/ServiceIcon';
import { APPROACH_STAGES, CORPORATE_IMAGES } from '../data/company';
import { PORTFOLIO_PROJECTS } from '../data/portfolio';
import { CORPORATE_SERVICES, CorporateService } from '../data/services';
import { useRouter } from '../router/RouterContext';

interface ServiceDetailPageProps {
  service: CorporateService;
}

export function ServiceDetailPage({ service }: ServiceDetailPageProps) {
  const { navigate } = useRouter();

  const relatedProjects = PORTFOLIO_PROJECTS.filter((project) =>
    project.servicesProvided.some((sp) => {
      const lowerSp = sp.toLowerCase();
      const lowerTitle = service.title.toLowerCase();
      if (lowerTitle.includes('legaliza')) return lowerSp.includes('legaliza');
      if (lowerTitle.includes('recursos')) return lowerSp.includes('recursos') || lowerSp.includes('pessoal');
      if (lowerTitle.includes('contabilidade')) return lowerSp.includes('contabilidade');
      if (lowerTitle.includes('auditoria')) return lowerSp.includes('auditoria');
      if (lowerTitle.includes('consultoria')) return lowerSp.includes('consultoria');
      return false;
    })
  );

  const otherServices = CORPORATE_SERVICES.filter((s) => s.slug !== service.slug);

  return (
    <div>
      {/* Hero */}
      <section className="bg-[#020B24] text-white pt-32 lg:pt-40 pb-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-14">
          <button
            type="button"
            onClick={() => navigate('/servicos')}
            className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-[#D6A23A] hover:text-white transition-colors mb-6 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Todos os Serviços</span>
          </button>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-xs font-mono tabular-nums text-[#E9A000]">
                  SERVIÇO {service.index}
                </span>
                <span className="text-white/30">·</span>
                <span className="text-xs uppercase tracking-widest text-white/70">
                  Sheiza Servers S.U. Lda
                </span>
              </div>
              <h1 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-white [text-wrap:balance] mb-6">
                {service.title}
              </h1>
              <p className="text-base sm:text-lg text-white/80 leading-relaxed mb-8 max-w-2xl">
                {service.fullIntro}
              </p>
              <button
                type="button"
                onClick={() =>
                  navigate(`/contactos?servico=${encodeURIComponent(service.title)}`)
                }
                className="inline-flex items-center gap-2.5 px-7 py-4 bg-[#E9A000] hover:bg-[#D6A23A] text-[#020B24] font-semibold text-xs tracking-wider uppercase rounded-[9px] shadow-md shadow-black/25 hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
              >
                <span>Solicitar {service.title}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="lg:col-span-5">
              <div className="border border-[#D6A23A]/35 p-2 bg-[#071630] rounded-[14px] shadow-xl shadow-black/30">
                <CorporateImage
                  src={CORPORATE_IMAGES[service.imageKey]}
                  alt={service.title}
                  priority
                  className="w-full h-64 sm:h-80 object-cover rounded-[10px]"
                />
              </div>
            </div>
          </div>
        </div>
        <CurvedSeparator fillColor="#FFFFFF" />
      </section>

      {/* Scope Breakdown */}
      <section className="bg-white text-[#111827] py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-5">
              <Reveal>
                <div className="w-14 h-14 flex items-center justify-center bg-[#020B24] text-[#E9A000] rounded-[12px] mb-6">
                  <ServiceIcon iconKey={service.iconKey} className="w-7 h-7" />
                </div>
                <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#020B24] mb-4 [text-wrap:balance]">
                  O Que Incluímos Neste Serviço
                </h2>
                <p className="text-base text-[#111827]/75 leading-relaxed mb-6">
                  {service.deliverablesNote}
                </p>
                <p className="text-sm text-[#111827]/70 leading-relaxed">
                  {service.shortDescription}
                </p>
              </Reveal>
            </div>

            <div className="lg:col-span-7">
              <Reveal delay={0.06}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {service.scopeItems.map((item) => (
                    <div
                      key={item}
                      className="p-5 bg-[#F3F4F6] border border-[#E8EBF0] rounded-[12px] flex items-start gap-3"
                    >
                      <CheckCircle2 className="w-5 h-5 text-[#E9A000] shrink-0 mt-0.5" />
                      <span className="text-sm font-medium text-[#020B24]">{item}</span>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Execution Methodology */}
      <section className="bg-[#071630] text-white py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold tracking-widest uppercase text-[#E9A000] mb-2">
              Como Executamos
            </p>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-white">
              Metodologia Aplicada ao Seu Negócio
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {APPROACH_STAGES.map((stage) => (
              <div
                key={stage.step}
                className="p-6 bg-[#020B24] border border-[#D6A23A]/30 rounded-[14px] shadow-lg shadow-black/20"
              >
                <span className="block text-xs font-mono tabular-nums text-[#E9A000] font-bold mb-2">
                  {stage.step}
                </span>
                <h3 className="font-display font-bold text-lg text-white mb-2">
                  {stage.title}
                </h3>
                <p className="text-sm text-white/75 leading-relaxed">
                  {stage.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related Portfolio Projects if any */}
      {relatedProjects.length > 0 && (
        <section className="bg-[#F3F4F6] text-[#111827] py-16 lg:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-10">
              <p className="text-xs font-semibold tracking-widest uppercase text-[#D6A23A] mb-2">
                Experiência Documentada
              </p>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#020B24]">
                Projectos Relacionados
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedProjects.map((project) => (
                <article
                  key={project.slug}
                  className="bg-white border border-[#E8EBF0] hover:border-[#D6A23A] p-6 rounded-[16px] shadow-sm hover:shadow-md transition-all duration-200 flex flex-col justify-between"
                >
                  <div>
                    <h3 className="font-display font-bold text-lg text-[#020B24] mb-1.5">
                      {project.clientName}
                    </h3>
                    <p className="text-xs font-medium text-[#D6A23A] mb-3">
                      {project.servicesProvided.join(' · ')}
                    </p>
                    <p className="text-sm text-[#111827]/75 leading-relaxed mb-5">
                      {project.shortDescription}
                    </p>
                  </div>
                  <a
                    href={`/portfolio/${project.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      navigate(`/portfolio/${project.slug}`);
                    }}
                    className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-[#020B24] hover:text-[#E9A000] transition-colors"
                  >
                    <span>Ver Caso</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#E9A000]" />
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Other Services Navigation */}
      <section className="bg-white py-14 border-t border-[#E8EBF0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="font-display font-bold text-sm uppercase tracking-wider text-[#020B24] mb-6">
            Explore Outros Serviços
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {otherServices.map((other) => (
              <a
                key={other.slug}
                href={other.route}
                onClick={(e) => {
                  e.preventDefault();
                  navigate(other.route);
                }}
                className="p-4 border border-[#E8EBF0] hover:border-[#D6A23A] bg-[#F3F4F6]/60 hover:bg-white transition-all duration-200 rounded-[12px] flex items-center justify-between"
              >
                <span className="font-display font-semibold text-sm text-[#020B24]">
                  {other.title}
                </span>
                <ArrowRight className="w-4 h-4 text-[#E9A000]" />
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
