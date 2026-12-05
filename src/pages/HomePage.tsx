import { useRef } from 'react';
import { ArrowRight, CheckCircle2, Users } from 'lucide-react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import { CorporateImage } from '../components/CorporateImage';
import { CurvedSeparator } from '../components/CurvedSeparator';
import { Reveal } from '../components/Reveal';
import {
  FloatingScrollAccent,
  ParallaxMediaFrame,
  ScrollProgressLine,
} from '../components/ScrollMotion';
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
  const heroRef = useRef<HTMLElement>(null);
  const ctaRef = useRef<HTMLElement>(null);

  const { scrollYProgress: heroProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const smoothHero = useSpring(heroProgress, {
    stiffness: 150,
    damping: 28,
    mass: 0.35,
  });
  const heroMediaY = useTransform(smoothHero, [0, 1], [0, 56]);
  const heroMediaScale = useTransform(smoothHero, [0, 1], [1, 1.06]);
  const heroTextY = useTransform(smoothHero, [0, 1], [0, -28]);
  const heroPhotoY = useTransform(smoothHero, [0, 1], [0, 28]);

  const { scrollYProgress: ctaProgress } = useScroll({
    target: ctaRef,
    offset: ['start end', 'end start'],
  });
  const smoothCta = useSpring(ctaProgress, {
    stiffness: 140,
    damping: 26,
    mass: 0.35,
  });
  const ctaBgY = useTransform(smoothCta, [0, 1], [-32, 32]);
  const ctaBgScale = useTransform(smoothCta, [0, 0.5, 1], [1.08, 1.02, 1.06]);

  return (
    <div>
      {/* SECTION 01 — HERO EXPERIENCE */}
      <section
        ref={heroRef}
        className="relative bg-[#020B24] text-white pt-20 sm:pt-24 lg:pt-28 overflow-hidden"
      >
        {/* Subtle Ambient Motion Backdrop */}
        <motion.div
          aria-hidden="true"
          style={
            shouldReduceMotion
              ? undefined
              : { y: heroMediaY, scale: heroMediaScale }
          }
          className="absolute inset-0 pointer-events-none will-change-transform"
        >
          {shouldReduceMotion ? (
            <img
              src={CORPORATE_IMAGES.heroExecutives}
              alt=""
              className="w-full h-full object-cover object-center opacity-20"
            />
          ) : (
            <video
              autoPlay
              muted
              loop
              playsInline
              poster={CORPORATE_IMAGES.heroExecutives}
              className="w-full h-full object-cover object-center opacity-25"
            >
              <source
                src="/assets/aistudio/Motion_e3d4b218_b0d36bd1.mp4"
                type="video/mp4"
              />
            </video>
          )}
          <div className="absolute inset-0 bg-gradient-to-r from-[#020B24] via-[#020B24]/92 to-[#071630]/85" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#020B24] via-transparent to-[#020B24]/70" />
        </motion.div>

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-12 lg:pt-8 lg:pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left Column: Headline, Description, Actions */}
            <motion.div
              style={shouldReduceMotion ? undefined : { y: heroTextY }}
              className="lg:col-span-7 will-change-transform"
            >
              <div className="w-14 h-0.5 bg-[#E9A000] mb-4 animate-gold-line" />
              <p className="text-[11px] font-semibold tracking-widest uppercase text-[#D6A23A] mb-3">
                Sheiza Servers S.U. Lda · Maputo, Moçambique
              </p>
              <h1 className="font-display font-semibold text-2xl sm:text-3xl lg:text-[2.45rem] leading-[1.15] text-white [text-wrap:balance] mb-4">
                Transformamos Desafios Empresariais em Oportunidades de Crescimento.
              </h1>
              <p className="text-sm sm:text-base text-white/85 leading-relaxed max-w-xl mb-6">
                Consultoria empresarial e soluções integradas em Recursos Humanos,
                Contabilidade, Auditoria e Gestão. Apoiamos empresas a crescer com
                organização, eficiência e confiança.
              </p>

              <div className="flex flex-wrap items-center gap-3 mb-7">
                <button
                  type="button"
                  onClick={() => navigate('/contactos')}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#E9A000] hover:bg-[#D6A23A] text-[#020B24] font-semibold text-xs tracking-wider uppercase rounded-[9px] shadow-md shadow-black/25 hover:-translate-y-0.5 transition-all duration-200 cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>Solicitar Consultoria</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/servicos')}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#071630]/80 backdrop-blur-sm border border-[#D6A23A]/60 hover:border-[#E9A000] text-white hover:text-[#E9A000] font-semibold text-xs tracking-wider uppercase rounded-[9px] hover:-translate-y-0.5 transition-all duration-200 cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>Explorar Serviços</span>
                </button>
              </div>

              <div className="pt-4 border-t border-white/15">
                <p className="text-xs text-white/75 leading-relaxed">
                  Consultoria Empresarial <span className="text-[#E9A000] mx-1.5">·</span>{' '}
                  Legalização de Empresas <span className="text-[#E9A000] mx-1.5">·</span>{' '}
                  Recursos Humanos <span className="text-[#E9A000] mx-1.5">·</span>{' '}
                  Contabilidade <span className="text-[#E9A000] mx-1.5">·</span>{' '}
                  Auditoria
                </p>
              </div>
            </motion.div>

            {/* Right Column: Corporate Executive Photography */}
            <motion.div
              style={shouldReduceMotion ? undefined : { y: heroPhotoY }}
              className="lg:col-span-5 will-change-transform"
            >
              <div className="relative p-1.5 bg-[#071630] border border-[#D6A23A]/45 rounded-[16px] shadow-2xl shadow-black/45">
                <div className="overflow-hidden rounded-[12px]">
                  <CorporateImage
                    src={CORPORATE_IMAGES.heroExecutives}
                    alt="Executivos e consultores empresariais em ambiente corporativo moderno"
                    priority
                    className="w-full h-[220px] sm:h-[270px] lg:h-[360px] object-cover object-top"
                  />
                </div>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-2 -right-2 w-12 h-12 border-b-2 border-r-2 border-[#E9A000]/75 rounded-br-[14px]"
                />
              </div>
            </motion.div>
          </div>
        </div>

        <CurvedSeparator fillColor="#FFFFFF" className="relative z-10" />
      </section>

      {/* SECTION 02 — COMPANY INTRODUCTION */}
      <section className="bg-white text-[#111827] py-12 lg:py-16 overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex">
              <Reveal variant="slide-left" className="w-full">
                <div className="relative h-full min-h-[240px] sm:min-h-[280px] lg:min-h-[340px] border border-[#E8EBF0] p-1.5 bg-[#F5F6F8] rounded-[16px] shadow-sm">
                  <ParallaxMediaFrame className="w-full h-full rounded-[12px]">
                    <CorporateImage
                      src={CORPORATE_IMAGES.aboutConsultation}
                      alt="Consultores empresariais em sessão de trabalho com cliente em escritório corporativo"
                      className="w-full h-full object-cover"
                    />
                  </ParallaxMediaFrame>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-6 flex flex-col justify-center">
              <Reveal variant="slide-right" delay={0.08}>
                <p className="text-xs font-semibold tracking-widest uppercase text-[#D6A23A] mb-2">
                  Quem Somos
                </p>
                <h2 className="font-display font-semibold text-xl sm:text-2xl lg:text-3xl text-[#020B24] leading-tight [text-wrap:balance] mb-4">
                  Um Parceiro Estratégico Para o Crescimento do Seu Negócio.
                </h2>
                <div className="w-12 h-0.5 bg-[#E9A000] mb-4" />
                <div className="space-y-3 text-sm sm:text-base text-[#111827]/80 leading-relaxed mb-6">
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
                  className="inline-flex items-center gap-2 px-5 py-3 bg-[#020B24] hover:bg-[#0B1933] text-white font-semibold text-xs tracking-wider uppercase rounded-[9px] shadow-sm hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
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
      <section className="bg-[#020B24] text-white py-14 lg:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold tracking-widest uppercase text-[#E9A000] mb-2">
                  As Nossas Soluções
                </p>
                <h2 className="font-display font-semibold text-xl sm:text-2xl lg:text-3xl text-white leading-tight [text-wrap:balance] mb-3">
                  Serviços Integrados Para Fortalecer a Sua Empresa.
                </h2>
                <p className="text-sm sm:text-base text-white/75 leading-relaxed">
                  Oferecemos soluções empresariais que acompanham diferentes fases do
                  desenvolvimento do seu negócio.
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigate('/servicos')}
                className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-[#E9A000] hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Ver Todos os Serviços</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </Reveal>

          {/* Asymmetric architectural 12-column grid for 7 services */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5">
            {CORPORATE_SERVICES.map((service, idx) => {
              const spanClass =
                idx < 2 || idx >= 5 ? 'lg:col-span-6' : 'lg:col-span-4';
              const isHighlighted = idx === 0;

              return (
                <Reveal
                  key={service.slug}
                  variant="unfold"
                  delay={idx * 0.04}
                  className={spanClass}
                >
                  <article
                    className={`h-full flex flex-col justify-between p-5 sm:p-6 border transition-all duration-200 rounded-[15px] shadow-lg shadow-black/25 hover:shadow-xl hover:shadow-black/35 hover:-translate-y-0.5 ${
                      isHighlighted
                        ? 'bg-[#0B1933] border-[#D6A23A]/60 hover:border-[#E9A000]'
                        : 'bg-[#071630] border-[#D6A23A]/30 hover:border-[#E9A000]'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <div className="w-10 h-10 flex items-center justify-center border border-[#D6A23A]/40 bg-[#020B24] text-[#E9A000] rounded-[10px]">
                          <ServiceIcon iconKey={service.iconKey} className="w-5 h-5" />
                        </div>
                        <span className="text-xs font-mono tabular-nums text-[#D6A23A]/75">
                          {service.index}
                        </span>
                      </div>

                      <h3 className="font-display font-bold text-lg text-white mb-2">
                        {service.title}
                      </h3>
                      <p className="text-sm text-white/75 leading-relaxed mb-4">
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

      {/* SECTION 04 — WHY CHOOSE SHEIZA SERVERS? (5 OFFICIAL CORE VALUES) */}
      <section className="bg-[#071630] text-white pt-12 pb-4 lg:pt-16 lg:pb-6 border-t border-white/5">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-center max-w-xl mx-auto mb-10">
              <p className="text-xs font-semibold tracking-widest uppercase text-[#D6A23A] mb-2">
                Valores que nos Orientam
              </p>
              <h2 className="font-display font-semibold text-xl sm:text-2xl lg:text-3xl text-white [text-wrap:balance]">
                Porque Escolher a Sheiza Servers?
              </h2>
              <div className="w-14 h-0.5 bg-[#E9A000] mx-auto mt-4" />
            </div>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5 pb-8">
            {WHY_CHOOSE_ITEMS.map((item, idx) => (
              <Reveal key={item.title} delay={idx * 0.05}>
                <div className="h-full pt-5 border-t border-[#D6A23A]/45">
                  <div className="text-[#E9A000] mb-3.5">
                    <ValueIcon iconKey={item.iconKey} className="w-6 h-6" />
                  </div>
                  <h3 className="font-display font-bold text-base text-white mb-2">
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
      <section className="bg-[#020B24] text-white pt-8 lg:pt-12 overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 lg:pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Image + Floating Gold Icon */}
            <div className="lg:col-span-5">
              <Reveal variant="slide-left">
                <div className="relative border border-[#D6A23A]/35 p-1.5 bg-[#071630] rounded-[16px] shadow-xl shadow-black/30">
                  <ParallaxMediaFrame className="w-full h-[260px] sm:h-[300px] lg:h-[350px] rounded-[12px]">
                    <CorporateImage
                      src={CORPORATE_IMAGES.hrRecruitment}
                      alt="Entrevista de recrutamento e selecção conduzida por especialistas em Recursos Humanos"
                      className="w-full h-full object-cover"
                    />
                  </ParallaxMediaFrame>
                  <FloatingScrollAccent className="absolute -top-3 -right-3">
                    <div
                      aria-hidden="true"
                      className="w-10 h-10 bg-[#E9A000] text-[#020B24] flex items-center justify-center rounded-[9px] shadow-lg"
                    >
                      <Users className="w-5 h-5" strokeWidth={1.8} />
                    </div>
                  </FloatingScrollAccent>
                </div>
              </Reveal>
            </div>

            {/* Right Recruitment Process */}
            <div className="lg:col-span-7">
              <Reveal variant="slide-right" delay={0.08}>
                <p className="text-xs font-semibold tracking-widest uppercase text-[#E9A000] mb-2">
                  Recursos Humanos e Recrutamento
                </p>
                <h2 className="font-display font-semibold text-xl sm:text-2xl lg:text-3xl text-white leading-tight [text-wrap:balance] mb-3">
                  Construímos Equipas. Fortalecemos Empresas.
                </h2>
                <p className="text-sm sm:text-base text-white/80 leading-relaxed mb-6">
                  Encontramos e seleccionamos profissionais alinhados às necessidades da
                  sua organização, apoiando a construção de equipas preparadas para os
                  desafios do mercado.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-7">
                  {RECRUITMENT_STAGES.map((stage) => (
                    <div
                      key={stage.step}
                      className="p-4 bg-[#071630] border border-[#D6A23A]/30 hover:border-[#E9A000]/70 rounded-[14px] shadow-md shadow-black/20 transition-all duration-200"
                    >
                      <span className="block text-xs font-mono tabular-nums font-bold text-[#E9A000] mb-1.5">
                        {stage.step}
                      </span>
                      <h3 className="font-semibold text-xs uppercase tracking-wider text-white mb-1.5">
                        {stage.title}
                      </h3>
                      <p className="text-xs text-white/75 leading-relaxed">
                        {stage.description}
                      </p>
                    </div>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => navigate('/contactos?servico=Recursos+Humanos')}
                  className="inline-flex items-center gap-2 px-5 py-3 bg-[#E9A000] hover:bg-[#D6A23A] text-[#020B24] font-semibold text-xs tracking-wider uppercase rounded-[9px] shadow-md shadow-black/25 hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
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
      <section className="bg-white text-[#111827] py-12 lg:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl mb-10">
              <p className="text-xs font-semibold tracking-widest uppercase text-[#D6A23A] mb-2">
                A Nossa Metodologia
              </p>
              <h2 className="font-display font-semibold text-xl sm:text-2xl lg:text-3xl text-[#020B24] leading-tight [text-wrap:balance]">
                Uma Abordagem Integrada Para o Sucesso do Seu Negócio.
              </h2>
            </div>
          </Reveal>

          {/* Desktop horizontal diagram / Mobile vertical timeline */}
          <div className="relative">
            <ScrollProgressLine className="hidden lg:block absolute top-6 left-10 right-10" />
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 lg:gap-5">
              {APPROACH_STAGES.map((stage, idx) => (
                <Reveal key={stage.step} variant="scale" delay={idx * 0.06}>
                  <div className="relative flex lg:flex-col gap-4 lg:gap-0">
                    <div className="relative z-10 w-12 h-12 shrink-0 flex items-center justify-center bg-[#020B24] text-[#E9A000] border border-[#D6A23A] font-display font-bold text-sm tabular-nums rounded-[10px] shadow-sm lg:mb-5">
                      {stage.step}
                    </div>
                    <div>
                      <h3 className="font-display font-bold text-base text-[#020B24] mb-1.5">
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
      <section className="bg-[#F5F6F8] text-[#111827] py-14 lg:py-18 border-y border-[#E8EBF0]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
              <div className="max-w-xl">
                <p className="text-xs font-semibold tracking-widest uppercase text-[#D6A23A] mb-2">
                  Portfólio de Clientes
                </p>
                <h2 className="font-display font-semibold text-xl sm:text-2xl lg:text-3xl text-[#020B24] leading-tight [text-wrap:balance] mb-2">
                  Experiência que Fortalece Empresas.
                </h2>
                <p className="text-sm sm:text-base text-[#111827]/75 leading-relaxed">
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

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {PORTFOLIO_PROJECTS.map((project, idx) => (
              <Reveal key={project.slug} variant="unfold" delay={idx * 0.04}>
                <article className="h-full bg-white border border-[#E8EBF0] hover:border-[#D6A23A] p-5 flex flex-col justify-between transition-all duration-200 rounded-[16px] shadow-sm hover:shadow-md hover:-translate-y-0.5">
                  <div>
                    <h3 className="font-display font-bold text-base text-[#020B24] tracking-tight mb-1.5">
                      {project.clientName}
                    </h3>
                    <p className="text-xs font-medium text-[#D6A23A] mb-3 leading-relaxed">
                      {project.servicesProvided.join(' · ')}
                    </p>
                    <p className="text-sm text-[#111827]/75 leading-relaxed mb-4">
                      {project.shortDescription}
                    </p>
                  </div>

                  <div className="pt-3.5 border-t border-[#E8EBF0]">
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
      <section className="bg-[#0B1933] text-white py-14 lg:py-18">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
              <div className="max-w-xl">
                <p className="text-xs font-semibold tracking-widest uppercase text-[#E9A000] mb-2">
                  Áreas Económicas
                </p>
                <h2 className="font-display font-semibold text-xl sm:text-2xl lg:text-3xl text-white [text-wrap:balance] mb-2">
                  Sectores de Actuação.
                </h2>
                <p className="text-sm sm:text-base text-white/75 leading-relaxed">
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

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {INDUSTRIES.map((industry, idx) => (
              <Reveal key={industry.id} delay={idx * 0.03}>
                <button
                  type="button"
                  onClick={() => navigate('/sectores-de-actuacao')}
                  className="w-full h-full text-left p-4 sm:p-5 bg-[#020B24]/75 hover:bg-[#071630] border border-white/10 hover:border-[#E9A000]/60 transition-all duration-200 rounded-[14px] shadow-md shadow-black/20 hover:-translate-y-0.5 flex items-center gap-3.5 cursor-pointer"
                >
                  <div className="w-9 h-9 shrink-0 flex items-center justify-center border border-[#D6A23A]/40 text-[#E9A000] rounded-[9px]">
                    <IndustryIcon iconKey={industry.iconKey} className="w-4 h-4" />
                  </div>
                  <span className="font-medium text-sm text-white leading-snug">
                    {industry.name}
                  </span>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 09 — COMPANY COMMITMENT */}
      <section className="bg-white text-[#111827] py-12 lg:py-16 overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <Reveal variant="slide-left">
                <p className="text-xs font-semibold tracking-widest uppercase text-[#D6A23A] mb-2">
                  Compromisso Institucional
                </p>
                <h2 className="font-display font-semibold text-xl sm:text-2xl lg:text-3xl text-[#020B24] leading-tight [text-wrap:balance] mb-4">
                  O Nosso Compromisso é Fortalecer o Seu Negócio.
                </h2>
                <div className="w-12 h-0.5 bg-[#E9A000] mb-4" />
                <div className="space-y-3 text-sm sm:text-base text-[#111827]/80 leading-relaxed mb-6">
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

                <ul className="space-y-2 text-sm text-[#020B24] font-medium mb-6">
                  {[
                    'Formalização e conformidade empresarial em Moçambique',
                    'Organização contabilística, fiscal e de processos internos',
                    'Estruturação de equipas e desenvolvimento comercial',
                  ].map((point) => (
                    <li key={point} className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#E9A000] shrink-0" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={() => navigate('/contactos')}
                  className="inline-flex items-center gap-2 px-5 py-3 bg-[#020B24] hover:bg-[#0B1933] text-white font-semibold text-xs tracking-wider uppercase rounded-[9px] shadow-sm hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
                >
                  <span>Fale com a Sheiza Servers</span>
                  <ArrowRight className="w-4 h-4 text-[#E9A000]" />
                </button>
              </Reveal>
            </div>

            <div className="lg:col-span-6 flex">
              <Reveal variant="slide-right" delay={0.08} className="w-full">
                <div className="h-full min-h-[240px] sm:min-h-[280px] lg:min-h-[340px] border border-[#E8EBF0] p-1.5 bg-[#F5F6F8] rounded-[16px] shadow-sm">
                  <ParallaxMediaFrame className="w-full h-full rounded-[12px]">
                    <CorporateImage
                      src={CORPORATE_IMAGES.financeAudit}
                      alt="Especialistas em contabilidade e auditoria analisando relatórios financeiros"
                      className="w-full h-full object-cover"
                    />
                  </ParallaxMediaFrame>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 10 — FINAL CALL TO ACTION */}
      <section
        ref={ctaRef}
        className="relative bg-[#020B24] text-white py-14 lg:py-20 overflow-hidden"
      >
        <motion.div
          style={
            shouldReduceMotion
              ? undefined
              : { y: ctaBgY, scale: ctaBgScale }
          }
          className="absolute inset-0 will-change-transform"
        >
          <CorporateImage
            src={CORPORATE_IMAGES.corporateTeam}
            alt="Equipa executiva da Sheiza Servers"
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#020B24]/95 via-[#020B24]/88 to-[#071630]/85" />
        </motion.div>

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Reveal variant="scale">
            <div className="w-14 h-0.5 bg-[#E9A000] mx-auto mb-5" />
            <h2 className="font-display font-semibold text-2xl sm:text-3xl lg:text-4xl text-white leading-tight [text-wrap:balance] mb-4">
              O Próximo Passo do Seu Negócio Começa Aqui.
            </h2>
            <p className="text-sm sm:text-base text-white/80 max-w-xl mx-auto leading-relaxed mb-8">
              Conte com a Sheiza Servers para organizar, desenvolver e fortalecer a sua
              empresa.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => navigate('/contactos')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#E9A000] hover:bg-[#D6A23A] text-[#020B24] font-semibold text-xs tracking-wider uppercase rounded-[9px] shadow-md shadow-black/25 hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
              >
                <span>Solicitar Consultoria</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => navigate('/contactos')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 border border-white/35 hover:border-[#E9A000] text-white hover:text-[#E9A000] font-semibold text-xs tracking-wider uppercase rounded-[9px] hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
              >
                <span>Fale Connosco</span>
              </button>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
