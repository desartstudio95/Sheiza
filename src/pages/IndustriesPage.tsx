import { ArrowRight } from 'lucide-react';
import { CurvedSeparator } from '../components/CurvedSeparator';
import { Reveal } from '../components/Reveal';
import { IndustryIcon } from '../components/ServiceIcon';
import { INDUSTRIES } from '../data/industries';
import { useRouter } from '../router/RouterContext';

export function IndustriesPage() {
  const { navigate } = useRouter();

  return (
    <div>
      {/* Hero */}
      <section className="bg-[#020B24] text-white pt-32 lg:pt-40 pb-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
          <div className="max-w-3xl">
            <div className="w-16 h-0.5 bg-[#E9A000] mb-6" />
            <p className="text-xs font-semibold tracking-widest uppercase text-[#D6A23A] mb-3">
              Sectores Económicos
            </p>
            <h1 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-white [text-wrap:balance] mb-6">
              SECTORES DE ACTUAÇÃO.
            </h1>
            <p className="text-base sm:text-lg text-white/80 leading-relaxed">
              Compreendemos os desafios de diferentes sectores em Moçambique e adaptamos
              as nossas soluções às exigências operacionais, legais e financeiras de cada
              organização.
            </p>
          </div>
        </div>
        <CurvedSeparator fillColor="#FFFFFF" />
      </section>

      {/* Industries Grid */}
      <section className="bg-white text-[#111827] py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
            {INDUSTRIES.map((industry, idx) => (
              <Reveal key={industry.id} delay={idx * 0.04}>
                <article className="h-full p-7 sm:p-8 bg-[#F3F4F6] border border-[#E8EBF0] hover:border-[#D6A23A] rounded-[14px] shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-4 mb-5">
                      <div className="w-12 h-12 flex items-center justify-center bg-[#020B24] text-[#E9A000] rounded-[10px] shrink-0">
                        <IndustryIcon iconKey={industry.iconKey} className="w-6 h-6" />
                      </div>
                      <h2 className="font-display font-bold text-xl text-[#020B24]">
                        {industry.name}
                      </h2>
                    </div>

                    <p className="text-sm sm:text-base text-[#111827]/80 leading-relaxed mb-6">
                      {industry.context}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#E8EBF0] flex flex-wrap items-center justify-between gap-3">
                    <span className="text-xs font-medium text-[#D6A23A]">
                      {industry.relevantServices.join(' · ')}
                    </span>
                    <button
                      type="button"
                      onClick={() => navigate('/contactos')}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider uppercase text-[#020B24] hover:text-[#E9A000] transition-colors cursor-pointer"
                    >
                      <span>Consultar</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#E9A000]" />
                    </button>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
