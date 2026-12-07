export type ServiceIconKey =
  | 'briefcase'
  | 'fileCheck'
  | 'users'
  | 'calculator'
  | 'searchCheck'
  | 'trendingUp'
  | 'folderKanban';

export type CorporateImageKey =
  | 'heroExecutives'
  | 'aboutConsultation'
  | 'hrRecruitment'
  | 'financeAudit'
  | 'corporateTeam'
  | 'businessStrategy'
  | 'legalizationDocs'
  | 'salesMentoring'
  | 'adminProcesses';

export interface ServiceScopeGroup {
  title: string;
  items: string[];
}

export interface CorporateService {
  slug: string;
  route: string;
  index: string;
  title: string;
  shortDescription: string;
  fullIntro: string;
  iconKey: ServiceIconKey;
  scopeItems: string[];
  scopeGroups?: ServiceScopeGroup[];
  deliverablesNote: string;
  imageKey: CorporateImageKey;
  imageAlt: string;
}

export const CORPORATE_SERVICES: CorporateService[] = [
  {
    slug: 'consultoria-empresarial',
    route: '/servicos/consultoria-empresarial',
    index: '01',
    title: 'Consultoria Empresarial',
    shortDescription:
      'Consultoria empresarial, planeamento estratégico, estratégias de posicionamento e diferenciação de marca e elaboração e implementação de projectos.',
    fullIntro:
      'Apoiamos empresas e empreendedores em Moçambique na elaboração e implementação de projectos, definição de estratégias de posicionamento e diferenciação de marca no mercado, planeamento estratégico e organização operacional do negócio.',
    iconKey: 'briefcase',
    scopeItems: [
      'Elaboração, desenvolvimento e implementação de projectos',
      'Estratégias de posicionamento e diferenciação de marca no mercado',
      'Consultoria empresarial, planeamento estratégico e desenvolvimento de projectos',
      'Organização do negócio e estruturação operacional',
      'Apoio à tomada de decisões empresariais e melhoria da gestão',
    ],
    deliverablesNote:
      'Actuamos de forma próxima à direcção da empresa, transformando prioridades estratégicas em projectos estruturados, posicionamento competitivo sólido e crescimento sustentável.',
    imageKey: 'businessStrategy',
    imageAlt:
      'Consultores empresariais da Sheiza Servers a analisar estratégias de posicionamento de marca e planos de implementação de projectos',
  },
  {
    slug: 'legalizacao-de-empresas',
    route: '/servicos/legalizacao-de-empresas',
    index: '02',
    title: 'Legalização de Empresas',
    shortDescription:
      'Constituição e formalização de empresas, reserva de nome, NUIT, licenciamento, alvarás, início de actividade, INSS, certidões, estatutos no BR, registo de marcas e conta bancária empresarial.',
    fullIntro:
      'Conduzimos todo o percurso de constituição, formalização e regularização empresarial junto das entidades competentes em Moçambique — desde estatutos, publicação no Boletim da República e certidões até ao NUIT, licenciamento, alvarás, INSS, registo de marcas e abertura de conta bancária empresarial.',
    iconKey: 'fileCheck',
    scopeItems: [
      'Constituição e formalização de empresas',
      'Reserva de nome',
      'Elaboração dos estatutos da empresa',
      'Publicação dos estatutos no Boletim da República (BR)',
      'Certidões',
      'Certidão definitiva',
      'Obtenção do NUIT',
      'Início de actividade',
      'Inscrição no INSS',
      'Licenciamento e obtenção de alvarás',
      'Registo de marcas',
      'Abertura de conta bancária empresarial',
      'Outros processos de legalização empresarial',
    ],
    scopeGroups: [
      {
        title: 'Constituição e Estatutos Societários',
        items: [
          'Constituição e formalização de empresas',
          'Reserva de nome',
          'Elaboração dos estatutos da empresa',
          'Publicação dos estatutos no Boletim da República (BR)',
          'Certidões',
          'Certidão definitiva',
        ],
      },
      {
        title: 'Registos Fiscais, Laborais e Bancários',
        items: [
          'Obtenção do NUIT',
          'Início de actividade',
          'Inscrição no INSS',
          'Abertura de conta bancária empresarial',
        ],
      },
      {
        title: 'Licenciamento, Marca e Outras Formalidades',
        items: [
          'Licenciamento e obtenção de alvarás',
          'Registo de marcas',
          'Outros processos de legalização empresarial',
        ],
      },
    ],
    deliverablesNote:
      'Acompanhamento completo de cada etapa documental para que a sua organização opere de forma regular, protegida e em total conformidade legal.',
    imageKey: 'legalizationDocs',
    imageAlt:
      'Especialista corporativo a analisar estatutos societários, certidões e documentação oficial para legalização de empresas',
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
    imageAlt:
      'Equipa de Recursos Humanos em entrevista de recrutamento e selecção de colaboradores',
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
    imageAlt:
      'Equipa financeira e contabilística a rever demonstrações financeiras e balancetes mensais',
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
    imageKey: 'aboutConsultation',
    imageAlt:
      'Consultores de auditoria a avaliar controlos internos e processos documentais empresariais',
  },
  {
    slug: 'mentoria-de-vendas',
    route: '/servicos/mentoria-de-vendas',
    index: '06',
    title: 'Mentoria de Vendas',
    shortDescription:
      'Assessoria estratégica para captação e fecho de novos negócios, mentoria em prospecção e fidelização de clientes, formação para departamentos de vendas e desenvolvimento de competências em negociações comerciais e vendas.',
    fullIntro:
      'Capacitamos departamentos comerciais e equipas de vendas através de assessoria estratégica para captação e fecho de novos negócios, mentoria em prospecção e fidelização de clientes e formação especializada em negociações comerciais e vendas.',
    iconKey: 'trendingUp',
    scopeItems: [
      'Assessoria estratégica para captação e fecho de novos negócios',
      'Mentoria em prospecção e fidelização de clientes',
      'Formação para departamentos de vendas',
      'Desenvolvimento de competências em negociações comerciais e vendas',
    ],
    deliverablesNote:
      'Sessões práticas de mentoria e capacitação comercial orientadas para fortalecer departamentos de vendas e gerar resultados consistentes no mercado moçambicano.',
    imageKey: 'salesMentoring',
    imageAlt:
      'Mentor comercial a conduzir uma sessão de formação e mentoria em estratégias de vendas para equipa comercial em sala de conferências',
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
    imageKey: 'adminProcesses',
    imageAlt:
      'Profissional administrativa a organizar pastas, dossiês e arquivos documentais em escritório estruturado',
  },
];

export function getServiceBySlug(slug: string): CorporateService | undefined {
  return CORPORATE_SERVICES.find((service) => service.slug === slug);
}
