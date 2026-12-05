import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { CurvedSeparator } from '../components/CurvedSeparator';
import { Reveal } from '../components/Reveal';
import {
  PORTFOLIO_FILTERS,
  PORTFOLIO_PROJECTS,
  PortfolioFilterCategory,
} from '../data/portfolio';
import { useRouter } from '../router/RouterContext';

export function PortfolioPage() {
  const { navigate } = useRouter();
  const [activeFilter, setActiveFilter] = useState<PortfolioFilterCategory>('Todos');

  const filteredProjects =
    activeFilter === 'Todos'
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((project) =>
          project.filterCategories.includes(activeFilter)
        );

  return (
    <div>
      {/* Hero */}
      <section className="bg-[#020B24] text-white pt-24 sm:pt-28 lg:pt-30 pb-4">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
          <div className="max-w-2xl">
            <div className="w-14 h-0.5 bg-[#E9A000] mb-4" />
            <p className="text-[11px] font-semibold tracking-widest uppercase text-[#D6A23A] mb-2">
              Portfólio Corporativo
            </p>
            <h1 className="font-display font-semibold text-2xl sm:text-3xl lg:text-4xl text-white [text-wrap:balance] mb-4">
              Experiência que Fortalece Empresas.
            </h1>
            <p className="text-sm sm:text-base text-white/80 leading-relaxed">
              Conheça algumas das organizações que confiaram na Sheiza Servers para
              apoiar diferentes áreas da sua actividade em Moçambique.
            </p>
          </div>
        </div>
        <CurvedSeparator fillColor="#F5F6F8" />
      </section>

      {/* Filter & Grid */}
      <section className="bg-[#F5F6F8] text-[#111827] py-10 lg:py-16 min-h-[55vh]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Interactive Category Filter Bar */}
          <div className="mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2">
              {PORTFOLIO_FILTERS.map((category) => {
                const isSelected = activeFilter === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setActiveFilter(category)}
                    aria-pressed={isSelected}
                    className={`px-3.5 py-2 text-xs font-semibold tracking-wider uppercase rounded-[8px] border transition-all duration-200 cursor-pointer whitespace-nowrap shrink-0 ${
                      isSelected
                        ? 'bg-[#020B24] text-[#E9A000] border-[#020B24] shadow-sm'
                        : 'bg-white text-[#020B24]/80 border-[#E8EBF0] hover:border-[#D6A23A] hover:text-[#020B24]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            <p className="text-xs font-medium text-[#111827]/60 tabular-nums shrink-0">
              A apresentar {filteredProjects.length} de {PORTFOLIO_PROJECTS.length}{' '}
              {PORTFOLIO_PROJECTS.length === 1 ? 'projecto' : 'projectos'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredProjects.map((project, idx) => (
              <Reveal key={project.slug} delay={idx * 0.03}>
                <article className="h-full bg-white border border-[#E8EBF0] hover:border-[#D6A23A] p-5 sm:p-6 flex flex-col justify-between transition-all duration-200 rounded-[16px] shadow-sm hover:shadow-md hover:-translate-y-0.5">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <h2 className="font-display font-bold text-lg text-[#020B24] tracking-tight">
                        {project.clientName}
                      </h2>
                    </div>

                    <p className="text-xs font-semibold text-[#D6A23A] mb-4 leading-relaxed">
                      {project.servicesProvided.join(' · ')}
                    </p>

                    <p className="text-sm text-[#111827]/80 leading-relaxed mb-6">
                      {project.shortDescription}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#E8EBF0] flex items-center justify-between">
                    <a
                      href={`/portfolio/${project.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        navigate(`/portfolio/${project.slug}`);
                      }}
                      className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-[#020B24] hover:text-[#E9A000] transition-colors group"
                    >
                      <span>Ver Projecto</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#E9A000] transition-transform group-hover:translate-x-1" />
                    </a>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="bg-[#020B24] text-white py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div>
            <h2 className="font-display font-semibold text-xl sm:text-2xl text-white mb-1.5">
              Precisa de Apoio Especializado Para a Sua Organização?
            </h2>
            <p className="text-sm text-white/75">
              Fale connosco para estruturar uma solução ajustada à realidade da sua
              empresa.
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate('/contactos')}
            className="inline-flex items-center gap-2 px-5 py-3 bg-[#E9A000] hover:bg-[#D6A23A] text-[#020B24] font-semibold text-xs tracking-wider uppercase rounded-[9px] shadow-md shadow-black/25 hover:-translate-y-0.5 transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Solicitar Consultoria</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>
    </div>
  );
}
