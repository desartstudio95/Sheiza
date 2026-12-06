import { ArrowRight } from 'lucide-react';
import { CORPORATE_IMAGES } from '../data/company';
import { CORPORATE_SERVICES } from '../data/services';
import { useRouter } from '../router/RouterContext';
import { CorporateImage } from './CorporateImage';
import { Reveal } from './Reveal';
import { ServiceIcon } from './ServiceIcon';

const FEATURED_SLUGS = [
  'consultoria-empresarial',
  'legalizacao-de-empresas',
  'recursos-humanos',
  'contabilidade',
];

export function FeaturedServicesBanner() {
  const { navigate } = useRouter();
  const featuredServices = CORPORATE_SERVICES.filter((s) =>
    FEATURED_SLUGS.includes(s.slug)
  );

  return (
    <section
      aria-labelledby="featured-solutions-banner-heading"
      className="bg-[#F5F6F8] text-[#111827] py-12 lg:py-16 border-y border-[#E8EBF0]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="bg-[#020B24] text-white rounded-[16px] border border-[#D6A23A]/40 shadow-xl shadow-black/15 overflow-hidden">
            {/* Top Split Intro & Corporate Photography */}
            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
              <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-center">
                <div className="w-12 h-0.5 bg-[#E9A000] mb-4" />
                <p className="text-xs font-semibold tracking-widest uppercase text-[#D6A23A] mb-2">
                  Áreas Nucleares de Actuação
                </p>
                <h2
                  id="featured-solutions-banner-heading"
                  className="font-display font-semibold text-xl sm:text-2xl lg:text-[1.85rem] text-white leading-tight [text-wrap:balance] mb-3"
                >
                  Descubra as Nossas Soluções.
                </h2>
                <p className="text-sm sm:text-base text-white/80 leading-relaxed max-w-xl mb-6">
                  Serviços integrados para apoiar a gestão, organização e crescimento
                  da sua empresa.
                </p>
                <div>
                  <button
                    type="button"
                    onClick={() => navigate('/servicos')}
                    className="inline-flex items-center gap-2 px-5 py-3 bg-[#E9A000] hover:bg-[#D6A23A] text-[#020B24] font-semibold text-xs tracking-wider uppercase rounded-[9px] shadow-md shadow-black/25 hover:-translate-y-0.5 transition-all duration-200 cursor-pointer whitespace-nowrap"
                  >
                    <span>Ver Todos os Serviços</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="lg:col-span-5 relative min-h-[200px] sm:min-h-[240px]">
                <CorporateImage
                  src={CORPORATE_IMAGES.heroExecutives}
                  alt="Consultores da Sheiza Servers em atendimento empresarial"
                  className="w-full h-full object-cover object-top"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-[#020B24] via-[#020B24]/45 to-transparent"
                />
              </div>
            </div>

            {/* Bottom Horizontal Strip: 4 Featured Service Categories */}
            <div className="border-t border-[#D6A23A]/20 bg-[#071630]/80 p-4 sm:p-5 lg:px-8 lg:py-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {featuredServices.map((service) => (
                  <a
                    key={service.slug}
                    href={service.route}
                    onClick={(e) => {
                      e.preventDefault();
                      navigate(service.route);
                    }}
                    className="group p-3.5 bg-[#020B24]/85 hover:bg-[#0B1933] border border-[#D6A23A]/25 hover:border-[#E9A000] rounded-[14px] transition-all duration-200 hover:-translate-y-0.5 flex flex-col justify-between focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E9A000]"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-2.5">
                        <div className="w-8 h-8 flex items-center justify-center bg-[#071630] border border-[#D6A23A]/40 group-hover:border-[#E9A000] text-[#E9A000] rounded-[8px] transition-transform duration-200 group-hover:scale-105">
                          <ServiceIcon iconKey={service.iconKey} className="w-3.5 h-3.5" />
                        </div>
                        <ArrowRight className="w-3.5 h-3.5 text-[#D6A23A]/65 group-hover:text-[#E9A000] transition-transform duration-200 group-hover:translate-x-0.5" />
                      </div>
                      <h3 className="font-display font-bold text-[15px] text-white mb-1 group-hover:text-[#E9A000] transition-colors">
                        {service.title}
                      </h3>
                      <p className="text-xs text-white/70 leading-relaxed line-clamp-2">
                        {service.shortDescription}
                      </p>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
