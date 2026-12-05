import { lazy, Suspense, useEffect } from 'react';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { getProjectBySlug } from './data/portfolio';
import { getServiceBySlug } from './data/services';
import { HomePage } from './pages/HomePage';
import { RouterProvider, useRouter } from './router/RouterContext';

const AboutPage = lazy(() =>
  import('./pages/AboutPage').then((m) => ({ default: m.AboutPage }))
);
const ServicesPage = lazy(() =>
  import('./pages/ServicesPage').then((m) => ({ default: m.ServicesPage }))
);
const ServiceDetailPage = lazy(() =>
  import('./pages/ServiceDetailPage').then((m) => ({ default: m.ServiceDetailPage }))
);
const PortfolioPage = lazy(() =>
  import('./pages/PortfolioPage').then((m) => ({ default: m.PortfolioPage }))
);
const CaseStudyPage = lazy(() =>
  import('./pages/CaseStudyPage').then((m) => ({ default: m.CaseStudyPage }))
);
const IndustriesPage = lazy(() =>
  import('./pages/IndustriesPage').then((m) => ({ default: m.IndustriesPage }))
);
const ContactPage = lazy(() =>
  import('./pages/ContactPage').then((m) => ({ default: m.ContactPage }))
);

function RouteFallback() {
  return (
    <div className="min-h-[60vh] bg-[#020B24] flex items-center justify-center">
      <div className="w-8 h-8 border-2 border-[#D6A23A]/30 border-t-[#E9A000] rounded-full animate-spin" />
    </div>
  );
}

function updateMetaTag(selector: string, content: string) {
  const el = document.querySelector(selector);
  if (el) {
    el.setAttribute('content', content);
  }
}

function PageContent() {
  const { pathname, navigate } = useRouter();

  let title = 'Sheiza Servers S.U. Lda — Consultoria em Moçambique';
  let description =
    'Consultoria empresarial, Recursos Humanos, Contabilidade, Auditoria e Legalização de Empresas em Maputo, Moçambique.';
  let canonicalPath = pathname === '/' ? '/' : pathname;
  let pageElement = <HomePage />;

  if (pathname === '/') {
    pageElement = <HomePage />;
  } else if (pathname === '/sobre-nos') {
    title = 'Sobre Nós — Sheiza Servers S.U. Lda | Maputo';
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
      canonicalPath = '/servicos';
      pageElement = <ServicesPage />;
    }
  } else if (pathname === '/portfolio') {
    title = 'Portfólio e Casos de Sucesso — Sheiza Servers S.U. Lda';
    description =
      'Organizações em Moçambique que confiam na Sheiza Servers para Recursos Humanos, Contabilidade, Auditoria e Legalização de Empresas.';
    pageElement = <PortfolioPage />;
  } else if (pathname.startsWith('/portfolio/')) {
    const slug = pathname.replace('/portfolio/', '');
    const project = getProjectBySlug(slug);
    if (project) {
      title = `${project.clientName} — Portfólio Sheiza Servers S.U. Lda`;
      description = project.shortDescription;
      pageElement = <CaseStudyPage project={project} />;
    } else {
      canonicalPath = '/portfolio';
      pageElement = <PortfolioPage />;
    }
  } else if (pathname === '/sectores-de-actuacao') {
    title = 'Sectores de Actuação — Sheiza Servers S.U. Lda';
    description =
      'Apoiamos organizações em Hotelaria, ONGs, Sector Financeiro, Energia e Minas, Transporte e Logística, Engenharia, Comércio e Tecnologias de Informação.';
    pageElement = <IndustriesPage />;
  } else if (pathname === '/contactos') {
    title = 'Contactos e Consultoria — Sheiza Servers S.U. Lda';
    description =
      'Contacte a Sheiza Servers em Maputo. Bairro da Malhangalene, Rua da Resistência, Nº 60. Telefones +258 84 741 8418 e +258 87 846 9816.';
    pageElement = <ContactPage />;
  } else {
    title = 'Página Não Encontrada — Sheiza Servers S.U. Lda';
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
    updateMetaTag('meta[name="description"]', description);
    updateMetaTag('meta[property="og:title"]', title);
    updateMetaTag('meta[property="og:description"]', description);
    updateMetaTag('meta[name="twitter:title"]', title);
    updateMetaTag('meta[name="twitter:description"]', description);

    const origin =
      typeof window !== 'undefined' ? window.location.origin : 'https://sheizaservers.co.mz';
    const fullUrl = `${origin}${canonicalPath}`;
    updateMetaTag('meta[property="og:url"]', fullUrl);
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) {
      canonical.setAttribute('href', fullUrl);
    }
  }, [title, description, canonicalPath]);

  return (
    <div className="min-h-screen flex flex-col bg-[#020B24]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:px-4 focus:py-2 focus:bg-[#E9A000] focus:text-[#020B24] focus:font-semibold focus:text-xs focus:rounded-[8px]"
      >
        Saltar para o conteúdo principal
      </a>
      <Navbar />
      <main id="main-content" className="flex-1">
        <Suspense fallback={<RouteFallback />}>{pageElement}</Suspense>
      </main>
      <Footer />
      <FloatingWhatsApp />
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
