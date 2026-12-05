import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import { CurvedSeparator } from '../components/CurvedSeparator';
import { PORTFOLIO_PROJECTS, PortfolioProject } from '../data/portfolio';
import { useRouter } from '../router/RouterContext';

interface CaseStudyPageProps {
  project: PortfolioProject;
}

export function CaseStudyPage({ project }: CaseStudyPageProps) {
  const { navigate } = useRouter();
  const otherProjects = PORTFOLIO_PROJECTS.filter((p) => p.slug !== project.slug).slice(
    0,
    3
  );

  return (
    <div>
      {/* Hero */}
      <section className="bg-[#020B24] text-white pt-24 sm:pt-28 lg:pt-30 pb-4">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
          <button
            type="button"
            onClick={() => navigate('/portfolio')}
            className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-[#D6A23A] hover:text-white transition-colors mb-5 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Voltar ao Portfólio</span>
          </button>

          <div className="max-w-2xl">
            <p className="text-[11px] font-semibold tracking-widest uppercase text-[#E9A000] mb-2">
              Caso de Estudo · {project.filterCategories.join(' / ')}
            </p>
            <h1 className="font-display font-semibold text-2xl sm:text-3xl lg:text-4xl text-white mb-4">
              {project.clientName}
            </h1>
            <p className="text-sm font-medium text-[#D6A23A]">
              Serviços Prestados: {project.servicesProvided.join(' · ')}
            </p>
          </div>
        </div>
        <CurvedSeparator fillColor="#FFFFFF" />
      </section>

      {/* Case Content */}
      <section className="bg-white text-[#111827] py-12 lg:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
            <div className="lg:col-span-7 space-y-8">
              <div>
                <h2 className="font-display font-semibold text-xl sm:text-2xl text-[#020B24] mb-3">
                  Descrição do Projecto
                </h2>
                <p className="text-base text-[#111827]/80 leading-relaxed">
                  {project.shortDescription}
                </p>
              </div>

              <div>
                <h2 className="font-display font-bold text-2xl text-[#020B24] mb-5">
                  Actividades Desenvolvidas
                </h2>
                <ul className="space-y-3.5">
                  {project.activitiesPerformed.map((activity) => (
                    <li
                      key={activity}
                      className="p-4 bg-[#F3F4F6] border border-[#E8EBF0] rounded-[12px] flex items-start gap-3"
                    >
                      <CheckCircle2 className="w-5 h-5 text-[#E9A000] shrink-0 mt-0.5" />
                      <span className="text-sm sm:text-base text-[#020B24]">
                        {activity}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-6">
              <div className="p-7 bg-[#020B24] text-white border border-[#D6A23A]/35 rounded-[14px] shadow-lg shadow-black/20">
                <p className="text-xs font-semibold tracking-widest uppercase text-[#E9A000] mb-3">
                  Ficha do Projecto
                </p>
                <dl className="space-y-4 text-sm">
                  <div className="pb-3 border-b border-white/10">
                    <dt className="text-xs uppercase tracking-wider text-white/60 mb-1">
                      Cliente
                    </dt>
                    <dd className="font-semibold text-white">{project.clientName}</dd>
                  </div>
                  <div className="pb-3 border-b border-white/10">
                    <dt className="text-xs uppercase tracking-wider text-white/60 mb-1">
                      Categoria
                    </dt>
                    <dd className="font-medium text-white/90">
                      {project.filterCategories.join(' · ')}
                    </dd>
                  </div>
                  <div className="pb-3 border-b border-white/10">
                    <dt className="text-xs uppercase tracking-wider text-white/60 mb-1">
                      Serviços Prestados
                    </dt>
                    <dd className="font-medium text-[#E9A000]">
                      {project.servicesProvided.join(' · ')}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs uppercase tracking-wider text-white/60 mb-1">
                      Enquadramento Documentado
                    </dt>
                    <dd className="text-white/85 leading-relaxed">
                      {project.documentedOutcomes}
                    </dd>
                  </div>
                </dl>

                <div className="mt-7 pt-5 border-t border-white/10">
                  <button
                    type="button"
                    onClick={() => navigate('/contactos')}
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#E9A000] hover:bg-[#D6A23A] text-[#020B24] font-semibold text-xs tracking-wider uppercase rounded-[9px] shadow-md shadow-black/25 hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
                  >
                    <span>Solicitar Solução Semelhante</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Other Cases */}
      <section className="bg-[#F3F4F6] py-12 border-t border-[#E8EBF0]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display font-semibold text-lg sm:text-xl text-[#020B24] mb-5">
            Outros Projectos do Portfólio
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {otherProjects.map((other) => (
              <article
                key={other.slug}
                className="bg-white border border-[#E8EBF0] hover:border-[#D6A23A] p-5 rounded-[14px] shadow-sm hover:shadow-md transition-all duration-200 flex flex-col justify-between"
              >
                <div>
                  <h3 className="font-display font-bold text-base text-[#020B24] mb-1.5">
                    {other.clientName}
                  </h3>
                  <p className="text-xs font-medium text-[#D6A23A] mb-3">
                    {other.servicesProvided.join(' · ')}
                  </p>
                  <p className="text-sm text-[#111827]/75 line-clamp-3 mb-4">
                    {other.shortDescription}
                  </p>
                </div>
                <a
                  href={`/portfolio/${other.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate(`/portfolio/${other.slug}`);
                  }}
                  className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-[#020B24] hover:text-[#E9A000]"
                >
                  <span>Ver Projecto</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#E9A000]" />
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
