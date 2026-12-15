import { jsPDF } from 'jspdf';
import {
  EDUCATION,
  EXPERIENCES,
  PROFILE,
  SKILL_ROWS,
  SOCIAL_LINKS,
} from '../data/portfolio';

const PDF_FILENAME = 'Curriculo_Matheus_Dumat_Sartori.pdf';

export interface GeneratedPdfResult {
  blobUrl: string;
  filename: string;
}

interface PdfExperienceEntry {
  role: string;
  organization: string;
  period: string;
  location: string;
  bullets: string[];
}

const PDF_EXPERIENCES: PdfExperienceEntry[] = [
  {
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
    role: 'Criador de Conteúdo — Frame Zero (@frame_zerobr)',
    organization: 'Projeto Autoral · Instagram',
    period: '2026 - Atual',
    location: 'São Paulo, SP',
    bullets: [
      'Planejo pautas editoriais e gravo vídeos autorais para o perfil @frame_zerobr (instagram.com/frame_zerobr), adaptando linguagem audiovisual, ritmo de roteiro e presença de câmera para o ambiente digital.',
    ],
  },
  {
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
    role: 'Produtor — Jornal da Manhã',
    organization: 'TV Jovem Pan',
    period: 'Jul 2025 - Jan 2026',
    location: 'São Paulo, SP',
    bullets: [
      'Produzi pautas, fontes e entrevistas para o telejornalismo matinal ao vivo e realizei reportagens externas na rua — incluindo sonora direta com o prefeito Ricardo Nunes (youtube.com/watch?v=VTz6UoeKxfU).',
    ],
  },
  {
    role: 'Redação Publicitária',
    organization: 'Editora Manole',
    period: '2025',
    location: 'São Paulo, SP',
    bullets: [
      'Redigi textos promocionais, argumentos de campanha e roteiros curtos para lançamentos editoriais, traduzindo temas técnicos e acadêmicos para linguagem acessível.',
    ],
  },
];

const PDF_SUMMARY =
  'Jornalista formado pela Faculdade Cásper Líbero (2026) e Editor e Produtor no Morning Show (TV Jovem Pan), com experiência comprovada em produção de TV ao vivo (2 horas diárias), reportagem especial (50+ min), apuração de rua, produção de conteúdo digital (@frame_zerobr) e criação da ferramenta editorial MS para agilizar fluxos de redação.';

/**
 * Gera um PDF vetorial de 1 folha A4 (210mm x 297mm) seguindo integralmente
 * boas práticas de leitura por ATS/IA (coluna única linear, sem tabelas ou caixas flutuantes,
 * fonte padrão com /ToUnicode íntegro, cabeçalho no corpo em conformidade com a LGPD,
 * títulos literais padrão, ordem cronológica reversa e verbos de ação com evidências verificáveis).
 */
export async function generateScriptResumePdf(
  autoSave = false,
): Promise<GeneratedPdfResult> {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
    compress: true,
  });

  const pageWidth = 210;
  const marginX = 14;
  const contentWidth = pageWidth - marginX * 2; // 182mm
  let y = 14;

  const ensureSpace = (neededMm: number) => {
    if (y + neededMm > 286) {
      // Segurança defensiva mantendo layout compacto em 1 folha
      y = Math.min(y, 286 - neededMm);
    }
  };

  const drawSectionHeading = (title: string) => {
    y += 2;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(15, 15, 15);
    doc.text(title, marginX, y);
    y += 1.6;
    doc.setDrawColor(40, 40, 40);
    doc.setLineWidth(0.35);
    doc.line(marginX, y, marginX + contentWidth, y);
    y += 4.2;
  };

  // =========================================================================
  // 1. CABEÇALHO NO CORPO DO DOCUMENTO (REGRA DOS 5 CAMPOS LGPD · SEM FOTO/DOCS)
  // =========================================================================
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(16);
  doc.setTextColor(10, 10, 10);
  doc.text(PROFILE.fullName, marginX, y);
  y += 5;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(45, 45, 45);
  doc.text(PROFILE.resumeTargetRole, marginX, y);
  y += 4.5;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(65, 65, 65);
  const contactLine = [
    PROFILE.resumeMeta.join(' | '),
    SOCIAL_LINKS.phoneDisplay,
    SOCIAL_LINKS.email,
    SOCIAL_LINKS.linkedin.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, ''),
  ].join('  |  ');
  const wrappedContact = doc.splitTextToSize(contactLine, contentWidth);
  doc.text(wrappedContact, marginX, y, { lineHeightFactor: 1.28 });
  y += wrappedContact.length * 3.8 + 1.5;

  // =========================================================================
  // 2. RESUMO PROFISSIONAL (TERÇO SUPERIOR · LEITURA EM 7,4s)
  // =========================================================================
  drawSectionHeading('RESUMO PROFISSIONAL');

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.8);
  doc.setTextColor(30, 30, 30);
  const summaryLines = doc.splitTextToSize(PDF_SUMMARY, contentWidth);
  doc.text(summaryLines, marginX, y, { lineHeightFactor: 1.3 });
  y += summaryLines.length * 3.85 + 2.5;

  // =========================================================================
  // 3. EXPERIÊNCIA PROFISSIONAL (CRONOLÓGICO REVERSO · COLUNA ÚNICA LINEAR)
  // =========================================================================
  drawSectionHeading('EXPERIÊNCIA PROFISSIONAL');

  PDF_EXPERIENCES.forEach((exp, idx) => {
    ensureSpace(18);

    // Linha única linear: Cargo | Organização | Período | Localização (evita quebra por tabelas)
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.2);
    doc.setTextColor(10, 10, 10);
    doc.text(`${exp.role}  |  ${exp.organization}`, marginX, y);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.2);
    doc.setTextColor(70, 70, 70);
    doc.text(`${exp.period}  ·  ${exp.location}`, marginX + contentWidth, y, {
      align: 'right',
    });

    y += 4.1;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(30, 30, 30);

    exp.bullets.forEach((bullet) => {
      // Hífen integrado à própria linha para cópia/extração linear perfeita (Ctrl+A / ATS)
      const bulletLines = doc.splitTextToSize(`- ${bullet}`, contentWidth - 2);
      doc.text(bulletLines, marginX + 1.5, y, { lineHeightFactor: 1.26 });
      y += bulletLines.length * 3.6 + 0.9;
    });

    if (idx < PDF_EXPERIENCES.length - 1) {
      y += 1.8;
    }
  });

  // =========================================================================
  // 4. FORMAÇÃO ACADÊMICA
  // =========================================================================
  drawSectionHeading('FORMAÇÃO ACADÊMICA');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.2);
  doc.setTextColor(10, 10, 10);
  doc.text(`${EDUCATION.degree} — ${EDUCATION.institution}`, marginX, y);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.2);
  doc.setTextColor(70, 70, 70);
  doc.text(
    `${EDUCATION.status}  ·  ${EDUCATION.location}`,
    marginX + contentWidth,
    y,
    { align: 'right' },
  );
  y += 4.1;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(30, 30, 30);
  const tccLines = doc.splitTextToSize(
    `- Trabalho de Conclusão de Curso (TCC): ${EDUCATION.thesisTitle} — ${EDUCATION.thesisDetail} (${EDUCATION.thesisUrl.replace(/^https?:\/\/(www\.)?/, '')})`,
    contentWidth - 2,
  );
  doc.text(tccLines, marginX + 1.5, y, { lineHeightFactor: 1.26 });
  y += tccLines.length * 3.6 + 2.5;

  // =========================================================================
  // 5. HABILIDADES E FERRAMENTAS
  // =========================================================================
  drawSectionHeading('HABILIDADES E FERRAMENTAS');

  SKILL_ROWS.forEach((row) => {
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(30, 30, 30);
    const lineText = `${row.category}: ${row.items.join(' · ')}`;
    const wrapped = doc.splitTextToSize(lineText, contentWidth);
    doc.text(wrapped, marginX, y, { lineHeightFactor: 1.26 });
    y += wrapped.length * 3.6 + 1;
  });

  // Nota discreta no corpo inferior (fora da área de footer/margin stripping)
  y += 2;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.4);
  doc.setTextColor(115, 115, 115);
  doc.text(
    'Nota: atuações iniciais em Jornal da Manhã, Documento Jovem Pan e Editora Manole realizadas em regime de estágio durante a graduação.',
    marginX,
    y,
  );

  const blob = doc.output('blob');
  const blobUrl = URL.createObjectURL(blob);

  if (autoSave) {
    doc.save(PDF_FILENAME);
  }

  return {
    blobUrl,
    filename: PDF_FILENAME,
  };
}
