import { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  ChevronDown,
  Download,
  ExternalLink,
  Eye,
  Film,
  GraduationCap,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  EDUCATION,
  EXPERIENCES,
  PROFILE,
  SKILL_ROWS,
  SOCIAL_LINKS,
  type ProjectCategory,
} from '../data/portfolio';
import { BrandMark } from './BrandMark';
import { CornerFrame } from './CornerFrame';

interface ResumeSectionProps {
  pdfBlobUrl: string | null;
  pdfFilename: string;
  isGeneratingPdf: boolean;
  pdfFeedback: boolean;
  onDownloadPdf: () => void;
  onOpenPreview: () => void;
  onSwitchToPortfolio: (category?: ProjectCategory) => void;
}

const ACCORDION_TRANSITION = {
  duration: 0.2,
  ease: [0.16, 1, 0.3, 1] as const,
};

/**
 * Aba 1: Currículo Profissional em módulos visuais e linha do tempo editorial.
 * Inicia focado no cargo atual (Morning Show), com experiências anteriores expansíveis
 * sob demanda, destaque separado para Formação/TCC e grade em 3 colunas para competências.
 * Exporta PDF vetorial real em formato de roteiro (1 folha A4) e oferece pré-visualização na tela.
 */
export function ResumeSection({
  pdfBlobUrl,
  pdfFilename,
  isGeneratingPdf,
  pdfFeedback,
  onDownloadPdf,
  onOpenPreview,
  onSwitchToPortfolio,
}: ResumeSectionProps) {
  const defaultOpenIds = EXPERIENCES.filter((e) => e.current).map((e) => e.id);
  const [openExpIds, setOpenExpIds] = useState<string[]>(() =>
    defaultOpenIds.length > 0 ? defaultOpenIds : [EXPERIENCES[0].id],
  );

  const toggleExp = (id: string) => {
    setOpenExpIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const allExpOpen = openExpIds.length === EXPERIENCES.length;

  const toggleAllExp = () => {
    if (allExpOpen) {
      setOpenExpIds(
        defaultOpenIds.length > 0 ? defaultOpenIds : [EXPERIENCES[0].id],
      );
    } else {
      setOpenExpIds(EXPERIENCES.map((e) => e.id));
    }
  };

  return (
    <div className="py-10 sm:py-14">
      <div className="max-w-5xl mx-auto space-y-10 sm:space-y-12">
        {/* Barra superior centralizada da aba Currículo Profissional */}
        <div className="flex flex-col items-center text-center gap-4 pb-8 border-b border-white/15">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white">
              Currículo Profissional
            </h2>
            <p className="mt-2 font-mono text-xs text-white/60">
              Trajetória interativa na tela · PDF em coluna única otimizado para sistemas ATS/Gupy, leitura rápida e LGPD (1 folha A4)
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            {pdfBlobUrl ? (
              <a
                href={pdfBlobUrl}
                download={pdfFilename}
                onClick={onDownloadPdf}
                className="inline-flex items-center justify-center gap-2.5 px-5 py-3 bg-[#39FF14] text-[#08080A] font-mono text-xs font-semibold uppercase tracking-wider border border-[#39FF14] hover:bg-white hover:border-white transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#39FF14]"
              >
                {pdfFeedback ? (
                  <Check className="w-4 h-4 shrink-0" />
                ) : (
                  <Download className="w-4 h-4 shrink-0" />
                )}
                <span>
                  {pdfFeedback
                    ? 'PDF Baixado · Salvar novamente'
                    : 'Salvar PDF · Padrão ATS (1 Página)'}
                </span>
              </a>
            ) : (
              <button
                type="button"
                disabled={isGeneratingPdf}
                onClick={onDownloadPdf}
                className="inline-flex items-center justify-center gap-2.5 px-5 py-3 bg-[#39FF14] text-[#08080A] font-mono text-xs font-semibold uppercase tracking-wider border border-[#39FF14] hover:bg-white hover:border-white transition-colors cursor-pointer disabled:opacity-60 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#39FF14]"
              >
                <Download className="w-4 h-4 shrink-0" />
                <span>
                  {isGeneratingPdf
                    ? 'Gerando PDF ATS...'
                    : 'Salvar PDF · Padrão ATS (1 Página)'}
                </span>
              </button>
            )}

            <button
              type="button"
              onClick={onOpenPreview}
              className="inline-flex items-center justify-center gap-2 px-4 py-3 bg-[#111115] text-white font-mono text-xs font-medium border border-white/25 hover:border-[#39FF14] hover:text-[#39FF14] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#39FF14]"
            >
              <Eye className="w-4 h-4 shrink-0" />
              <span>Visualizar PDF (A4)</span>
            </button>
          </div>

          {pdfFeedback && (
            <p className="font-mono text-[11px] text-white/65">
              Currículo ATS pronto em 1 folha A4 ·{' '}
              <button
                type="button"
                onClick={onOpenPreview}
                className="text-[#39FF14] underline underline-offset-4 hover:text-white cursor-pointer"
              >
                abrir visualização em tela
              </button>
            </p>
          )}
        </div>

        {/* MÓDULO 1 — Cabeçalho Executivo & Atalhos */}
        <CornerFrame interactive={false} className="p-5 sm:p-8 bg-[#111115]">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-5 pb-6 border-b border-white/15">
            <div className="flex items-start gap-4">
              <BrandMark variant="dark" size="md" className="mt-0.5 shrink-0" />
              <div>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-white leading-tight">
                  {PROFILE.fullName}
                </h3>
                <p className="mt-1 text-sm sm:text-base font-medium text-[#39FF14]">
                  {PROFILE.resumeTargetRole}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5 font-mono text-xs text-white/75">
              {PROFILE.resumeMeta.map((item, idx) => (
                <span key={item} className="inline-flex items-center gap-2.5">
                  {idx > 0 && (
                    <span aria-hidden="true" className="text-white/35">
                      ·
                    </span>
                  )}
                  <span>{item}</span>
                </span>
              ))}
            </div>
          </div>

          <div className="pt-5 grid grid-cols-1 lg:grid-cols-12 gap-5 items-end">
            <p className="lg:col-span-7 text-sm sm:text-[15px] leading-relaxed text-white/85">
              {PROFILE.resumeSummary}
            </p>

            <div className="lg:col-span-5 flex flex-wrap lg:justify-end items-center gap-x-2.5 gap-y-2 font-mono text-xs text-white/80">
              <a
                href={SOCIAL_LINKS.emailHref}
                className="text-white underline underline-offset-4 decoration-[#39FF14]/70 hover:text-[#39FF14] transition-colors whitespace-nowrap shrink-0"
              >
                {SOCIAL_LINKS.email}
              </a>
              <span aria-hidden="true" className="text-white/35">
                ·
              </span>
              <a
                href={SOCIAL_LINKS.phoneHref}
                className="text-white underline underline-offset-4 decoration-[#39FF14]/70 hover:text-[#39FF14] transition-colors tabular-nums whitespace-nowrap shrink-0"
              >
                {SOCIAL_LINKS.phoneDisplay}
              </a>
              <span aria-hidden="true" className="text-white/35">
                ·
              </span>
              <a
                href={SOCIAL_LINKS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-white underline underline-offset-4 decoration-[#39FF14]/70 hover:text-[#39FF14] transition-colors whitespace-nowrap shrink-0"
              >
                <span>LinkedIn</span>
                <ExternalLink className="w-3 h-3" />
              </a>
              <span aria-hidden="true" className="text-white/35">
                ·
              </span>
              <button
                type="button"
                onClick={() => onSwitchToPortfolio()}
                className="text-white underline underline-offset-4 decoration-[#39FF14]/70 hover:text-[#39FF14] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                Portfólio
              </button>
            </div>
          </div>
        </CornerFrame>

        {/* MÓDULO 2 — Linha do Tempo Editorial (Cargo Atual em Destaque + Anteriores Clicáveis) */}
        <section aria-labelledby="timeline-heading">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
            <div className="flex items-center gap-3">
              <h3
                id="timeline-heading"
                className="font-mono text-xs uppercase tracking-[0.16em] text-[#39FF14]"
              >
                Linha do Tempo · Experiência &amp; Projetos
              </h3>
              <span className="font-mono text-xs text-white/45 tabular-nums">
                ({EXPERIENCES.length})
              </span>
            </div>

            <button
              type="button"
              onClick={toggleAllExp}
              className="inline-flex items-center gap-2 px-3 py-1.5 border border-white/25 bg-[#111115] font-mono text-[11px] text-white/85 hover:border-[#39FF14] hover:text-[#39FF14] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#39FF14]"
            >
              <span>
                {allExpOpen ? 'Focar no cargo atual' : `Expandir tudo (${EXPERIENCES.length})`}
              </span>
            </button>
          </div>

          <div className="relative space-y-4">
            {/* Trilha vertical contínua da linha do tempo */}
            <div
              aria-hidden="true"
              className="hidden sm:block absolute left-[11px] top-6 bottom-6 w-px bg-white/15"
            />

            {EXPERIENCES.map((exp) => {
              const isOpen = openExpIds.includes(exp.id);
              const isCurrent = Boolean(exp.current);

              return (
                <div key={exp.id} className="relative sm:pl-9">
                  {/* Nó geométrico na linha do tempo */}
                  <span
                    aria-hidden="true"
                    className={`hidden sm:block absolute left-[7px] top-7 w-2.5 h-2.5 rotate-45 border transition-colors ${
                      isCurrent
                        ? 'bg-[#39FF14] border-[#39FF14] shadow-[0_0_12px_rgba(57,255,20,0.5)]'
                        : isOpen
                          ? 'bg-[#08080A] border-[#39FF14]'
                          : 'bg-[#08080A] border-white/40'
                    }`}
                  />

                  {isCurrent ? (
                    /* Marco Atual em Destaque */
                    <CornerFrame
                      interactive={false}
                      className="bg-[#111115] border-white/30 shadow-[4px_4px_0px_#39FF14]"
                    >
                      <button
                        type="button"
                        onClick={() => toggleExp(exp.id)}
                        aria-expanded={isOpen}
                        className="w-full text-left p-5 sm:p-7 cursor-pointer flex items-start justify-between gap-4 focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#39FF14]"
                      >
                        <div className="min-w-0 space-y-1.5">
                          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs text-white/70">
                            <span className="text-[#39FF14] font-semibold">
                              Atuação Atual
                            </span>
                            <span aria-hidden="true" className="text-white/35">
                              ·
                            </span>
                            <span>{exp.trackLabel}</span>
                            <span aria-hidden="true" className="text-white/35">
                              ·
                            </span>
                            <span className="tabular-nums">
                              {exp.period} · {exp.location}
                            </span>
                          </div>

                          <h4 className="font-display text-xl sm:text-2xl font-bold text-white leading-snug text-balance">
                            {exp.role}{' '}
                            <span className="font-normal text-white/65">
                              | {exp.organization}
                            </span>
                          </h4>

                          {!isOpen && (
                            <p className="text-sm text-white/75 leading-relaxed pt-0.5">
                              {exp.shortSummary}
                            </p>
                          )}
                        </div>

                        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-[#39FF14]/50 bg-[#08080A] font-mono text-[11px] text-[#39FF14] whitespace-nowrap shrink-0 mt-0.5">
                          <span>{isOpen ? 'Recolher' : 'Ver detalhes'}</span>
                          <ChevronDown
                            className={`w-3.5 h-3.5 transition-transform duration-200 ${
                              isOpen ? 'rotate-180' : ''
                            }`}
                          />
                        </span>
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            key="current-bullets"
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={ACCORDION_TRANSITION}
                            className="overflow-hidden"
                          >
                            <ul className="px-5 pb-6 sm:px-7 sm:pb-7 pt-4 border-t border-white/15 space-y-2.5">
                              {exp.bullets.map((bullet, bulletIdx) => (
                                <li
                                  key={bulletIdx}
                                  className="flex items-start gap-2.5 text-sm sm:text-[15px] leading-relaxed text-white/85"
                                >
                                  <span
                                    aria-hidden="true"
                                    className="mt-2 inline-block w-1.5 h-1.5 bg-[#39FF14] rotate-45 shrink-0"
                                  />
                                  <div className="space-y-1">
                                    <p>{bullet.text}</p>
                                    {bullet.linkUrl && (
                                      <a
                                        href={bullet.linkUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-1.5 font-mono text-xs text-[#39FF14] hover:text-white transition-colors"
                                      >
                                        <span>
                                          {bullet.linkLabel ?? 'Acessar link'}
                                        </span>
                                        <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                                      </a>
                                    )}
                                  </div>
                                </li>
                              ))}
                            </ul>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </CornerFrame>
                  ) : (
                    /* Marcos Anteriores & Projeto Autoral (Recolhidos por padrão) */
                    <article
                      className={`border transition-colors ${
                        isOpen
                          ? 'bg-[#111115] border-white/30'
                          : 'bg-[#0C0C10] border-white/15 hover:border-white/35'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => toggleExp(exp.id)}
                        aria-expanded={isOpen}
                        className="w-full text-left p-4 sm:p-6 cursor-pointer flex items-start justify-between gap-4 focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#39FF14]"
                      >
                        <div className="min-w-0 space-y-1">
                          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 font-mono text-[11px] text-white/55">
                            <span className="text-[#39FF14]/90">
                              {exp.trackLabel}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span className="tabular-nums">
                              {exp.period} · {exp.location}
                            </span>
                          </div>

                          <h4 className="font-display text-base sm:text-lg font-bold text-white leading-snug">
                            {exp.role}{' '}
                            <span className="font-normal text-white/60">
                              | {exp.organization}
                            </span>
                          </h4>

                          {!isOpen && (
                            <p className="text-xs sm:text-sm text-white/65 leading-relaxed line-clamp-2 sm:line-clamp-1 pt-0.5">
                              {exp.shortSummary}
                            </p>
                          )}
                        </div>

                        <span
                          className={`inline-flex items-center gap-1.5 px-3 py-1.5 border font-mono text-[11px] whitespace-nowrap shrink-0 mt-0.5 transition-colors ${
                            isOpen
                              ? 'border-[#39FF14]/60 text-[#39FF14]'
                              : 'border-white/20 text-white/75'
                          }`}
                        >
                          <span>{isOpen ? 'Recolher' : 'Ver detalhes'}</span>
                          <ChevronDown
                            className={`w-3.5 h-3.5 transition-transform duration-200 ${
                              isOpen ? 'rotate-180' : ''
                            }`}
                          />
                        </span>
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            key={`${exp.id}-bullets`}
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={ACCORDION_TRANSITION}
                            className="overflow-hidden"
                          >
                            <div className="px-4 pb-5 sm:px-6 sm:pb-6 pt-3.5 border-t border-white/12 space-y-3">
                              <ul className="space-y-2">
                                {exp.bullets.map((bullet, bulletIdx) => (
                                  <li
                                    key={bulletIdx}
                                    className="flex items-start gap-2.5 text-sm leading-relaxed text-white/80"
                                  >
                                    <span
                                      aria-hidden="true"
                                      className="mt-2 inline-block w-1.5 h-1.5 bg-[#39FF14] rotate-45 shrink-0"
                                    />
                                    <div className="space-y-1">
                                      <p>{bullet.text}</p>
                                      {bullet.linkUrl && (
                                        <a
                                          href={bullet.linkUrl}
                                          target="_blank"
                                          rel="noopener noreferrer"
                                          className="inline-flex items-center gap-1.5 font-mono text-xs text-[#39FF14] hover:text-white transition-colors"
                                        >
                                          <span>
                                            {bullet.linkLabel ?? 'Assistir / Acessar'}
                                          </span>
                                          <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                                        </a>
                                      )}
                                    </div>
                                  </li>
                                ))}
                              </ul>
                              {exp.discreetNote && (
                                <p className="font-mono text-[11px] text-white/40 pt-1">
                                  {exp.discreetNote}
                                </p>
                              )}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </article>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* MÓDULO 3 — Formação Acadêmica & Documentário TCC em Destaque (Split 2 colunas) */}
        <section
          aria-label="Formação acadêmica e Trabalho de Conclusão de Curso"
          className="grid grid-cols-1 lg:grid-cols-12 gap-5"
        >
          <div className="lg:col-span-5 border border-white/15 bg-[#0C0C10] p-6 flex flex-col justify-between gap-6">
            <div>
              <div className="flex items-center justify-between gap-3 mb-4">
                <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#39FF14]">
                  Formação Acadêmica
                </span>
                <GraduationCap className="w-4 h-4 text-white/50 shrink-0" />
              </div>

              <h4 className="font-display text-xl sm:text-2xl font-bold text-white leading-snug">
                {EDUCATION.degree}
              </h4>
              <p className="mt-1 text-base text-white/80">
                {EDUCATION.institution}
              </p>
            </div>

            <div className="pt-4 border-t border-white/12 font-mono text-xs text-white/60">
              {EDUCATION.status} · {EDUCATION.location}
            </div>
          </div>

          <CornerFrame
            interactive={false}
            className="lg:col-span-7 bg-[#111115] p-6 flex flex-col justify-between gap-5"
          >
            <div>
              <div className="flex items-center justify-between gap-3 mb-3">
                <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#39FF14]">
                  Documentário TCC · 30 min
                </span>
                <Film className="w-4 h-4 text-[#39FF14] shrink-0" />
              </div>

              <h4 className="font-display text-xl font-bold text-white leading-snug text-balance">
                {EDUCATION.thesisTitle}
              </h4>
              <p className="mt-2.5 text-sm leading-relaxed text-white/80">
                {EDUCATION.thesisDetail}
              </p>
            </div>

            <div className="pt-4 border-t border-white/15 flex flex-wrap items-center gap-3">
              <a
                href={EDUCATION.thesisUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 bg-[#39FF14] text-[#08080A] font-mono text-xs font-semibold hover:bg-white transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#39FF14]"
              >
                <span>Assistir no YouTube</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>

              <button
                type="button"
                onClick={() => onSwitchToPortfolio('Documentário')}
                className="inline-flex items-center gap-1.5 px-4 py-2 border border-white/25 bg-[#08080A] font-mono text-xs text-white hover:border-[#39FF14] hover:text-[#39FF14] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#39FF14]"
              >
                <span>Ver ficha no Portfólio</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </CornerFrame>
        </section>

        {/* MÓDULO 4 — Competências & Ferramentas em Grade Modular (3 Colunas) */}
        <section aria-labelledby="skills-heading">
          <h3
            id="skills-heading"
            className="font-mono text-xs uppercase tracking-[0.16em] text-[#39FF14] mb-5"
          >
            Competências &amp; Ferramentas
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {SKILL_ROWS.map((row, index) => (
              <div
                key={row.category}
                className="border border-white/15 bg-[#0C0C10] p-5 flex flex-col"
              >
                <div className="pb-3.5 mb-3.5 border-b border-white/15 flex items-baseline justify-between gap-2">
                  <h4 className="font-display text-base font-bold text-white leading-snug">
                    {row.category}
                  </h4>
                  <span className="font-mono text-xs text-[#39FF14] tabular-nums shrink-0">
                    0{index + 1}
                  </span>
                </div>

                <ul className="divide-y divide-white/8">
                  {row.items.map((item) => (
                    <li
                      key={item}
                      className="py-2 first:pt-0 last:pb-0 text-sm text-white/80 flex items-center gap-2.5"
                    >
                      <span
                        aria-hidden="true"
                        className="w-1 h-1 bg-[#39FF14]/80 rotate-45 shrink-0"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
