import { useEffect } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { WelcomeExperienceModal } from './components/WelcomeExperienceModal';
import { getServiceBySlug } from './data/services';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { IndustriesPage } from './pages/IndustriesPage';
import { ServiceDetailPage } from './pages/ServiceDetailPage';
import { ServicesPage } from './pages/ServicesPage';
import { RouterProvider, useRouter } from './router/RouterContext';

function PageContent() {
  const { pathname, navigate } = useRouter();
  const shouldReduceMotion = useReducedMotion();

  let title = 'Sheiza Servers S.U. Lda — Consultoria Empresarial em Moçambique';
  let description =
    'Consultoria empresarial e soluções integradas em Recursos Humanos, Contabilidade, Auditoria, Legalização de Empresas e Mentoria de Vendas em Maputo, Moçambique.';
  let pageElement = <HomePage />;

  if (pathname === '/') {
    pageElement = <HomePage />;
  } else if (pathname === '/sobre-nos') {
    title = 'Sobre Nós — Sheiza Servers S.U. Lda | Maputo, Moçambique';
    description =
      'Conheça a Sheiza Servers S.U. Lda, a nossa missão, visão, valores e compromisso com o crescimento sustentável das empresas em Moçambique.';
    pageElement = <AboutPage />;
  } else if (pathname === '/servicos') {
    title = 'Serviços Empresariais — Sheiza Servers S.U. Lda';
    description =
      'Consultoria Empresarial, Legalização de Empresas, Recursos Humanos, Contabilidade, Auditoria, Mentoria de Vendas e Processos Administrativos em Maputo.';
    pageElement = <ServicesPage />;
  } else if (pathname.startsWith('/servicos/')) {
    const slug = pathname.replace('/servicos/', '');
    const service = getServiceBySlug(slug);
    if (service) {
      title = `${service.title} em Moçambique — Sheiza Servers S.U. Lda`;
      description = service.shortDescription;
      pageElement = <ServiceDetailPage service={service} />;
    } else {
      pageElement = <ServicesPage />;
    }
  } else if (pathname === '/sectores-de-actuacao') {
    title = 'Sectores de Actuação — Sheiza Servers S.U. Lda';
    description =
      'Apoiamos organizações em Hotelaria, ONGs, Sector Financeiro, Energia e Minas, Transporte e Logística, Engenharia, Comércio e Tecnologias de Informação.';
    pageElement = <IndustriesPage />;
  } else if (pathname === '/contactos') {
    title = 'Contactos e Solicitação de Consultoria — Sheiza Servers S.U. Lda';
    description =
      'Entre em contacto com a Sheiza Servers em Maputo. Bairro da Malhangalene, Rua da Resistência, Nº 60. Telefones +258 84 741 8418 e +258 87 846 9816.';
    pageElement = <ContactPage />;
  } else {
    pageElement = (
      <section className="bg-[#020B24] text-white min-h-[70vh] flex items-center justify-center px-4 pt-24">
        <div className="text-center max-w-lg">
          <p className="text-xs font-semibold tracking-widest uppercase text-[#E9A000] mb-3">
            Página Não Encontrada
          </p>
          <h1 className="font-display font-bold text-3xl sm:text-4xl mb-4">
            O endereço solicitado não está disponível.
          </h1>
          <p className="text-sm text-white/75 mb-8">
            Utilize o botão abaixo para regressar à página inicial da Sheiza Servers.
          </p>
          <button
            type="button"
            onClick={() => navigate('/')}
            className="px-6 py-3.5 bg-[#E9A000] text-[#020B24] font-semibold text-xs tracking-wider uppercase rounded-[9px] cursor-pointer"
          >
            Voltar ao Início
          </button>
        </div>
      </section>
    );
  }

  useEffect(() => {
    document.title = title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', description);
    }
    document.querySelectorAll('meta[name="theme-color"]').forEach((metaTheme) => {
      metaTheme.setAttribute('content', '#020B24');
    });
  }, [title, description]);

  return (
    <div className="min-h-screen flex flex-col bg-[#020B24]">
      <Navbar />
      <AnimatePresence mode="wait" initial={false}>
        <motion.main
          key={pathname}
          initial={shouldReduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={shouldReduceMotion ? undefined : { opacity: 0 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.22, ease: [0.16, 1, 0.3, 1] }}
          className="flex-1"
        >
          {pageElement}
        </motion.main>
      </AnimatePresence>
      <Footer />
      <FloatingWhatsApp />
      <WelcomeExperienceModal />
    </div>
  );
}

export default function App() {
  return (
    <RouterProvider>
      <PageContent />
    </RouterProvider>
  );
}
