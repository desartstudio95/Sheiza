import { ArrowRight, Building2, Compass, Eye, ShieldCheck } from 'lucide-react';
import { CorporateImage } from '../components/CorporateImage';
import { CurvedSeparator } from '../components/CurvedSeparator';
import { Reveal } from '../components/Reveal';
import { COMPANY_INFO, CORE_VALUES, CORPORATE_IMAGES } from '../data/company';
import { useRouter } from '../router/RouterContext';

export function AboutPage() {
  const { navigate } = useRouter();

  return (
    <div>
      {/* Hero */}
      <section className="bg-[#020B24] text-white pt-32 lg:pt-40 pb-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
          <div className="max-w-3xl">
            <div className="w-16 h-0.5 bg-[#E9A000] mb-6" />
            <p className="text-xs font-semibold tracking-widest uppercase text-[#D6A23A] mb-3">
              Perfil Institucional
            </p>
            <h1 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-white [text-wrap:balance] mb-6">
              CONHEÇA A SHEIZA SERVERS.
            </h1>
            <p className="text-base sm:text-lg text-white/80 leading-relaxed">
              Parceira estratégica de empresas e empreendedores em Moçambique que procuram
              estruturar os seus negócios de forma profissional e sustentável.
            </p>
          </div>
        </div>
        <CurvedSeparator fillColor="#FFFFFF" />
      </section>

      {/* Introduction & Official Profile */}
      <section className="bg-white text-[#111827] py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-center">
              <Reveal>
                <p className="text-xs font-semibold tracking-widest uppercase text-[#D6A23A] mb-3">
                  Posicionamento
                </p>
                <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#020B24] mb-6 [text-wrap:balance]">
                  Soluções Integradas Para Todo o Ciclo Empresarial
                </h2>
                <div className="space-y-4 text-base text-[#111827]/80 leading-relaxed mb-8">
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
                <div className="bg-[#F3F4F6] border border-[#E8EBF0] p-6 sm:p-8 rounded-[14px] shadow-sm">
                  <div className="flex items-center gap-3 mb-5">
                    <Building2 className="w-5 h-5 text-[#E9A000]" />
                    <h3 className="font-display font-bold text-sm uppercase tracking-wider text-[#020B24]">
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
              <Reveal delay={0.08} className="w-full">
                <div className="h-full min-h-[320px] border border-[#E8EBF0] p-2 bg-[#F3F4F6] rounded-[14px] shadow-sm">
                  <CorporateImage
                    src={CORPORATE_IMAGES.aboutConsultation}
                    alt="Reunião de consultoria estratégica da Sheiza Servers"
                    className="w-full h-full object-cover rounded-[10px]"
                  />
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-[#020B24] text-white py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Reveal>
              <div className="h-full p-8 sm:p-10 bg-[#071630] border border-[#D6A23A]/30 hover:border-[#E9A000]/70 rounded-[14px] shadow-lg shadow-black/25 transition-all duration-200">
                <div className="w-12 h-12 flex items-center justify-center bg-[#020B24] border border-[#D6A23A]/45 text-[#E9A000] rounded-[10px] mb-6">
                  <Compass className="w-6 h-6" />
                </div>
                <p className="text-xs font-semibold tracking-widest uppercase text-[#E9A000] mb-2">
                  Propósito
                </p>
                <h2 className="font-display font-bold text-2xl text-white mb-4">
                  Missão
                </h2>
                <p className="text-base text-white/80 leading-relaxed">
                  {COMPANY_INFO.mission}
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="h-full p-8 sm:p-10 bg-[#071630] border border-[#D6A23A]/30 hover:border-[#E9A000]/70 rounded-[14px] shadow-lg shadow-black/25 transition-all duration-200">
                <div className="w-12 h-12 flex items-center justify-center bg-[#020B24] border border-[#D6A23A]/45 text-[#E9A000] rounded-[10px] mb-6">
                  <Eye className="w-6 h-6" />
                </div>
                <p className="text-xs font-semibold tracking-widest uppercase text-[#E9A000] mb-2">
                  Direcção Futura
                </p>
                <h2 className="font-display font-bold text-2xl text-white mb-4">
                  Visão
                </h2>
                <p className="text-base text-white/80 leading-relaxed">
                  {COMPANY_INFO.vision}
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="bg-[#F3F4F6] text-[#111827] py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl mb-14">
              <p className="text-xs font-semibold tracking-widest uppercase text-[#D6A23A] mb-3">
                Cultura Corporativa
              </p>
              <h2 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl text-[#020B24]">
                Os Nossos Valores Fundamentais
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {CORE_VALUES.map((val, idx) => (
              <Reveal key={val.title} delay={idx * 0.04}>
                <div className="h-full bg-white border border-[#E8EBF0] hover:border-[#D6A23A] p-6 rounded-[14px] shadow-sm hover:shadow-md transition-all duration-200 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <ShieldCheck className="w-5 h-5 text-[#E9A000]" />
                      <span className="text-xs font-mono tabular-nums text-[#020B24]/45">
                        0{idx + 1}
                      </span>
                    </div>
                    <h3 className="font-display font-bold text-base uppercase tracking-wide text-[#020B24] mb-2">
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
      <section className="bg-white py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#020B24] text-white grid grid-cols-1 lg:grid-cols-12 items-stretch rounded-[16px] overflow-hidden border border-[#D6A23A]/30 shadow-xl shadow-black/15">
            <div className="lg:col-span-6 min-h-[280px]">
              <CorporateImage
                src={CORPORATE_IMAGES.corporateTeam}
                alt="Equipa multidisciplinar da Sheiza Servers"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="lg:col-span-6 p-8 sm:p-12 flex flex-col justify-center">
              <p className="text-xs font-semibold tracking-widest uppercase text-[#E9A000] mb-3">
                Prontos para Colaborar
              </p>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-white mb-4 [text-wrap:balance]">
                Estruture a Sua Empresa com Segurança e Rigor
              </h2>
              <p className="text-sm sm:text-base text-white/75 leading-relaxed mb-8">
                Agende uma conversa com a nossa equipa em Maputo para avaliar as
                prioridades da sua organização.
              </p>
              <div className="flex flex-wrap gap-4">
                <button
                  type="button"
                  onClick={() => navigate('/contactos')}
                  className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#E9A000] hover:bg-[#D6A23A] text-[#020B24] font-semibold text-xs tracking-wider uppercase rounded-[9px] shadow-md shadow-black/25 hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
                >
                  <span>Solicitar Consultoria</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/servicos')}
                  className="inline-flex items-center gap-2 px-6 py-3.5 border border-white/30 hover:border-[#E9A000] text-white font-semibold text-xs tracking-wider uppercase rounded-[9px] hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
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
