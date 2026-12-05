import { ArrowLeft, ArrowRight, CheckCircle2, ChevronRight } from 'lucide-react';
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

  const currentIdx = CORPORATE_SERVICES.findIndex((s) => s.slug === service.slug);
  const prevService =
    currentIdx > 0
      ? CORPORATE_SERVICES[currentIdx - 1]
      : CORPORATE_SERVICES[CORPORATE_SERVICES.length - 1];
  const nextService =
    currentIdx >= 0 && currentIdx < CORPORATE_SERVICES.length - 1
      ? CORPORATE_SERVICES[currentIdx + 1]
      : CORPORATE_SERVICES[0];

  const relatedProjects = PORTFOLIO_PROJECTS.filter((project) =>
    project.servicesProvided.some((sp) => {
      const lowerSp = sp.toLowerCase();
      const lowerTitle = service.title.toLowerCase();
      if (lowerTitle.includes('legaliza')) return lowerSp.includes('legaliza');
      if (lowerTitle.includes('recursos'))
        return lowerSp.includes('recursos') || lowerSp.includes('pessoal');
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
      <section className="bg-[#020B24] text-white pt-24 sm:pt-28 lg:pt-30 pb-4">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 text-xs text-white/65 mb-5"
          >
            <button
              type="button"
              onClick={() => navigate('/')}
              className="hover:text-[#E9A000] transition-colors cursor-pointer"
            >
              Início
            </button>
            <ChevronRight className="w-3.5 h-3.5 text-white/40" />
            <button
              type="button"
              onClick={() => navigate('/servicos')}
              className="hover:text-[#E9A000] transition-colors cursor-pointer"
            >
              Serviços
            </button>
            <ChevronRight className="w-3.5 h-3.5 text-white/40" />
            <span className="text-[#E9A000] font-medium">{service.title}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3 mb-3">
                <span className="text-xs font-mono tabular-nums text-[#E9A000]">
                  SERVIÇO {service.index}
                </span>
                <span className="text-white/30">·</span>
                <span className="text-xs uppercase tracking-widest text-white/70">
                  Sheiza Servers S.U. Lda
                </span>
              </div>
              <h1 className="font-display font-semibold text-2xl sm:text-3xl lg:text-4xl text-white [text-wrap:balance] mb-4">
                {service.title}
              </h1>
              <p className="text-sm sm:text-base text-white/80 leading-relaxed mb-6 max-w-xl">
                {service.fullIntro}
              </p>
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() =>
                    navigate(`/contactos?servico=${encodeURIComponent(service.title)}`)
                  }
                  className="inline-flex items-center gap-2 px-5 py-3 bg-[#E9A000] hover:bg-[#D6A23A] text-[#020B24] font-semibold text-xs tracking-wider uppercase rounded-[9px] shadow-md shadow-black/25 hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
                >
                  <span>Solicitar {service.title}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/servicos')}
                  className="inline-flex items-center gap-2 px-5 py-3 border border-white/25 hover:border-[#E9A000] text-white font-semibold text-xs tracking-wider uppercase rounded-[9px] transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Todos os Serviços</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="border border-[#D6A23A]/40 p-1.5 bg-[#071630] rounded-[16px] shadow-xl shadow-black/30">
                <CorporateImage
                  src={CORPORATE_IMAGES[service.imageKey]}
                  alt={service.title}
                  priority
                  className="w-full h-56 sm:h-64 object-cover rounded-[12px]"
                />
              </div>
            </div>
          </div>
        </div>
        <CurvedSeparator fillColor="#FFFFFF" />
      </section>

      {/* Scope Breakdown */}
      <section className="bg-white text-[#111827] py-12 lg:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
            <div className="lg:col-span-5">
              <Reveal>
                <div className="w-11 h-11 flex items-center justify-center bg-[#020B24] text-[#E9A000] rounded-[10px] mb-4">
                  <ServiceIcon iconKey={service.iconKey} className="w-5 h-5" />
                </div>
                <h2 className="font-display font-semibold text-xl sm:text-2xl text-[#020B24] mb-3 [text-wrap:balance]">
                  O Que Incluímos Neste Serviço
                </h2>
                <p className="text-base text-[#111827]/75 leading-relaxed mb-5">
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
                      className="p-4 sm:p-5 bg-[#F5F6F8] border border-[#E8EBF0] rounded-[14px] flex items-start gap-3"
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
      <section className="bg-[#071630] text-white py-12 lg:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-xl mb-8">
            <p className="text-xs font-semibold tracking-widest uppercase text-[#E9A000] mb-2">
              Como Executamos
            </p>
            <h2 className="font-display font-semibold text-xl sm:text-2xl text-white">
              Metodologia Aplicada ao Seu Negócio
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {APPROACH_STAGES.map((stage) => (
              <div
                key={stage.step}
                className="p-5 bg-[#020B24] border border-[#D6A23A]/35 rounded-[14px] shadow-lg shadow-black/20"
              >
                <span className="block text-xs font-mono tabular-nums text-[#E9A000] font-bold mb-2">
                  {stage.step}
                </span>
                <h3 className="font-display font-bold text-base text-white mb-1.5">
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
        <section className="bg-[#F5F6F8] text-[#111827] py-12 lg:py-16">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-8">
              <p className="text-xs font-semibold tracking-widest uppercase text-[#D6A23A] mb-2">
                Experiência Documentada
              </p>
              <h2 className="font-display font-semibold text-xl sm:text-2xl text-[#020B24]">
                Projectos Relacionados
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {relatedProjects.map((project) => (
                <article
                  key={project.slug}
                  className="bg-white border border-[#E8EBF0] hover:border-[#D6A23A] p-5 rounded-[16px] shadow-sm hover:shadow-md transition-all duration-200 flex flex-col justify-between"
                >
                  <div>
                    <h3 className="font-display font-bold text-base text-[#020B24] mb-1.5">
                      {project.clientName}
                    </h3>
                    <p className="text-xs font-medium text-[#D6A23A] mb-3">
                      {project.servicesProvided.join(' · ')}
                    </p>
                    <p className="text-sm text-[#111827]/75 leading-relaxed mb-4">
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

      {/* Prev/Next + Other Services Navigation */}
      <section className="bg-white py-10 border-t border-[#E8EBF0]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-8 mb-8 border-b border-[#E8EBF0]">
            <button
              type="button"
              onClick={() => navigate(prevService.route)}
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#020B24] hover:text-[#D6A23A] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4 text-[#E9A000]" />
              <span>Anterior: {prevService.title}</span>
            </button>
            <button
              type="button"
              onClick={() => navigate(nextService.route)}
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#020B24] hover:text-[#D6A23A] transition-colors cursor-pointer"
            >
              <span>Seguinte: {nextService.title}</span>
              <ArrowRight className="w-4 h-4 text-[#E9A000]" />
            </button>
          </div>

          <h3 className="font-semibold text-xs uppercase tracking-widest text-[#020B24] mb-5">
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
                className="p-4 border border-[#E8EBF0] hover:border-[#D6A23A] bg-[#F5F6F8] hover:bg-white transition-all duration-200 rounded-[14px] flex items-center justify-between"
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
