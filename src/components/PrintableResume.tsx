import {
  EDUCATION,
  PROFILE,
  SKILL_ROWS,
  SOCIAL_LINKS,
} from '../data/portfolio';

interface PrintableResumeProps {
  previewMode?: boolean;
}

const PRINT_EXPERIENCES = [
  {
    id: 'exp-morning-show',
    role: 'Editor e Produtor — Morning Show',
    organization: 'TV Jovem Pan',
    period: 'Nov 2026 - Atual',
    location: 'São Paulo, SP',
    bullets: [
      'Edito e produzo diariamente 2 horas de telejornalismo ao vivo (10h às 12h), coordenando apuração em tempo real, espelho diário (rundown) e integração entre redação, estúdio e switcher.',
      'Redijo roteiros de teleprompter (TP), conduzo pré-entrevistas e estruturo briefings editoriais para garantir precisão informativa e agilidade de bancada para convidados e especialistas.',
      'Padronizo caracteres (GCs) no vMix e opero a ferramenta interna MS (ms-studio.ai.studio) para reduzir gargalos manuais na ronda de pautas e fechamento da equipe.',
    ],
  },
  {
    id: 'exp-frame-zero',
    role: 'Criador de Conteúdo — Frame Zero (@frame_zerobr)',
    organization: 'Projeto Autoral · Instagram',
    period: '2026 - Atual',
    location: 'São Paulo, SP',
    bullets: [
      'Planejo pautas editoriais e gravo vídeos autorais para o perfil @frame_zerobr (instagram.com/frame_zerobr), adaptando linguagem audiovisual, ritmo de roteiro e presença de câmera para o ambiente digital.',
    ],
  },
  {
    id: 'exp-documento-jp',
    role: 'Produtor — Documento Jovem Pan',
    organization: 'TV Jovem Pan',
    period: 'Jan 2026 - Nov 2026',
    location: 'São Paulo, SP',
    bullets: [
      'Produzi reportagens especiais e documentários de longa duração (50+ min), com entregas publicadas como "Geração Mamonas Assassinas: 30 Anos" e "Como E-Sports Viraram um Negócio Milionário?".',
      'Executei produção de fontes, elaboração de pautas, pré-entrevistas, condução de entrevistas e pesquisa/curadoria de imagens de arquivo para narrativa documental.',
    ],
  },
  {
    id: 'exp-jornal-da-manha',
    role: 'Produtor — Jornal da Manhã',
    organization: 'TV Jovem Pan',
    period: 'Jul 2025 - Jan 2026',
    location: 'São Paulo, SP',
    bullets: [
      'Produzi pautas, fontes e entrevistas para o telejornalismo matinal ao vivo e realizei reportagens externas na rua — incluindo sonora direta com o prefeito Ricardo Nunes (youtube.com/watch?v=VTz6UoeKxfU).',
    ],
  },
  {
    id: 'exp-editora-manole',
    role: 'Redação Publicitária',
    organization: 'Editora Manole',
    period: '2025',
    location: 'São Paulo, SP',
    bullets: [
      'Redigi textos promocionais, argumentos de campanha e roteiros curtos para lançamentos editoriais, traduzindo temas técnicos e acadêmicos para linguagem acessível.',
    ],
  },
];

const PRINT_SUMMARY =
  'Jornalista formado pela Faculdade Cásper Líbero (2026) e Editor e Produtor no Morning Show (TV Jovem Pan), com experiência comprovada em produção de TV ao vivo (2 horas diárias), reportagem especial (50+ min), apuração de rua, produção de conteúdo digital (@frame_zerobr) e criação da ferramenta editorial MS para agilizar fluxos de redação.';

/**
 * Currículo em coluna única linear (1 folha A4), compatível com leitura por ATS/IA,
 * padrão visual de varredura rápida (7,4s) e conformidade LGPD (sem foto ou dados pessoais sensíveis).
 */
export function PrintableResume({ previewMode = false }: PrintableResumeProps) {
  return (
    <article
      className={
        previewMode
          ? 'block bg-white text-black font-sans max-w-none p-0'
          : 'hidden print:block bg-white text-black font-sans max-w-none p-0'
      }
    >
      {/* 1. CABEÇALHO NO CORPO DO DOCUMENTO (LGPD · SEM FOTO/DOCUMENTOS) */}
      <header className="mb-3">
        <h1 className="text-[16pt] font-bold tracking-tight text-black leading-tight">
          {PROFILE.fullName}
        </h1>
        <p className="mt-0.5 text-[9.5pt] font-semibold text-neutral-800">
          {PROFILE.resumeTargetRole}
        </p>
        <p className="mt-1 text-[8.25pt] text-neutral-700 leading-snug">
          {PROFILE.resumeMeta.join(' | ')} | {SOCIAL_LINKS.phoneDisplay} |{' '}
          {SOCIAL_LINKS.email} |{' '}
          {SOCIAL_LINKS.linkedin.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')}
        </p>
      </header>

      {/* 2. RESUMO PROFISSIONAL */}
      <section className="mb-3">
        <h2 className="text-[9pt] font-bold uppercase tracking-wide text-black border-b border-neutral-800 pb-0.5 mb-1.5">
          Resumo Profissional
        </h2>
        <p className="text-[8.5pt] leading-snug text-neutral-900">
          {PRINT_SUMMARY}
        </p>
      </section>

      {/* 3. EXPERIÊNCIA PROFISSIONAL (CRONOLÓGICO REVERSO · COLUNA ÚNICA) */}
      <section className="mb-3">
        <h2 className="text-[9pt] font-bold uppercase tracking-wide text-black border-b border-neutral-800 pb-0.5 mb-2">
          Experiência Profissional
        </h2>
        <div className="space-y-2.5">
          {PRINT_EXPERIENCES.map((exp) => (
            <div key={exp.id}>
              <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                <h3 className="text-[9.2pt] font-bold text-black">
                  {exp.role}{' '}
                  <span className="font-normal text-neutral-700">
                    | {exp.organization}
                  </span>
                </h3>
                <span className="text-[8pt] text-neutral-700 whitespace-nowrap">
                  {exp.period} · {exp.location}
                </span>
              </div>
              <ul className="mt-0.5 space-y-0.5 pl-4 list-disc text-[8.35pt] leading-snug text-neutral-900">
                {exp.bullets.map((bullet, idx) => (
                  <li key={idx}>{bullet}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* 4. FORMAÇÃO ACADÊMICA */}
      <section className="mb-3">
        <h2 className="text-[9pt] font-bold uppercase tracking-wide text-black border-b border-neutral-800 pb-0.5 mb-1.5">
          Formação Acadêmica
        </h2>
        <div className="flex flex-wrap items-baseline justify-between gap-x-3">
          <div className="text-[9.2pt] font-bold text-black">
            {EDUCATION.degree}{' '}
            <span className="font-normal text-neutral-800">
              — {EDUCATION.institution}
            </span>
          </div>
          <span className="text-[8pt] text-neutral-700 whitespace-nowrap">
            {EDUCATION.status} · {EDUCATION.location}
          </span>
        </div>
        <p className="mt-0.5 text-[8.35pt] leading-snug text-neutral-900">
          - Trabalho de Conclusão de Curso (TCC): {EDUCATION.thesisTitle} —{' '}
          {EDUCATION.thesisDetail} (
          {EDUCATION.thesisUrl.replace(/^https?:\/\/(www\.)?/, '')})
        </p>
      </section>

      {/* 5. HABILIDADES E FERRAMENTAS */}
      <section className="mb-2.5">
        <h2 className="text-[9pt] font-bold uppercase tracking-wide text-black border-b border-neutral-800 pb-0.5 mb-1.5">
          Habilidades e Ferramentas
        </h2>
        <div className="space-y-1 text-[8.35pt] leading-snug text-neutral-900">
          {SKILL_ROWS.map((row) => (
            <div key={row.category}>
              <strong className="font-semibold text-black">
                {row.category}:
              </strong>{' '}
              {row.items.join(' · ')}
            </div>
          ))}
        </div>
      </section>

      {/* Nota discreta dentro do fluxo principal do documento */}
      <p className="text-[7.2pt] text-neutral-500 leading-snug">
        Nota: atuações iniciais em Jornal da Manhã, Documento Jovem Pan e Editora Manole realizadas em regime de estágio durante a graduação.
      </p>
    </article>
  );
}
