export type IndustryIconKey =
  | 'hotel'
  | 'globeHeart'
  | 'landmark'
  | 'zap'
  | 'truck'
  | 'hardHat'
  | 'store'
  | 'cpu';

export interface IndustryItem {
  id: string;
  name: string;
  iconKey: IndustryIconKey;
  context: string;
  relevantServices: string[];
}

export const INDUSTRIES: IndustryItem[] = [
  {
    id: 'hotelaria-e-restauracao',
    name: 'Hotelaria e Restauração',
    iconKey: 'hotel',
    context:
      'Apoiamos unidades hoteleiras e estabelecimentos de restauração na organização de equipas, controlo de assiduidade, licenciamento e regularidade contabilística.',
    relevantServices: ['Recursos Humanos', 'Contabilidade', 'Legalização de Empresas'],
  },
  {
    id: 'organizacoes-nao-governamentais',
    name: 'Organizações Não-Governamentais',
    iconKey: 'globeHeart',
    context:
      'Reforçamos a transparência financeira, os controlos internos, a verificação documental e a administração de pessoal para projectos sociais e institucionais.',
    relevantServices: ['Auditoria', 'Contabilidade', 'Recursos Humanos'],
  },
  {
    id: 'sector-financeiro',
    name: 'Sector Financeiro',
    iconKey: 'landmark',
    context:
      'Contribuímos com análise de riscos, auditoria de processos, organização contabilística e estruturação de equipas alinhadas ao rigor regulatório.',
    relevantServices: ['Auditoria', 'Contabilidade', 'Consultoria Empresarial'],
  },
  {
    id: 'energia-e-minas',
    name: 'Energia e Minas',
    iconKey: 'zap',
    context:
      'Apoiamos empresas fornecedoras e operadoras na formalização societária, conformidade laboral, gestão documental e controlos administrativos.',
    relevantServices: ['Legalização de Empresas', 'Processos Administrativos', 'Recursos Humanos'],
  },
  {
    id: 'transporte-e-logistica',
    name: 'Transporte e Logística',
    iconKey: 'truck',
    context:
      'Estruturamos processos administrativos, recrutamento operacional, controlo de pessoal e acompanhamento fiscal para empresas de mobilidade e carga.',
    relevantServices: ['Processos Administrativos', 'Recursos Humanos', 'Contabilidade'],
  },
  {
    id: 'engenharia-e-construcao',
    name: 'Engenharia e Construção',
    iconKey: 'hardHat',
    context:
      'Acompanhamos alvarás, licenciamento, administração de equipas técnicas e reconciliações financeiras em operações por projecto.',
    relevantServices: ['Legalização de Empresas', 'Recursos Humanos', 'Auditoria'],
  },
  {
    id: 'servicos-e-comercio',
    name: 'Serviços e Comércio',
    iconKey: 'store',
    context:
      'Orientamos MPME’s comerciais e prestadores de serviços desde a constituição legal até à mentoria de vendas e gestão contabilística.',
    relevantServices: ['Consultoria Empresarial', 'Mentoria de Vendas', 'Contabilidade'],
  },
  {
    id: 'tecnologias-de-informacao',
    name: 'Tecnologias de Informação',
    iconKey: 'cpu',
    context:
      'Apoiamos empresas tecnológicas no controlo financeiro, auditoria de procedimentos, recrutamento qualificado e organização administrativa.',
    relevantServices: ['Auditoria', 'Contabilidade', 'Recursos Humanos'],
  },
];
