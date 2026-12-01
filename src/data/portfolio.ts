export type PortfolioFilterCategory =
  | 'Todos'
  | 'Recursos Humanos'
  | 'Contabilidade'
  | 'Auditoria'
  | 'Consultoria Empresarial'
  | 'Legalização de Empresas';

export interface PortfolioProject {
  slug: string;
  clientName: string;
  servicesProvided: string[];
  filterCategories: Exclude<PortfolioFilterCategory, 'Todos'>[];
  shortDescription: string;
  activitiesPerformed: string[];
  documentedOutcomes: string;
}

export const PORTFOLIO_FILTERS: PortfolioFilterCategory[] = [
  'Todos',
  'Recursos Humanos',
  'Contabilidade',
  'Auditoria',
  'Consultoria Empresarial',
  'Legalização de Empresas',
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    slug: 'massalu',
    clientName: 'MASSALU',
    servicesProvided: ['Recursos Humanos', 'Contabilidade', 'Auditoria'],
    filterCategories: ['Recursos Humanos', 'Contabilidade', 'Auditoria'],
    shortDescription:
      'Prestação de serviços integrados de gestão de recursos humanos, processamento salarial, assiduidade, férias, gestão fiscal, reconciliações, fecho de contas, demonstrações financeiras e avaliação de processos internos.',
    activitiesPerformed: [
      'Gestão integrada de recursos humanos',
      'Processamento salarial',
      'Controlo de assiduidade e gestão de férias',
      'Gestão fiscal e reconciliações',
      'Fecho de contas e preparação de demonstrações financeiras',
      'Avaliação de processos internos',
    ],
    documentedOutcomes:
      'Integração das rotinas de recursos humanos, contabilidade e controlo interno numa operação coordenada.',
  },
  {
    slug: 'webworx',
    clientName: 'WEBWORX',
    servicesProvided: ['Auditoria Financeira'],
    filterCategories: ['Auditoria'],
    shortDescription:
      'Avaliação de riscos, políticas e procedimentos, verificação de processos internos, análise documental e reconciliações bancárias, contribuindo para reforçar a transparência e o controlo financeiro.',
    activitiesPerformed: [
      'Avaliação de riscos operacionais e financeiros',
      'Revisão de políticas e procedimentos',
      'Verificação de processos internos',
      'Análise documental detalhada',
      'Reconciliações bancárias',
    ],
    documentedOutcomes:
      'Reforço da transparência e do controlo financeiro interno da organização.',
  },
  {
    slug: 'aroma-caseiro',
    clientName: 'AROMA CASEIRO',
    servicesProvided: ['Recursos Humanos'],
    filterCategories: ['Recursos Humanos'],
    shortDescription:
      'Recrutamento e selecção, criação de regulamentos internos, controlo de assiduidade, gestão de férias, apoio disciplinar e regularização documental.',
    activitiesPerformed: [
      'Recrutamento e selecção de colaboradores',
      'Elaboração de regulamentos internos',
      'Controlo de assiduidade e gestão de férias',
      'Apoio na gestão disciplinar',
      'Regularização documental do pessoal',
    ],
    documentedOutcomes:
      'Estruturação dos procedimentos de recursos humanos e organização documental dos processos de pessoal.',
  },
  {
    slug: 'kienesis',
    clientName: 'KIENESIS',
    servicesProvided: ['Contabilidade'],
    filterCategories: ['Contabilidade'],
    shortDescription:
      'Lançamentos contabilísticos, reconciliações bancárias, monitoria de obrigações fiscais, preparação de balancetes mensais e relatórios financeiros.',
    activitiesPerformed: [
      'Execução de lançamentos contabilísticos',
      'Reconciliações bancárias periódicas',
      'Monitoria de obrigações fiscais aplicáveis',
      'Preparação de balancetes mensais',
      'Elaboração de relatórios financeiros',
    ],
    documentedOutcomes:
      'Acompanhamento contabilístico contínuo para apoiar a organização financeira e o cumprimento fiscal.',
  },
  {
    slug: 'tela-eventos',
    clientName: 'TELA EVENTOS',
    servicesProvided: ['Contabilidade Fiscal', 'Gestão do Ciclo de Vida do Pessoal'],
    filterCategories: ['Contabilidade', 'Recursos Humanos'],
    shortDescription:
      'Apoio à gestão de recursos humanos, recrutamento, integração, processamento salarial, avaliação de desempenho e cumprimento das obrigações fiscais.',
    activitiesPerformed: [
      'Apoio à gestão do ciclo de vida do pessoal',
      'Recrutamento e integração de colaboradores',
      'Processamento salarial',
      'Apoio à avaliação de desempenho',
      'Acompanhamento e cumprimento das obrigações fiscais',
    ],
    documentedOutcomes:
      'Articulação estruturada entre a gestão de equipas e a conformidade contabilística e fiscal.',
  },
  {
    slug: 'xidzavane',
    clientName: 'XIDZAVANE',
    servicesProvided: ['Consultoria em Recursos Humanos'],
    filterCategories: ['Recursos Humanos', 'Consultoria Empresarial'],
    shortDescription:
      'Optimização de processos, desenvolvimento de políticas e estratégias de recursos humanos e fortalecimento da estrutura organizacional.',
    activitiesPerformed: [
      'Diagnóstico e optimização de processos internos',
      'Desenvolvimento de políticas e estratégias de recursos humanos',
      'Apoio ao fortalecimento da estrutura organizacional',
    ],
    documentedOutcomes:
      'Maior clareza organizacional e alinhamento de políticas de gestão de pessoas.',
  },
  {
    slug: 'great-goldman',
    clientName: 'GREAT GOLDMAN S.U. LDA',
    servicesProvided: ['Constituição e Legalização de Empresas'],
    filterCategories: ['Legalização de Empresas'],
    shortDescription: 'Apoio na constituição e legalização da empresa.',
    activitiesPerformed: [
      'Acompanhamento dos trâmites de constituição societária',
      'Apoio integral no processo de legalização da empresa',
    ],
    documentedOutcomes:
      'Formalização empresarial concluída em conformidade com os requisitos legais aplicáveis.',
  },
  {
    slug: 'conseperitauto',
    clientName: 'CONSEPERITAUTO',
    servicesProvided: [
      'Constituição e Legalização de Empresas',
      'Consultoria em Seguros e Peritagem Automóvel',
    ],
    filterCategories: ['Legalização de Empresas', 'Consultoria Empresarial'],
    shortDescription:
      'Apoio nos processos de constituição e legalização da empresa, juntamente com desenvolvimento de estratégia de marca e comunicação.',
    activitiesPerformed: [
      'Apoio nos processos de constituição e legalização da empresa',
      'Consultoria empresarial aplicada ao posicionamento em seguros e peritagem automóvel',
      'Desenvolvimento de estratégia de marca e comunicação',
    ],
    documentedOutcomes:
      'Formalização societária integrada ao posicionamento institucional e comercial da empresa.',
  },
];

export function getProjectBySlug(slug: string): PortfolioProject | undefined {
  return PORTFOLIO_PROJECTS.find((p) => p.slug === slug);
}
