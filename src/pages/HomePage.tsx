import { ArrowRight, CheckCircle2, Users } from 'lucide-react';
import { useReducedMotion } from 'motion/react';
import { CorporateImage } from '../components/CorporateImage';
import { CurvedSeparator } from '../components/CurvedSeparator';
import { Reveal } from '../components/Reveal';
import { IndustryIcon, ServiceIcon, ValueIcon } from '../components/ServiceIcon';
import {
  APPROACH_STAGES,
  CORPORATE_IMAGES,
  RECRUITMENT_STAGES,
  WHY_CHOOSE_ITEMS,
} from '../data/company';
import { INDUSTRIES } from '../data/industries';
import { PORTFOLIO_PROJECTS } from '../data/portfolio';
import { CORPORATE_SERVICES } from '../data/services';
import { useRouter } from '../router/RouterContext';

export function HomePage() {
  const { navigate } = useRouter();
  const shouldReduceMotion = useReducedMotion();

  return (
    <div>
      {/* SECTION 01 — HERO EXPERIENCE */}
      <section className="relative bg-[#020B24] text-white pt-28 sm:pt-32 lg:pt-36 overflow-hidden">
        {/* Background Video Layer */}
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
          {shouldReduceMotion ? (
            <img
              src={CORPORATE_IMAGES.heroExecutives}
              alt=""
              className="w-full h-full object-cover object-center opacity-50"
            />
          ) : (
            <video
              autoPlay
              muted
              loop
              playsInline
              poster={CORPORATE_IMAGES.heroExecutives}
              className="w-full h-full object-cover object-center"
            >
              <source
                src="/assets/aistudio/Motion_e3d4b218_b0d36bd1.mp4"
                type="video/mp4"
              />
            </video>
          )}
          {/* Measured dark navy contrast scrim for text legibility */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#020B24]/95 via-[#020B24]/75 to-[#020B24]/20" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#020B24]/80 via-transparent to-[#020B24]/55" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-20 lg:pt-12 lg:pb-28">
          <div className="max-w-3xl">
            <div className="w-20 h-0.5 bg-[#E9A000] mb-6 animate-gold-line" />
            <p className="text-xs font-semibold tracking-widest uppercase text-[#D6A23A] mb-4">
              Sheiza Servers S.U. Lda · Maputo, Moçambique
            </p>
            <h1 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-[2.85rem] xl:text-[3.2rem] leading-[1.12] tracking-tight text-white [text-wrap:balance] mb-6">
              TRANSFORMAMOS DESAFIOS EMPRESARIAIS EM OPORTUNIDADES DE CRESCIMENTO.
            </h1>
            <p className="text-base sm:text-lg text-white/85 leading-relaxed max-w-2xl mb-8">
              Consultoria empresarial e soluções integradas em Recursos Humanos,
              Contabilidade, Auditoria e Gestão. Apoiamos empresas a crescer com
              organização, eficiência e confiança.
            </p>

            <div className="flex flex-wrap items-center gap-4 mb-10">
              <button
                type="button"
                onClick={() => navigate('/contactos')}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-4 bg-[#E9A000] hover:bg-[#D6A23A] text-[#020B24] font-semibold text-xs tracking-wider uppercase rounded-[9px] shadow-md shadow-black/25 hover:-translate-y-0.5 transition-all duration-200 cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>Solicitar Consultoria</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => navigate('/servicos')}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-4 bg-[#020B24]/55 backdrop-blur-sm border border-[#D6A23A]/65 hover:border-[#E9A000] text-white hover:text-[#E9A000] font-semibold text-xs tracking-wider uppercase rounded-[9px] hover:-translate-y-0.5 transition-all duration-200 cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>Explorar Serviços</span>
              </button>
            </div>

            <div className="pt-6 border-t border-white/15">
              <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
                Consultoria Empresarial <span className="text-[#E9A000] mx-1.5">·</span>{' '}
                Legalização de Empresas <span className="text-[#E9A000] mx-1.5">·</span>{' '}
                Recursos Humanos <span className="text-[#E9A000] mx-1.5">·</span>{' '}
                Contabilidade <span className="text-[#E9A000] mx-1.5">·</span>{' '}
                Auditoria
              </p>
            </div>
          </div>
        </div>

        <CurvedSeparator fillColor="#FFFFFF" className="relative z-10" />
      </section>

      {/* SECTION 02 — COMPANY INTRODUCTION */}
      <section className="bg-white text-[#111827] py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-stretch">
            <div className="lg:col-span-6 flex">
              <Reveal className="w-full">
                <div className="relative h-full min-h-[300px] lg:min-h-[420px] border border-[#E8EBF0] p-2 bg-[#F3F4F6] rounded-[14px] shadow-sm">
                  <CorporateImage
                    src={CORPORATE_IMAGES.aboutConsultation}
                    alt="Consultores empresariais em sessão de trabalho com cliente em escritório corporativo"
                    className="w-full h-full object-cover rounded-[10px]"
                  />
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-6 flex flex-col justify-center">
              <Reveal delay={0.08}>
                <p className="text-xs font-semibold tracking-widest uppercase text-[#D6A23A] mb-3">
                  Quem Somos
                </p>
                <h2 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl text-[#020B24] leading-tight [text-wrap:balance] mb-6">
                  UM PARCEIRO ESTRATÉGICO PARA O CRESCIMENTO DO SEU NEGÓCIO.
                </h2>
                <div className="w-14 h-0.5 bg-[#E9A000] mb-6" />
                <div className="space-y-4 text-base text-[#111827]/80 leading-relaxed mb-8">
                  <p>
                    A Sheiza Servers S.U. Lda é uma empresa moçambicana que oferece
                    soluções em Recursos Humanos, Contabilidade e Auditoria, Consultoria
                    Empresarial e Legalização de Empresas, apoiando as MPME&apos;s a
                    alcançar a conformidade, eficiência e crescimento sustentável.
                  </p>
                  <p>
                    Com uma equipa jovem e orientada a resultados, oferecemos soluções
                    integradas que simplificam processos, reduzem custos e aumentam o
                    desempenho das organizações.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => navigate('/sobre-nos')}
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#020B24] hover:bg-[#0B1933] text-white font-semibold text-xs tracking-wider uppercase rounded-[9px] shadow-sm hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
                >
                  <span>Conheça a Nossa Empresa</span>
                  <ArrowRight className="w-4 h-4 text-[#E9A000]" />
                </button>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 03 — OUR SERVICES */}
      <section className="bg-[#020B24] text-white py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-3xl mb-14">
              <p className="text-xs font-semibold tracking-widest uppercase text-[#E9A000] mb-3">
                As Nossas Soluções
              </p>
              <h2 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl text-white leading-tight [text-wrap:balance] mb-4">
                SERVIÇOS INTEGRADOS PARA FORTALECER A SUA EMPRESA.
              </h2>
              <p className="text-base text-white/75 leading-relaxed">
                Oferecemos soluções empresariais que acompanham diferentes fases do
                desenvolvimento do seu negócio.
              </p>
            </div>
          </Reveal>

          {/* Asymmetric architectural 12-column grid for 7 services */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6">
            {CORPORATE_SERVICES.map((service, idx) => {
              const spanClass =
                idx < 2 || idx >= 5 ? 'lg:col-span-6' : 'lg:col-span-4';
              const isHighlighted = idx === 0;

              return (
                <Reveal key={service.slug} delay={idx * 0.04} className={spanClass}>
                  <article
                    className={`h-full flex flex-col justify-between p-7 sm:p-8 border transition-all duration-200 rounded-[14px] shadow-lg shadow-black/25 hover:shadow-xl hover:shadow-black/35 hover:-translate-y-0.5 ${
                      isHighlighted
                        ? 'bg-[#0B1933] border-[#E9A000]/60 hover:border-[#E9A000]'
                        : 'bg-[#071630] border-[#D6A23A]/30 hover:border-[#E9A000]'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between mb-6">
                        <div className="w-12 h-12 flex items-center justify-center border border-[#D6A23A]/40 bg-[#020B24] text-[#E9A000] rounded-[10px]">
                          <ServiceIcon iconKey={service.iconKey} className="w-6 h-6" />
                        </div>
                        <span className="text-xs font-mono tabular-nums text-[#D6A23A]/75">
                          {service.index}
                        </span>
                      </div>

                      <h3 className="font-display font-bold text-xl text-white mb-3">
                        {service.title}
                      </h3>
                      <p className="text-sm text-white/75 leading-relaxed mb-6">
                        {service.shortDescription}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-white/10">
                      <a
                        href={service.route}
                        onClick={(e) => {
                          e.preventDefault();
                          navigate(service.route);
                        }}
                        className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-[#E9A000] hover:text-white transition-colors group"
                      >
                        <span>Saber Mais</span>
                        <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                      </a>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 04 — WHY CHOOSE SHEIZA SERVERS? */}
      <section className="bg-[#071630] text-white pt-16 pb-6 lg:pt-24 lg:pb-10 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-center max-w-2xl mx-auto mb-14">
              <h2 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl text-white [text-wrap:balance]">
                PORQUE ESCOLHER A SHEIZA SERVERS?
              </h2>
              <div className="w-16 h-0.5 bg-[#E9A000] mx-auto mt-5" />
            </div>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 pb-12">
            {WHY_CHOOSE_ITEMS.map((item, idx) => (
              <Reveal key={item.title} delay={idx * 0.05}>
                <div className="h-full pt-6 border-t border-[#D6A23A]/40">
                  <div className="text-[#E9A000] mb-5">
                    <ValueIcon iconKey={item.iconKey} className="w-8 h-8" />
                  </div>
                  <h3 className="font-display font-bold text-lg text-white mb-3">
                    {item.title}
                  </h3>
                  <p className="text-sm text-white/75 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
        <CurvedSeparator fillColor="#020B24" />
      </section>

      {/* SECTION 05 — HUMAN RESOURCES AND RECRUITMENT */}
      <section className="bg-[#020B24] text-white pt-10 lg:pt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 lg:pb-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left Image + Floating Gold Icon */}
            <div className="lg:col-span-5">
              <Reveal>
                <div className="relative border border-[#D6A23A]/35 p-2 bg-[#071630] rounded-[14px] shadow-xl shadow-black/30">
                  <CorporateImage
                    src={CORPORATE_IMAGES.hrRecruitment}
                    alt="Entrevista de recrutamento e selecção conduzida por especialistas em Recursos Humanos"
                    className="w-full h-[340px] lg:h-[440px] object-cover rounded-[10px]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute -top-4 -right-4 w-12 h-12 bg-[#E9A000] text-[#020B24] flex items-center justify-center rounded-[10px] shadow-lg"
                  >
                    <Users className="w-6 h-6" strokeWidth={1.8} />
                  </div>
                </div>
              </Reveal>
            </div>

            {/* Right Recruitment Process */}
            <div className="lg:col-span-7">
              <Reveal delay={0.08}>
                <p className="text-xs font-semibold tracking-widest uppercase text-[#E9A000] mb-3">
                  Recursos Humanos e Recrutamento
                </p>
                <h2 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl text-white leading-tight [text-wrap:balance] mb-4">
                  CONSTRUÍMOS EQUIPAS. FORTALECEMOS EMPRESAS.
                </h2>
                <p className="text-base text-white/80 leading-relaxed mb-8">
                  Encontramos e seleccionamos profissionais alinhados às necessidades da
                  sua organização, apoiando a construção de equipas preparadas para os
                  desafios do mercado.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-9">
                  {RECRUITMENT_STAGES.map((stage) => (
                    <div
                      key={stage.step}
                      className="p-5 bg-[#071630] border border-[#D6A23A]/30 hover:border-[#E9A000]/70 rounded-[12px] shadow-md shadow-black/20 transition-all duration-200"
                    >
                      <span className="block text-xs font-mono tabular-nums font-bold text-[#E9A000] mb-2">
                        {stage.step}
                      </span>
                      <h3 className="font-display font-bold text-sm uppercase tracking-wide text-white mb-2">
                        {stage.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
                        {stage.description}
                      </p>
                    </div>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => navigate('/contactos?servico=Recursos+Humanos')}
                  className="inline-flex items-center gap-2.5 px-7 py-4 bg-[#E9A000] hover:bg-[#D6A23A] text-[#020B24] font-semibold text-xs tracking-wider uppercase rounded-[9px] shadow-md shadow-black/25 hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
                >
                  <span>Solicitar Serviços de Recrutamento</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </Reveal>
            </div>
          </div>
        </div>

        <CurvedSeparator fillColor="#FFFFFF" />
      </section>

      {/* SECTION 06 — OUR APPROACH */}
      <section className="bg-white text-[#111827] py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-3xl mb-14">
              <p className="text-xs font-semibold tracking-widest uppercase text-[#D6A23A] mb-3">
                A Nossa Metodologia
              </p>
              <h2 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl text-[#020B24] leading-tight [text-wrap:balance]">
                UMA ABORDAGEM INTEGRADA PARA O SUCESSO DO SEU NEGÓCIO.
              </h2>
            </div>
          </Reveal>

          {/* Desktop horizontal diagram / Mobile vertical timeline */}
          <div className="relative">
            <div
              aria-hidden="true"
              className="hidden lg:block absolute top-7 left-10 right-10 h-px bg-[#D6A23A]/45"
            />
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 lg:gap-6">
              {APPROACH_STAGES.map((stage, idx) => (
                <Reveal key={stage.step} delay={idx * 0.06}>
                  <div className="relative flex lg:flex-col gap-5 lg:gap-0">
                    <div className="relative z-10 w-14 h-14 shrink-0 flex items-center justify-center bg-[#020B24] text-[#E9A000] border border-[#D6A23A] font-display font-bold text-base tabular-nums rounded-[12px] shadow-sm lg:mb-6">
                      {stage.step}
                    </div>
                    <div>
                      <h3 className="font-display font-bold text-lg text-[#020B24] mb-2">
                        {stage.title}
                      </h3>
                      <p className="text-sm text-[#111827]/75 leading-relaxed">
                        {stage.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 07 — CLIENT PORTFOLIO */}
      <section className="bg-[#F3F4F6] text-[#111827] py-20 lg:py-24 border-y border-[#E8EBF0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold tracking-widest uppercase text-[#D6A23A] mb-3">
                  Portfólio de Clientes
                </p>
                <h2 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl text-[#020B24] leading-tight [text-wrap:balance] mb-3">
                  EXPERIÊNCIA QUE FORTALECE EMPRESAS.
                </h2>
                <p className="text-base text-[#111827]/75 leading-relaxed">
                  Conheça algumas das organizações que confiaram na Sheiza Servers para
                  apoiar diferentes áreas da sua actividade.
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigate('/portfolio')}
                className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-[#020B24] hover:text-[#D6A23A] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Ver Todos os Casos</span>
                <ArrowRight className="w-4 h-4 text-[#E9A000]" />
              </button>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {PORTFOLIO_PROJECTS.map((project, idx) => (
              <Reveal key={project.slug} delay={idx * 0.03}>
                <article className="h-full bg-white border border-[#E8EBF0] hover:border-[#D6A23A] p-6 flex flex-col justify-between transition-all duration-200 rounded-[16px] shadow-sm hover:shadow-md hover:-translate-y-0.5">
                  <div>
                    <h3 className="font-display font-bold text-lg text-[#020B24] tracking-tight mb-2">
                      {project.clientName}
                    </h3>
                    <p className="text-xs font-medium text-[#D6A23A] mb-4 leading-relaxed">
                      {project.servicesProvided.join(' · ')}
                    </p>
                    <p className="text-sm text-[#111827]/75 leading-relaxed mb-6">
                      {project.shortDescription}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#E8EBF0]">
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

      {/* SECTION 08 — INDUSTRIES WE SERVE */}
      <section className="bg-[#0B1933] text-white py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold tracking-widest uppercase text-[#E9A000] mb-3">
                  Áreas Económicas
                </p>
                <h2 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl text-white [text-wrap:balance] mb-3">
                  SECTORES DE ACTUAÇÃO.
                </h2>
                <p className="text-base text-white/75 leading-relaxed">
                  Compreendemos os desafios de diferentes sectores e adaptamos as nossas
                  soluções às necessidades de cada organização.
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigate('/sectores-de-actuacao')}
                className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-[#E9A000] hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Explorar Sectores</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {INDUSTRIES.map((industry, idx) => (
              <Reveal key={industry.id} delay={idx * 0.03}>
                <button
                  type="button"
                  onClick={() => navigate('/sectores-de-actuacao')}
                  className="w-full h-full text-left p-6 bg-[#020B24]/75 hover:bg-[#071630] border border-white/10 hover:border-[#E9A000]/60 transition-all duration-200 rounded-[14px] shadow-md shadow-black/20 hover:-translate-y-0.5 flex items-center gap-4 cursor-pointer"
                >
                  <div className="w-11 h-11 shrink-0 flex items-center justify-center border border-[#D6A23A]/40 text-[#E9A000] rounded-[10px]">
                    <IndustryIcon iconKey={industry.iconKey} className="w-5 h-5" />
                  </div>
                  <span className="font-display font-semibold text-sm sm:text-base text-white leading-snug">
                    {industry.name}
                  </span>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 09 — COMPANY COMMITMENT */}
      <section className="bg-white text-[#111827] py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <Reveal>
                <p className="text-xs font-semibold tracking-widest uppercase text-[#D6A23A] mb-3">
                  Compromisso Institucional
                </p>
                <h2 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl text-[#020B24] leading-tight [text-wrap:balance] mb-6">
                  O NOSSO COMPROMISSO É FORTALECER O SEU NEGÓCIO.
                </h2>
                <div className="w-14 h-0.5 bg-[#E9A000] mb-6" />
                <div className="space-y-4 text-base text-[#111827]/80 leading-relaxed mb-8">
                  <p>
                    O nosso compromisso é ajudar os clientes a formalizar, organizar,
                    desenvolver e fortalecer os seus negócios.
                  </p>
                  <p>
                    Trabalhamos para tornar os processos empresariais mais simples,
                    organizados e eficientes, permitindo que os empresários concentrem os
                    seus esforços no crescimento e sustentabilidade das suas actividades.
                  </p>
                </div>

                <ul className="space-y-2.5 text-sm text-[#020B24] font-medium mb-8">
                  {[
                    'Formalização e conformidade empresarial em Moçambique',
                    'Organização contabilística, fiscal e de processos internos',
                    'Estruturação de equipas e desenvolvimento comercial',
                  ].map((point) => (
                    <li key={point} className="flex items-center gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#E9A000] shrink-0" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={() => navigate('/contactos')}
                  className="inline-flex items-center gap-2.5 px-7 py-4 bg-[#020B24] hover:bg-[#0B1933] text-white font-semibold text-xs tracking-wider uppercase rounded-[9px] shadow-sm hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
                >
                  <span>Fale com a Sheiza Servers</span>
                  <ArrowRight className="w-4 h-4 text-[#E9A000]" />
                </button>
              </Reveal>
            </div>

            <div className="lg:col-span-6 flex">
              <Reveal delay={0.08} className="w-full">
                <div className="h-full min-h-[300px] lg:min-h-[420px] border border-[#E8EBF0] p-2 bg-[#F3F4F6] rounded-[14px] shadow-sm">
                  <CorporateImage
                    src={CORPORATE_IMAGES.financeAudit}
                    alt="Especialistas em contabilidade e auditoria analisando relatórios financeiros"
                    className="w-full h-full object-cover rounded-[10px]"
                  />
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 10 — FINAL CALL TO ACTION */}
      <section className="relative bg-[#020B24] text-white py-20 lg:py-28 overflow-hidden">
        <div className="absolute inset-0">
          <CorporateImage
            src={CORPORATE_IMAGES.corporateTeam}
            alt="Equipa executiva da Sheiza Servers"
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#020B24]/95 via-[#020B24]/88 to-[#071630]/85" />
        </div>

        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Reveal>
            <div className="w-16 h-0.5 bg-[#E9A000] mx-auto mb-6" />
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-white leading-tight [text-wrap:balance] mb-5">
              O PRÓXIMO PASSO DO SEU NEGÓCIO COMEÇA AQUI.
            </h2>
            <p className="text-base sm:text-lg text-white/80 max-w-2xl mx-auto leading-relaxed mb-10">
              Conte com a Sheiza Servers para organizar, desenvolver e fortalecer a sua
              empresa.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => navigate('/contactos')}
                className="inline-flex items-center justify-center gap-2.5 px-8 py-4 bg-[#E9A000] hover:bg-[#D6A23A] text-[#020B24] font-semibold text-xs tracking-wider uppercase rounded-[9px] shadow-md shadow-black/25 hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
              >
                <span>Solicitar Consultoria</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => navigate('/contactos')}
                className="inline-flex items-center justify-center gap-2.5 px-8 py-4 border border-white/35 hover:border-[#E9A000] text-white hover:text-[#E9A000] font-semibold text-xs tracking-wider uppercase rounded-[9px] hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
              >
                <span>Entrar em Contacto</span>
              </button>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
