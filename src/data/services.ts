export type ServiceIconKey =
  | 'briefcase'
  | 'fileCheck'
  | 'users'
  | 'calculator'
  | 'searchCheck'
  | 'trendingUp'
  | 'folderKanban';

export interface CorporateService {
  slug: string;
  route: string;
  index: string;
  title: string;
  shortDescription: string;
  fullIntro: string;
  iconKey: ServiceIconKey;
  scopeItems: string[];
  deliverablesNote: string;
  imageKey: 'heroExecutives' | 'aboutConsultation' | 'hrRecruitment' | 'financeAudit' | 'corporateTeam';
}

export const CORPORATE_SERVICES: CorporateService[] = [
  {
    slug: 'consultoria-empresarial',
    route: '/servicos/consultoria-empresarial',
    index: '01',
    title: 'Consultoria Empresarial',
    shortDescription:
      'Orientação estratégica e operacional para apoiar empresários na organização do negócio, tomada de decisões e melhoria da gestão.',
    fullIntro:
      'Apoiamos empreendedores e gestores em Moçambique na estruturação organizacional dos seus negócios, oferecendo orientação prática para melhorar a eficiência operacional e sustentar decisões estratégicas.',
    iconKey: 'briefcase',
    scopeItems: [
      'Organização do negócio',
      'Melhoria da gestão',
      'Apoio à tomada de decisões empresariais',
      'Estruturação operacional',
      'Desenvolvimento empresarial',
    ],
    deliverablesNote:
      'Actuamos de forma próxima à direcção da empresa, alinhando processos internos e prioridades de crescimento sustentável.',
    imageKey: 'aboutConsultation',
  },
  {
    slug: 'legalizacao-de-empresas',
    route: '/servicos/legalizacao-de-empresas',
    index: '02',
    title: 'Legalização de Empresas',
    shortDescription:
      'Constituição e formalização de empresas, reserva de nome, NUIT, licenciamento, alvarás, início de actividade, INSS, certidões e outros processos empresariais.',
    fullIntro:
      'Conduzimos todo o percurso de constituição e regularização empresarial junto das entidades competentes em Moçambique, reduzindo o desgaste burocrático e garantindo conformidade desde o início da actividade.',
    iconKey: 'fileCheck',
    scopeItems: [
      'Constituição de empresas',
      'Formalização de empresas',
      'Reserva de nome',
      'Registo de NUIT',
      'Licenciamento',
      'Obtenção de alvarás',
      'Declaração de início de actividade',
      'Processos junto do INSS',
      'Emissão e renovação de certidões',
      'Outras formalidades empresariais',
    ],
    deliverablesNote:
      'Acompanhamento completo de cada etapa documental para que a sua organização opere de forma regular e segura.',
    imageKey: 'heroExecutives',
  },
  {
    slug: 'recursos-humanos',
    route: '/servicos/recursos-humanos',
    index: '03',
    title: 'Recursos Humanos',
    shortDescription:
      'Recrutamento e selecção, identificação de candidatos, organização de processos de pessoal, estruturação de equipas e apoio administrativo de RH.',
    fullIntro:
      'Estruturamos a gestão de pessoas da sua organização — desde a identificação e selecção de talento até à administração diária do pessoal, conformidade documental e definição de políticas internas.',
    iconKey: 'users',
    scopeItems: [
      'Recrutamento e selecção',
      'Identificação de candidatos',
      'Integração de colaboradores',
      'Administração de pessoal',
      'Organização de documentação de pessoal',
      'Controlo de assiduidade',
      'Gestão de férias',
      'Gestão disciplinar',
      'Políticas e procedimentos de Recursos Humanos',
      'Estruturação de equipas',
    ],
    deliverablesNote:
      'Contribuímos para ambientes de trabalho organizados, processos laborais conformes e equipas alinhadas aos objectivos do negócio.',
    imageKey: 'hrRecruitment',
  },
  {
    slug: 'contabilidade',
    route: '/servicos/contabilidade',
    index: '04',
    title: 'Contabilidade',
    shortDescription:
      'Serviços de apoio contabilístico e financeiro, contribuindo para uma gestão organizada e para o cumprimento das obrigações aplicáveis.',
    fullIntro:
      'Garantimos rigor na organização contabilística e no acompanhamento das obrigações fiscais aplicáveis, oferecendo clareza sobre a saúde financeira da empresa e apoio contínuo para a conformidade.',
    iconKey: 'calculator',
    scopeItems: [
      'Lançamentos contabilísticos',
      'Reconciliações bancárias',
      'Organização contabilística',
      'Preparação de relatórios financeiros',
      'Elaboração de balancetes mensais',
      'Apoio ao cumprimento fiscal',
      'Obrigações relacionadas com IVA, IRPS e IRPC, conforme aplicável',
    ],
    deliverablesNote:
      'Informação financeira estruturada e actualizada para apoiar a gestão corrente e o cumprimento atempado das obrigações.',
    imageKey: 'financeAudit',
  },
  {
    slug: 'auditoria',
    route: '/servicos/auditoria',
    index: '05',
    title: 'Auditoria',
    shortDescription:
      'Análise de processos, identificação de riscos e oportunidades de melhoria, visando fortalecer a eficiência e o controlo empresarial.',
    fullIntro:
      'Realizamos análises independentes e detalhadas de processos internos, registos documentais e fluxos financeiros para identificar vulnerabilidades, reforçar controlos e recomendar melhorias práticas.',
    iconKey: 'searchCheck',
    scopeItems: [
      'Análise de processos empresariais',
      'Identificação de riscos',
      'Avaliação de controlos internos',
      'Verificação documental',
      'Reconciliações financeiras',
      'Identificação de oportunidades de melhoria',
      'Recomendações práticas aplicáveis',
    ],
    deliverablesNote:
      'Reforçamos a transparência, a fiabilidade dos registos e a capacidade de controlo da administração sobre as operações.',
    imageKey: 'financeAudit',
  },
  {
    slug: 'mentoria-de-vendas',
    route: '/servicos/mentoria-de-vendas',
    index: '06',
    title: 'Mentoria de Vendas',
    shortDescription:
      'Apoio a equipas comerciais em prospecção, gestão de clientes, abordagem, negociação, fidelização, metas e desenvolvimento do desempenho comercial.',
    fullIntro:
      'Capacitamos e acompanhamos equipas comerciais para estruturar o ciclo de vendas, melhorar a abordagem ao mercado e fortalecer relações duradouras com os clientes.',
    iconKey: 'trendingUp',
    scopeItems: [
      'Desenvolvimento de equipas comerciais',
      'Estratégias de prospecção',
      'Gestão de carteira de clientes',
      'Técnicas de abordagem comercial',
      'Condução de negociações',
      'Fidelização de clientes',
      'Estruturação e acompanhamento de metas',
      'Desenvolvimento do desempenho comercial',
    ],
    deliverablesNote:
      'Acompanhamento orientado à prática comercial real das empresas no mercado moçambicano.',
    imageKey: 'corporateTeam',
  },
  {
    slug: 'processos-administrativos',
    route: '/servicos/processos-administrativos',
    index: '07',
    title: 'Processos Administrativos',
    shortDescription:
      'Acompanhamento e organização de procedimentos administrativos, reduzindo a complexidade burocrática e melhorando a eficiência operacional.',
    fullIntro:
      'Ajudamos empresas a organizar rotinas administrativas, arquivos documentais e fluxos internos para eliminar gargalos operacionais e libertar os gestores para o foco estratégico.',
    iconKey: 'folderKanban',
    scopeItems: [
      'Organização administrativa',
      'Estruturação de procedimentos administrativos',
      'Gestão documental',
      'Acompanhamento contínuo de processos',
      'Optimização da eficiência operacional',
      'Redução da complexidade burocrática',
    ],
    deliverablesNote:
      'Rotinas mais claras, documentação acessível e maior previsibilidade no dia-a-dia empresarial.',
    imageKey: 'aboutConsultation',
  },
];

export function getServiceBySlug(slug: string): CorporateService | undefined {
  return CORPORATE_SERVICES.find((service) => service.slug === slug);
}
