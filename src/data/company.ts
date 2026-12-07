export const COMPANY_INFO = {
  legalName: 'SHEIZA SERVERS S.U. LDA',
  shortName: 'Sheiza Servers',
  legalStructure: 'Sociedade Unipessoal por Quotas',
  nuit: '402261196',
  country: 'Moçambique',
  headquarters: 'Maputo, Moçambique',
  address: 'Bairro da Malhangalene, Rua da Resistência, Nº 60, Maputo, Moçambique',
  email: 'sheizaservers@gmail.com',
  phones: [
    {
      display: '+258 84 741 8418',
      raw: '258847418418',
      tel: 'tel:+258847418418',
    },
    {
      display: '+258 87 846 9816',
      raw: '258878469816',
      tel: 'tel:+258878469816',
    },
  ],
  whatsappDefaultMessage:
    'Olá, gostaria de obter informações sobre os serviços da Sheiza Servers.',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Rua+da+Resist%C3%AAncia+60,+Bairro+da+Malhangalene,+Maputo,+Mozambique',
  mission:
    'Oferecer soluções empresariais eficientes e inovadoras, promovendo a formalização, organização e crescimento sustentável dos negócios.',
  vision:
    'Ser uma empresa de referência em consultoria e serviços empresariais, reconhecida pela qualidade, credibilidade e excelência.',
  socialLinks: [
    { id: 'linkedin', label: 'LinkedIn', href: '' },
    {
      id: 'facebook',
      label: 'Facebook',
      href: 'https://www.facebook.com/share/18tzLxV56s/',
    },
    {
      id: 'instagram',
      label: 'Instagram',
      href: 'https://www.instagram.com/sheiza.servers?lqvp=ZmdncTZvcjZ1MTJj',
    },
  ],
} as const;

export function getWhatsAppUrl(phoneRaw: string, customMessage?: string): string {
  const text = encodeURIComponent(customMessage || COMPANY_INFO.whatsappDefaultMessage);
  return `https://wa.me/${phoneRaw}?text=${text}`;
}

export const CORPORATE_IMAGES = {
  heroExecutives: '/src/assets/images/hero_executives_1796136067420.jpg',
  aboutConsultation: '/src/assets/images/about_consultation_1796136068299.jpg',
  hrRecruitment: '/src/assets/images/hr_recruitment_interview_1796136067971.jpg',
  financeAudit: '/src/assets/images/finance_audit_team_1796136068391.jpg',
  corporateTeam: '/src/assets/images/corporate_team_cta_1796136069833.jpg',
  businessStrategy: '/src/assets/images/business_strategy_consulting_1796595215159.jpg',
  legalizationDocs: '/src/assets/images/company_legalization_docs_1796595214902.jpg',
  salesMentoring: '/src/assets/images/sales_mentoring_workshop_1796595213481.jpg',
  adminProcesses: '/src/assets/images/administrative_records_office_1796595214284.jpg',
} as const;

export const WHY_CHOOSE_ITEMS = [
  {
    title: 'Foco no Cliente',
    description:
      'Estabelecemos uma relação de proximidade e confiança, procurando compreender e superar as expectativas dos nossos clientes.',
    iconKey: 'target' as const,
  },
  {
    title: 'Integridade',
    description:
      'Actuamos com ética, transparência e responsabilidade em todas as nossas relações profissionais.',
    iconKey: 'shield' as const,
  },
  {
    title: 'Inovação',
    description:
      'Promovemos a melhoria contínua e a adopção de soluções eficazes e resolutivas.',
    iconKey: 'lightbulb' as const,
  },
  {
    title: 'Resiliência',
    description:
      'Enfrentamos desafios complexos com serenidade, flexibilidade e visão orientada para o crescimento sustentável.',
    iconKey: 'resilience' as const,
  },
  {
    title: 'Comprometimento',
    description:
      'Trabalhamos para entregar valor com responsabilidade, qualidade e dedicação.',
    iconKey: 'award' as const,
  },
];

export const CORE_VALUES = [
  {
    title: 'Foco no Cliente',
    description: 'Compreender e superar expectativas.',
  },
  {
    title: 'Integridade',
    description: 'Ética e transparência em todas as relações.',
  },
  {
    title: 'Inovação',
    description: 'Melhoria contínua e adopção de soluções eficazes e resolutivas.',
  },
  {
    title: 'Resiliência',
    description: 'Enfrentar desafios com visão de crescimento.',
  },
  {
    title: 'Comprometimento',
    description: 'Entregar valor com responsabilidade.',
  },
];

export const RECRUITMENT_STAGES = [
  {
    step: '01',
    title: 'Recrutamos os Melhores',
    description: 'Identificamos profissionais adequados às necessidades da empresa.',
  },
  {
    step: '02',
    title: 'Seleccionamos com Critério',
    description:
      'Realizamos entrevistas e análises para identificar os candidatos mais adequados.',
  },
  {
    step: '03',
    title: 'Avaliamos com Excelência',
    description: 'Analisamos competências, perfis e referências.',
  },
  {
    step: '04',
    title: 'Entregamos a Equipa',
    description:
      'Apresentamos profissionais seleccionados para integrar a organização.',
  },
];

export const APPROACH_STAGES = [
  {
    step: '01',
    title: 'Diagnóstico',
    description:
      'Analisamos a realidade operacional, financeira, fiscal e organizacional da empresa para identificar prioridades.',
  },
  {
    step: '02',
    title: 'Planeamento',
    description:
      'Definimos um plano de acção estruturado, alinhado às exigências legais e aos objectivos do negócio.',
  },
  {
    step: '03',
    title: 'Implementação',
    description:
      'Executamos as soluções definidas com rigor técnico, proximidade e simplificação de procedimentos.',
  },
  {
    step: '04',
    title: 'Acompanhamento',
    description:
      'Monitorizamos os processos implementados para assegurar conformidade contínua e melhoria operacional.',
  },
];
