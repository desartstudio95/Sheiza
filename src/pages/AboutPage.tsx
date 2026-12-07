import { ArrowRight, Building2, Compass, Eye, ShieldCheck } from 'lucide-react';
import { CorporateImage } from '../components/CorporateImage';
import { CurvedSeparator } from '../components/CurvedSeparator';
import { Reveal } from '../components/Reveal';
import { ParallaxMediaFrame } from '../components/ScrollMotion';
import { COMPANY_INFO, CORE_VALUES, CORPORATE_IMAGES } from '../data/company';
import { useRouter } from '../router/RouterContext';

export function AboutPage() {
  const { navigate } = useRouter();

  return (
    <div>
      {/* Hero */}
      <section className="bg-[#020B24] text-white pt-24 sm:pt-28 lg:pt-30 pb-4">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
          <div className="max-w-2xl">
            <div className="w-14 h-0.5 bg-[#E9A000] mb-4" />
            <p className="text-[11px] font-semibold tracking-widest uppercase text-[#D6A23A] mb-2">
              Perfil Institucional
            </p>
            <h1 className="font-display font-semibold text-2xl sm:text-3xl lg:text-4xl text-white [text-wrap:balance] mb-4">
              Conheça a Sheiza Servers.
            </h1>
            <p className="text-sm sm:text-base text-white/80 leading-relaxed">
              Parceira estratégica de empresas e empreendedores em Moçambique que procuram
              estruturar os seus negócios de forma profissional e sustentável.
            </p>
          </div>
        </div>
        <CurvedSeparator fillColor="#FFFFFF" />
      </section>

      {/* Introduction & Official Profile */}
      <section className="bg-white text-[#111827] py-12 lg:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-center">
              <Reveal variant="slide-left">
                <p className="text-xs font-semibold tracking-widest uppercase text-[#D6A23A] mb-2">
                  Posicionamento
                </p>
                <h2 className="font-display font-semibold text-xl sm:text-2xl lg:text-3xl text-[#020B24] mb-4 [text-wrap:balance]">
                  Soluções Integradas Para Todo o Ciclo Empresarial
                </h2>
                <div className="space-y-4 text-sm sm:text-base text-[#111827]/80 leading-relaxed mb-8">
                  <p>
                    A Sheiza Servers S.U. Lda posiciona-se como parceira estratégica de
                    empresas e empreendedores que procuram estruturar os seus negócios de
                    forma profissional e sustentável.
                  </p>
                  <p>
                    Apoiamos diferentes fases do ciclo empresarial — desde a constituição
                    e regularização da empresa até à organização administrativa, gestão de
                    pessoas, contabilidade, auditoria e desenvolvimento comercial.
                  </p>
                </div>

                {/* Official Company Profile Box */}
                <div className="bg-[#F5F6F8] border border-[#E8EBF0] p-6 sm:p-7 rounded-[14px] shadow-sm">
                  <div className="flex items-center gap-3 mb-5">
                    <Building2 className="w-5 h-5 text-[#E9A000]" />
                    <h3 className="font-semibold text-xs uppercase tracking-widest text-[#020B24]">
                      Identificação Oficial da Empresa
                    </h3>
                  </div>
                  <dl className="grid grid-cols-1 sm:grid-cols-2 gap-5 text-sm">
                    <div>
                      <dt className="text-xs uppercase tracking-wider text-[#111827]/60 mb-1">
                        Denominação Social
                      </dt>
                      <dd className="font-semibold text-[#020B24]">
                        {COMPANY_INFO.legalName}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs uppercase tracking-wider text-[#111827]/60 mb-1">
                        Forma Jurídica
                      </dt>
                      <dd className="font-semibold text-[#020B24]">
                        {COMPANY_INFO.legalStructure}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs uppercase tracking-wider text-[#111827]/60 mb-1">
                        NUIT
                      </dt>
                      <dd className="font-semibold text-[#020B24] tabular-nums">
                        {COMPANY_INFO.nuit}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs uppercase tracking-wider text-[#111827]/60 mb-1">
                        País
                      </dt>
                      <dd className="font-semibold text-[#020B24]">
                        {COMPANY_INFO.country}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs uppercase tracking-wider text-[#111827]/60 mb-1">
                        Sede
                      </dt>
                      <dd className="font-semibold text-[#020B24]">
                        {COMPANY_INFO.headquarters}
                      </dd>
                    </div>
                  </dl>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-5 flex">
              <Reveal variant="slide-right" delay={0.08} className="w-full">
                <div className="h-full min-h-[300px] border border-[#E8EBF0] p-1.5 bg-[#F5F6F8] rounded-[16px] shadow-sm">
                  <ParallaxMediaFrame className="w-full h-full rounded-[12px]">
                    <CorporateImage
                      src={CORPORATE_IMAGES.aboutConsultation}
                      alt="Reunião de consultoria estratégica da Sheiza Servers"
                      className="w-full h-full object-cover"
                    />
                  </ParallaxMediaFrame>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-[#020B24] text-white py-14 lg:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Reveal>
              <div className="h-full p-6 sm:p-8 bg-[#071630] border border-[#D6A23A]/35 hover:border-[#E9A000]/75 rounded-[16px] shadow-lg shadow-black/25 transition-all duration-200">
                <div className="w-10 h-10 flex items-center justify-center bg-[#020B24] border border-[#D6A23A]/45 text-[#E9A000] rounded-[10px] mb-4">
                  <Compass className="w-5 h-5" />
                </div>
                <p className="text-xs font-semibold tracking-widest uppercase text-[#E9A000] mb-1.5">
                  Propósito
                </p>
                <h2 className="font-display font-semibold text-xl sm:text-2xl text-white mb-3">
                  Missão
                </h2>
                <p className="text-sm sm:text-base text-white/80 leading-relaxed">
                  {COMPANY_INFO.mission}
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="h-full p-6 sm:p-8 bg-[#071630] border border-[#D6A23A]/35 hover:border-[#E9A000]/75 rounded-[16px] shadow-lg shadow-black/25 transition-all duration-200">
                <div className="w-10 h-10 flex items-center justify-center bg-[#020B24] border border-[#D6A23A]/45 text-[#E9A000] rounded-[10px] mb-4">
                  <Eye className="w-5 h-5" />
                </div>
                <p className="text-xs font-semibold tracking-widest uppercase text-[#E9A000] mb-1.5">
                  Direcção Futura
                </p>
                <h2 className="font-display font-semibold text-xl sm:text-2xl text-white mb-3">
                  Visão
                </h2>
                <p className="text-sm sm:text-base text-white/80 leading-relaxed">
                  {COMPANY_INFO.vision}
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="bg-[#F5F6F8] text-[#111827] py-14 lg:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-xl mb-10">
              <p className="text-xs font-semibold tracking-widest uppercase text-[#D6A23A] mb-2">
                Cultura Corporativa
              </p>
              <h2 className="font-display font-semibold text-xl sm:text-2xl lg:text-3xl text-[#020B24]">
                Os Nossos Valores Fundamentais
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {CORE_VALUES.map((val, idx) => (
              <Reveal key={val.title} delay={idx * 0.04}>
                <div className="h-full bg-white border border-[#E8EBF0] hover:border-[#D6A23A] p-5 rounded-[14px] shadow-sm hover:shadow-md transition-all duration-200 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <ShieldCheck className="w-5 h-5 text-[#E9A000]" />
                      <span className="text-xs font-mono tabular-nums text-[#020B24]/45">
                        0{idx + 1}
                      </span>
                    </div>
                    <h3 className="font-display font-bold text-base text-[#020B24] mb-2">
                      {val.title}
                    </h3>
                    <p className="text-sm text-[#111827]/75 leading-relaxed">
                      {val.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Team Visual + CTA */}
      <section className="bg-white py-12 lg:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#020B24] text-white grid grid-cols-1 lg:grid-cols-12 items-stretch rounded-[16px] overflow-hidden border border-[#D6A23A]/35 shadow-xl shadow-black/15">
            <div className="lg:col-span-6 min-h-[240px]">
              <CorporateImage
                src={CORPORATE_IMAGES.corporateTeam}
                alt="Equipa multidisciplinar da Sheiza Servers"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="lg:col-span-6 p-6 sm:p-9 flex flex-col justify-center">
              <p className="text-xs font-semibold tracking-widest uppercase text-[#E9A000] mb-2">
                Prontos para Colaborar
              </p>
              <h2 className="font-display font-semibold text-xl sm:text-2xl text-white mb-3 [text-wrap:balance]">
                Estruture a Sua Empresa com Segurança e Rigor
              </h2>
              <p className="text-sm text-white/75 leading-relaxed mb-6">
                Agende uma conversa com a nossa equipa em Maputo para avaliar as
                prioridades da sua organização.
              </p>
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => navigate('/contactos')}
                  className="inline-flex items-center gap-2 px-5 py-3 bg-[#E9A000] hover:bg-[#D6A23A] text-[#020B24] font-semibold text-xs tracking-wider uppercase rounded-[9px] shadow-md shadow-black/25 hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
                >
                  <span>Solicitar Consultoria</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/servicos')}
                  className="inline-flex items-center gap-2 px-5 py-3 border border-white/30 hover:border-[#E9A000] text-white font-semibold text-xs tracking-wider uppercase rounded-[9px] hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
                >
                  <span>Ver Serviços</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
