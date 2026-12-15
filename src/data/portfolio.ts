export type MainTab = 'portfolio' | 'curriculo';

export type ProjectCategory =
  | 'Todos'
  | 'TV & Ao Vivo'
  | 'Documentário'
  | 'Criação de Conteúdo'
  | 'Ferramentas de Redação';

export interface ProjectVideo {
  id: string;
  youtubeId: string;
  startSeconds?: number;
  title: string;
  shortLabel: string;
  date?: string;
  youtubeUrl: string;
}

export interface ProjectPhoto {
  id: string;
  src: string;
  shortLabel: string;
  caption: string;
  alt: string;
  objectPosition?: string;
}

export interface ProjectCreditEntry {
  label: string;
  content: string;
}

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, 'Todos'>;
  period: string;
  summary: string;
  /** Ficha Técnica & Bastidores estruturada para abertura em acordeão */
  technicalSheet: ProjectCreditEntry[];
  skills: string[];
  /** Vídeos reais do YouTube renderizados via Padrão Fachada (Facade Pattern) */
  videos: ProjectVideo[];
  /** Galeria opcional de fotos reais de bastidores */
  gallery?: ProjectPhoto[];
  projectUrl?: string;
  projectUrlLabel?: string;
  coverImage?: string;
  coverAlt: string;
}

export interface ExperienceBullet {
  text: string;
  linkUrl?: string;
  linkLabel?: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  trackLabel: string;
  period: string;
  location: string;
  current?: boolean;
  shortSummary: string;
  discreetNote?: string;
  bullets: ExperienceBullet[];
}

export interface SkillRow {
  category: string;
  items: string[];
}

// Marca profissional oficial "MS." e foto oficial de retrato
export const BRAND_LOGO_URL =
  '/assets/aistudio/Gemini_Generated_Image_e803re803re803re_ac095e72.jfif';

export const PROFILE_PHOTO_URL =
  '/assets/aistudio/WhatsApp_Image_2026-11-19_at_13.57.34_424164fa.jpeg';

// =========================================================================
// LINKS SOCIAIS E CONTATO — ATUALIZE SUAS URLs AQUI
// =========================================================================
export const SOCIAL_LINKS = {
  linkedin: 'https://www.linkedin.com/in/matheus-dumat-sartori-89985b291/',
  email: 'mdumat.sartori17@gmail.com',
  emailHref: 'mailto:mdumat.sartori17@gmail.com',
  phoneDisplay: '(11) 99109-5775',
  phoneHref: 'tel:+5511991095775',
  instagram: 'https://www.instagram.com/frame_zerobr/',
  msPortal: 'https://ms-studio.ai.studio/',
  emailDisplay: 'São Paulo, SP · Disponível para projetos editoriais e audiovisuais',
};

export const PROFILE = {
  brand: 'MATHEUS.SARTORI',
  fullName: 'Matheus Dumat Sartori',
  kicker: 'São Paulo, Brasil • Jornalista & Produtor Audiovisual',
  headline: 'Produção de TV, Conteúdo Audiovisual & Ferramentas de Redação',
  summary:
    'Sou Matheus Dumat Sartori, jornalista formado pela Faculdade Cásper Líbero e Editor e Produtor no Morning Show (TV Jovem Pan), programa exibido ao vivo diariamente das 10h às 12h. Conecto produção de fontes, edição de programas, criação de conteúdo e entusiasmo por ferramentas digitais para ressignificar a rotina do jornalismo.',
  resumeTargetRole:
    'Editor e Produtor Audiovisual | TV Ao Vivo, Reportagem & Conteúdo Multiplataforma',
  resumeSummary:
    'Jornalista formado pela Faculdade Cásper Líbero e Editor e Produtor no Morning Show (TV Jovem Pan). Experiência comprovada em produção de TV ao vivo (2h diárias), reportagem especial, apuração de rua e desenvolvimento de ferramentas internas para otimizar fluxos de redação sem abrir mão do rigor jornalístico.',
  resumeMeta: ['São Paulo, SP', 'Português (Nativo)', 'Inglês (Fluente)'],
  footerText: '© 2026 Matheus Dumat Sartori — Jornalismo • Audiovisual • São Paulo',
};

export const PORTFOLIO_CATEGORIES: ProjectCategory[] = [
  'Todos',
  'TV & Ao Vivo',
  'Documentário',
  'Criação de Conteúdo',
  'Ferramentas de Redação',
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'morning-show',
    number: '01',
    title: 'Morning Show — Edição e Produção de Programa Diário',
    subtitle: 'TV Jovem Pan · Ao vivo das 10h às 12h (2h diárias)',
    category: 'TV & Ao Vivo',
    period: 'Nov 2026 — Atual',
    summary:
      'Atuação diária como Editor e Produtor em um dos principais programas jornalísticos ao vivo do país, conectando apuração em tempo real, produção de fontes, edição de programa e integração direta entre redação, estúdio e switcher.',
    technicalSheet: [
      {
        label: 'Crédito oficial',
        content: 'Editor e Produtor (Efetivado).',
      },
      {
        label: 'Entregas operacionais',
        content:
          'Apuração em tempo real, fechamento de pautas quentes, produção de fontes, pré-entrevista e briefing editorial completo de convidados.',
      },
      {
        label: 'Roteiro & Estúdio',
        content:
          'Redação de teleprompter (TP) calibrada para ritmo de bancada, edição/fechamento de programa e preparação/revisão padronizada de caracteres (GCs) integrados ao vMix.',
      },
      {
        label: 'Artefatos de processo',
        content:
          'Estruturação de espelho diário (rundown), roteiro cronometrado e mapa de GCs.',
      },
    ],
    skills: [
      'Editor e Produtor',
      'Produção de Fontes',
      'Edição de Programa',
      'Teleprompter (TP)',
      'GCs no vMix',
    ],
    videos: [
      {
        id: 'morning-show-ep',
        youtubeId: 'MtpRB3MqCnw',
        title: 'Morning Show — Programa exibido ao vivo na TV Jovem Pan',
        shortLabel: 'Edição no YouTube',
        youtubeUrl: 'https://www.youtube.com/watch?v=MtpRB3MqCnw',
      },
    ],
    gallery: [
      {
        id: 'morning-bastidores-01',
        src: '/assets/aistudio/WhatsApp_Image_2026-11-30_at_18.08.18_3b545da7.jpeg',
        shortLabel: 'Bastidores · Estúdio',
        caption:
          'Bastidores no estúdio do Morning Show (TV Jovem Pan) com bancada, equipe de produção e convidados.',
        alt: 'Equipe de produção, apresentadores e convidados nos bastidores do estúdio do Morning Show na TV Jovem Pan',
        objectPosition: '50% 24%',
      },
    ],
    coverAlt: 'Morning Show na TV Jovem Pan',
  },
  {
    id: 'documento-jovem-pan',
    number: '02',
    title: 'Documento Jovem Pan — Reportagem Especial & Produção',
    subtitle: 'TV Jovem Pan · Projeto mais duradouro na emissora',
    category: 'TV & Ao Vivo',
    period: 'Jan 2026 — Nov 2026',
    summary:
      'Atuação contínua na produção de programas especiais de longa duração (50+ min) para a TV Jovem Pan, unindo pesquisa de arquivo, levantamento de personagens e narrativa documental para TV.',
    technicalSheet: [
      {
        label: 'Crédito oficial',
        content: 'Produtor — Reportagem Especial (TV Jovem Pan).',
      },
      {
        label: 'Entregas operacionais',
        content:
          'Produção de fontes, elaboração de pautas, pré-entrevistas, condução de entrevistas e pesquisa/curadoria de imagens de arquivo.',
      },
      {
        label: 'Vínculo inicial',
        content: 'Início na equipe em regime de estágio durante a graduação.',
      },
    ],
    skills: [
      'Produção de Fontes',
      'Elaboração de Pautas',
      'Entrevistas',
      'Pesquisa de Imagens',
      'Reportagem Especial',
    ],
    videos: [
      {
        id: 'doc-jp-mamonas',
        youtubeId: 'yPINkyfSWo0',
        startSeconds: 1164,
        title: 'Geração Mamonas Assassinas: 30 Anos de um Fenômeno Inesquecível',
        shortLabel: 'Geração Mamonas Assassinas',
        date: '04/04/2026',
        youtubeUrl: 'https://www.youtube.com/watch?v=yPINkyfSWo0&t=1164s',
      },
      {
        id: 'doc-jp-esports',
        youtubeId: 'q7c26CfXhDU',
        title: 'Como E-Sports Viraram um Negócio Milionário?',
        shortLabel: 'E-Sports: Negócio Milionário',
        date: '26/10/2025',
        youtubeUrl: 'https://www.youtube.com/watch?v=q7c26CfXhDU',
      },
    ],
    coverAlt: 'Reportagens especiais do Documento Jovem Pan',
  },
  {
    id: 'jornal-da-manha-ricardo-nunes',
    number: '03',
    title: 'Jornal da Manhã — Reportagem de Rua & Sonora',
    subtitle: 'TV Jovem Pan · Cobertura Externa com Ricardo Nunes',
    category: 'TV & Ao Vivo',
    period: 'Jul 2025 — Jan 2026',
    summary:
      'Atuação na produção do telejornalismo matinal da TV Jovem Pan com produção de fontes, redação de pautas e saídas em reportagens externas — incluindo pergunta direta e sonora com o prefeito de São Paulo, Ricardo Nunes, sobre mototáxis por aplicativo.',
    technicalSheet: [
      {
        label: 'Crédito oficial',
        content: 'Produtor — Jornal da Manhã (TV Jovem Pan).',
      },
      {
        label: 'Destaque de apuração',
        content:
          'Cobertura presencial na rua com pergunta direta ao prefeito de São Paulo, Ricardo Nunes, sobre mototáxis por aplicativo.',
      },
      {
        label: 'Entregas operacionais',
        content:
          'Produção de fontes, condução de entrevistas, redação de pautas para o telejornalismo matinal ao vivo e colaborações pontuais com o Documento Jovem Pan.',
      },
      {
        label: 'Vínculo inicial',
        content: 'Início na emissora em regime de estágio durante a graduação.',
      },
    ],
    skills: [
      'Reportagem de Rua',
      'Sonora Oficial',
      'Produção de Fontes',
      'Cobertura Externa',
      'Jornal da Manhã',
    ],
    videos: [
      {
        id: 'jm-ricardo-nunes',
        youtubeId: 'VTz6UoeKxfU',
        title: 'Pergunta direta ao prefeito Ricardo Nunes sobre mototáxis por aplicativo',
        shortLabel: 'Sonora · Ricardo Nunes',
        youtubeUrl: 'https://www.youtube.com/watch?v=VTz6UoeKxfU',
      },
    ],
    coverAlt: 'Cobertura de rua no Jornal da Manhã com sonora do prefeito Ricardo Nunes',
  },
  {
    id: 'aprender-a-viver-com',
    number: '04',
    title: 'Aprender a Viver Com: A Vida Após o AVC',
    subtitle: 'Documentário TCC · Faculdade Cásper Líbero (30 min)',
    category: 'Documentário',
    period: '2026',
    summary:
      'Documentário jornalístico desenvolvido como Trabalho de Conclusão de Curso (2026), retratando com escuta sensível e rigor informativo jornadas reais de reabilitação, autonomia e impacto familiar após o AVC.',
    technicalSheet: [
      {
        label: 'Crédito oficial',
        content:
          'Roteiro, Direção de Cena, Pesquisa e Captação (atuação em todas as frentes da produção documental, exceto edição de vídeo).',
      },
      {
        label: 'Entregas operacionais',
        content:
          'Pesquisa de personagens, apuração médica/neuropsicológica, roteirização, entrevistas em profundidade e captação em campo.',
      },
    ],
    skills: [
      'Documentário',
      'Produção de Fontes',
      'Roteiro',
      'Entrevistas',
      'Captação',
    ],
    videos: [
      {
        id: 'doc-avc-completo',
        youtubeId: 'JYALk316V9I',
        startSeconds: 397,
        title: 'Aprender a Viver Com: A Vida Após o AVC - Documentário',
        shortLabel: 'Documentário completo (30 min)',
        date: '2026',
        youtubeUrl: 'https://www.youtube.com/watch?v=JYALk316V9I&t=397s',
      },
    ],
    coverImage: '/src/assets/images/doc_avc_rehab_1796070079546.jpg',
    coverAlt: 'Documentário Aprender a Viver Com: A Vida Após o AVC',
  },
  {
    id: 'ms-portal',
    number: '05',
    title: 'MS — Ferramenta de Apoio à Produção e Redação',
    subtitle: 'Ferramenta Editorial Interna · TV Jovem Pan',
    category: 'Ferramentas de Redação',
    period: '2026',
    summary:
      'Ferramenta interna desenvolvida para agilizar os processos manuais do produtor na redação, mantendo o critério jornalístico humano no comando sem deixar a IA automatizar o trabalho editorial.',
    technicalSheet: [
      {
        label: 'Idealização & Arquitetura',
        content: 'Fluxo editorial interno para produtores e equipes de redação.',
      },
      {
        label: 'Entregas operacionais',
        content:
          'Agilização de rondas, pesquisa e organização de dados para reduzir gargalos manuais e acelerar o fechamento de pautas e caracteres (GCs).',
      },
      {
        label: 'Nota de Governança Editorial',
        content:
          'Ferramenta de apoio operacional para acelerar processos manuais; pauta, checagem cruzada e decisão editorial permanecem 100% humanas.',
      },
    ],
    skills: [
      'Ferramenta Interna',
      'Produtividade Editorial',
      'Apoio à Redação',
      'Governança Humana',
    ],
    videos: [],
    projectUrl: 'https://ms-studio.ai.studio/',
    projectUrlLabel: 'Acessar ferramenta MS',
    coverImage: '/src/assets/images/jp_terminal_editorial_1796070079728.jpg',
    coverAlt: 'Interface da ferramenta editorial interna MS para apoio à redação',
  },
  {
    id: 'frame-zero',
    number: '06',
    title: 'Frame Zero (@frame_zerobr) — Criação de Conteúdo',
    subtitle: 'Projeto Autoral no Instagram · Em construção',
    category: 'Criação de Conteúdo',
    period: '2026 — Atual',
    summary:
      'Página autoral de criação de conteúdo audiovisual em construção no Instagram, na qual atuo no planejamento de conteúdo e na gravação dos vídeos, unindo clareza editorial e ritmo para o digital.',
    technicalSheet: [
      {
        label: 'Crédito oficial',
        content: 'Criador de Conteúdo — Planejamento Editorial & Gravação.',
      },
      {
        label: 'Frentes de atuação',
        content:
          'Planejamento de conteúdo, definição de pautas, estruturação dos vídeos e gravação em câmera para construir a linguagem e a cadência da página no Instagram.',
      },
      {
        label: 'Estágio atual',
        content:
          'Projeto autoral em desenvolvimento contínuo no perfil @frame_zerobr, consolidando formatos e linha editorial no Instagram.',
      },
    ],
    skills: [
      'Planejamento de Conteúdo',
      'Gravação em Vídeo',
      'Pauta Digital',
      'Presença de Câmera',
      'Instagram',
    ],
    videos: [],
    projectUrl: 'https://www.instagram.com/frame_zerobr/',
    projectUrlLabel: 'Acessar @frame_zerobr no Instagram',
    coverImage: '/src/assets/images/frame_zero_editorial_1797182058577.jpg',
    coverAlt:
      'Mesa editorial de gravação com câmera, microfone e caderno de planejamento de conteúdo do projeto Frame Zero (@frame_zerobr)',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'exp-morning-show',
    role: 'Editor e Produtor — Morning Show',
    organization: 'TV Jovem Pan',
    trackLabel: 'TV Ao Vivo · Efetivado',
    period: 'Nov 2026 — Atual',
    location: 'São Paulo, SP',
    current: true,
    shortSummary:
      'Produção e edição diária de programa jornalístico ao vivo (10h às 12h), integrando redação, estúdio e switcher.',
    bullets: [
      {
        text: 'Atua na produção e edição diária do programa ao vivo (10h às 12h), consolidando a posição efetivada na emissora.',
      },
      {
        text: 'Apura pautas quentes em tempo real, produz fontes e estrutura o espelho diário em integração com estúdio e switcher.',
      },
      {
        text: 'Redige teleprompter (TP), realiza pré-entrevistas e elabora briefings editoriais para convidados e especialistas.',
      },
      {
        text: 'Padroniza caracteres (GCs) no vMix e mantém o MS para agilizar processos manuais de produção e rondas da equipe.',
      },
    ],
  },
  {
    id: 'exp-frame-zero',
    role: 'Criador de Conteúdo — Frame Zero (@frame_zerobr)',
    organization: 'Projeto Autoral · Instagram',
    trackLabel: 'Projeto Autoral',
    period: '2026 — Atual',
    location: 'São Paulo, SP',
    current: false,
    shortSummary:
      'Planejamento de pautas e gravação de vídeos para página autoral em construção no Instagram.',
    bullets: [
      {
        text: 'Conduz o planejamento de conteúdo, definição de pautas e construção editorial da página @frame_zerobr no Instagram.',
      },
      {
        text: 'Realiza a gravação dos vídeos autorais, adaptando linguagem audiovisual e presença de câmera para o ambiente digital.',
        linkUrl: 'https://www.instagram.com/frame_zerobr/',
        linkLabel: 'Acessar @frame_zerobr no Instagram',
      },
    ],
  },
  {
    id: 'exp-documento-jp',
    role: 'Produtor — Documento Jovem Pan',
    organization: 'TV Jovem Pan',
    trackLabel: 'Reportagem Especial',
    period: 'Jan 2026 — Nov 2026',
    location: 'São Paulo, SP',
    shortSummary:
      'Produção fixa de documentários e especiais de longa duração (50+ min), entrevistas e pesquisa de arquivo.',
    discreetNote:
      'Atuação iniciada como estagiário de jornalismo durante a graduação.',
    bullets: [
      {
        text: 'Atuou na produção fixa de programas especiais de longa duração (50+ min), como os especiais sobre os 30 anos dos Mamonas Assassinas e o mercado de E-Sports.',
      },
      {
        text: 'Executou produção de fontes, elaboração de pautas, condução de entrevistas e pesquisa/curadoria de imagens de arquivo.',
      },
    ],
  },
  {
    id: 'exp-jornal-da-manha',
    role: 'Produtor — Jornal da Manhã',
    organization: 'TV Jovem Pan',
    trackLabel: 'Telejornalismo Matinal',
    period: 'Jul 2025 — Jan 2026',
    location: 'São Paulo, SP',
    shortSummary:
      'Produção matinal ao vivo e reportagens de rua — incluindo sonora direta com o prefeito Ricardo Nunes.',
    discreetNote:
      'Atuação iniciada como estagiário de jornalismo durante a graduação.',
    bullets: [
      {
        text: 'Apoiou a produção do telejornalismo matinal ao vivo com produção de fontes, entrevistas, redação de pautas e colaborações pontuais com o Documento Jovem Pan.',
      },
      {
        text: 'Realizou coberturas externas na rua, incluindo apuração direta e pergunta ao prefeito de São Paulo, Ricardo Nunes, sobre mototáxis por aplicativo.',
        linkUrl: 'https://www.youtube.com/watch?v=VTz6UoeKxfU',
        linkLabel: 'Assistir trecho no YouTube',
      },
    ],
  },
  {
    id: 'exp-editora-manole',
    role: 'Redação Publicitária',
    organization: 'Editora Manole',
    trackLabel: 'Comunicação Editorial',
    period: '2025',
    location: 'São Paulo, SP',
    shortSummary:
      'Redação de campanhas, roteiros curtos e adaptação de conteúdos técnicos para comunicação acessível.',
    discreetNote: 'Atuação em regime de estágio durante a graduação.',
    bullets: [
      {
        text: 'Redigiu textos promocionais, argumentos de campanha e roteiros curtos para lançamentos editoriais e produtos digitais.',
      },
      {
        text: 'Adaptou conteúdos técnicos e acadêmicos para narrativas claras e acessíveis em múltiplos canais.',
      },
    ],
  },
];

export const EDUCATION = {
  degree: 'Bacharelado em Jornalismo',
  institution: 'Faculdade Cásper Líbero',
  location: 'São Paulo, SP',
  status: 'Concluído em Novembro de 2026',
  thesisTitle: 'Aprender a Viver Com: A Vida Após o AVC (Documentário, 30 min)',
  thesisDetail:
    'Atuação em pesquisa de personagens, roteiro, direção de cena, entrevistas em profundidade e captação em campo (todas as frentes, exceto edição de vídeo).',
  thesisUrl: 'https://www.youtube.com/watch?v=JYALk316V9I&t=397s',
};

export const SKILL_ROWS: SkillRow[] = [
  {
    category: 'TV Ao Vivo & Broadcast',
    items: [
      'Edição de Programa Ao Vivo',
      'Produção de Fontes',
      'Espelho Diário (Rundown)',
      'Teleprompter (TP)',
      'vMix & GCs',
      'ENPS',
      'Briefing de Convidados',
    ],
  },
  {
    category: 'Reportagem & Audiovisual',
    items: [
      'Reportagem Especial (50+ min)',
      'Apuração de Rua',
      'Roteiro Documental',
      'Captação em Campo',
      'Planejamento de Conteúdo & Gravação',
      'Pesquisa de Arquivo',
      'Adobe Premiere',
      'CapCut',
    ],
  },
  {
    category: 'Ferramentas Digitais & Redação',
    items: [
      'Ferramentas Internas de Redação (MS)',
      'Clipping RSS & Pesquisa Estruturada',
      'Organização de Fluxos Editoriais',
      'Governança Humana em Apoio Digital',
    ],
  },
];
