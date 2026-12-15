import { useMemo, useState } from 'react';
import {
  Camera,
  ChevronDown,
  ExternalLink,
  Film,
  Maximize2,
  Play,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import type { ProjectItem, ProjectPhoto, ProjectVideo } from '../data/portfolio';
import { CornerFrame } from './CornerFrame';
import { YouTubeFacade } from './YouTubeFacade';

type MediaEntry =
  | { type: 'video'; id: string; shortLabel: string; date?: string; data: ProjectVideo }
  | { type: 'photo'; id: string; shortLabel: string; data: ProjectPhoto };

interface ProjectCardProps {
  project: ProjectItem;
  featured?: boolean;
  onInspectPhoto: (photo: ProjectPhoto) => void;
}

const ACCORDION_TRANSITION = {
  duration: 0.22,
  ease: [0.16, 1, 0.3, 1] as const,
};

export function ProjectCard({
  project,
  featured = false,
  onInspectPhoto,
}: ProjectCardProps) {
  const [imageFailed, setImageFailed] = useState(false);
  const [activeMediaIndex, setActiveMediaIndex] = useState(0);
  const [sheetOpen, setSheetOpen] = useState(false);

  const mediaEntries = useMemo<MediaEntry[]>(() => {
    const videoItems: MediaEntry[] = project.videos.map((video) => ({
      type: 'video',
      id: video.id,
      shortLabel: video.shortLabel,
      date: video.date,
      data: video,
    }));

    const photoItems: MediaEntry[] = (project.gallery ?? []).map((photo) => ({
      type: 'photo',
      id: photo.id,
      shortLabel: photo.shortLabel,
      data: photo,
    }));

    return [...videoItems, ...photoItems];
  }, [project.videos, project.gallery]);

  const activeMedia =
    mediaEntries.length > 0
      ? mediaEntries[activeMediaIndex] ?? mediaEntries[0]
      : null;

  const activeVideo =
    activeMedia?.type === 'video'
      ? activeMedia.data
      : project.videos[0] ?? null;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
      className={`h-full ${featured ? 'md:col-span-2' : ''}`}
    >
      <CornerFrame
        className={`group overflow-hidden h-full ${
          featured ? 'grid grid-cols-1 lg:grid-cols-12' : 'flex flex-col'
        }`}
      >
        {/* Camada visual 16:9 com Padrão Fachada (Facade Pattern) para vídeos */}
        <div
          className={`w-full bg-[#0A0A0E] ${
            featured
              ? 'lg:col-span-7 border-b lg:border-b-0 lg:border-r border-white/15 flex flex-col justify-center'
              : 'border-b border-white/15'
          }`}
        >
          {activeMedia?.type === 'video' ? (
            <YouTubeFacade
              video={activeMedia.data}
              fallbackImage={project.coverImage}
            />
          ) : activeMedia?.type === 'photo' ? (
            <button
              type="button"
              onClick={() => onInspectPhoto(activeMedia.data)}
              aria-label={`Ampliar foto: ${activeMedia.data.caption}`}
              className="group/photo relative aspect-video w-full overflow-hidden block cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#39FF14]"
            >
              <img
                src={activeMedia.data.src}
                alt={activeMedia.data.alt}
                loading="lazy"
                referrerPolicy="no-referrer"
                style={{ objectPosition: activeMedia.data.objectPosition ?? '50% 28%' }}
                className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover/photo:scale-[1.03]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#08080A]/80 via-transparent to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-3.5 sm:p-4 flex items-end justify-between gap-3 text-left">
                <p className="text-xs text-white/90 leading-snug line-clamp-1">
                  {activeMedia.data.caption}
                </p>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#08080A]/90 border border-white/30 font-mono text-[11px] text-white group-hover/photo:border-[#39FF14] group-hover/photo:text-[#39FF14] transition-colors whitespace-nowrap shrink-0">
                  <Maximize2 className="w-3 h-3" />
                  <span>Ampliar</span>
                </span>
              </div>
            </button>
          ) : project.coverImage && !imageFailed ? (
            project.projectUrl ? (
              <a
                href={project.projectUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.projectUrlLabel ?? 'Acessar projeto'}: ${project.title}`}
                className="group/cover relative aspect-video w-full overflow-hidden block focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#39FF14]"
              >
                <img
                  src={project.coverImage}
                  alt={project.coverAlt}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  onError={() => setImageFailed(true)}
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover/cover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#08080A]/80 via-transparent to-transparent"
                />
                <div className="absolute inset-x-0 bottom-0 p-3.5 sm:p-4 flex items-end justify-end">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#08080A]/90 border border-white/30 font-mono text-[11px] text-white group-hover/cover:border-[#39FF14] group-hover/cover:text-[#39FF14] transition-colors whitespace-nowrap shrink-0">
                    <span>{project.projectUrlLabel ?? 'Acessar projeto'}</span>
                    <ExternalLink className="w-3 h-3" />
                  </span>
                </div>
              </a>
            ) : (
              <div className="relative aspect-video w-full overflow-hidden">
                <img
                  src={project.coverImage}
                  alt={project.coverAlt}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  onError={() => setImageFailed(true)}
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#08080A]/60 via-transparent to-transparent"
                />
              </div>
            )
          ) : (
            <div className="aspect-video w-full flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#14141A] to-[#08080A] text-white/65">
              <Film className="w-8 h-8 text-[#39FF14]" />
            </div>
          )}

          {/* Alternador de vídeos / bastidores quando há mais de 1 mídia */}
          {mediaEntries.length > 1 && (
            <div
              role="tablist"
              aria-label={`Alternar mídia de ${project.title}`}
              className="grid grid-cols-1 sm:grid-cols-2 border-t border-white/15 divide-y sm:divide-y-0 sm:divide-x divide-white/15 bg-[#0D0D12]"
            >
              {mediaEntries.map((entry, idx) => {
                const isSelected = idx === activeMediaIndex;
                return (
                  <button
                    key={entry.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveMediaIndex(idx)}
                    className={`px-3.5 py-2.5 text-left transition-colors cursor-pointer flex items-center justify-between gap-2 focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#39FF14] ${
                      isSelected
                        ? 'bg-[#39FF14]/12 text-white'
                        : 'text-white/65 hover:bg-white/[0.04] hover:text-white'
                    }`}
                  >
                    <span className="flex items-center gap-2 min-w-0">
                      {entry.type === 'video' ? (
                        <Play
                          className={`w-3 h-3 shrink-0 ${
                            isSelected ? 'text-[#39FF14] fill-current' : 'text-white/45'
                          }`}
                        />
                      ) : (
                        <Camera
                          className={`w-3.5 h-3.5 shrink-0 ${
                            isSelected ? 'text-[#39FF14]' : 'text-white/45'
                          }`}
                        />
                      )}
                      <span className="font-mono text-[11px] font-medium truncate">
                        {entry.shortLabel}
                      </span>
                    </span>
                    {entry.type === 'video' && entry.date && (
                      <span className="font-mono text-[10px] tabular-nums text-white/45 shrink-0">
                        {entry.date}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Camada principal escaneável */}
        <div
          className={`flex flex-col justify-between flex-1 p-5 sm:p-6 ${
            featured ? 'lg:col-span-5' : ''
          }`}
        >
          <div>
            {/* Metadados unboxed */}
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs text-white/60 mb-2.5">
              <span className="text-[#39FF14] font-semibold tabular-nums">
                {project.number}
              </span>
              <span aria-hidden="true">·</span>
              <span className="text-white/90">{project.category}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{project.period}</span>
            </div>

            {/* Título & subtítulo */}
            <h3 className="font-display text-xl sm:text-2xl font-bold text-white group-hover:text-[#39FF14] transition-colors leading-snug tracking-tight text-balance">
              {project.title}
            </h3>
            <p className="mt-1 font-mono text-xs text-white/60">
              {project.subtitle}
            </p>

            {/* Resumo limitado a 2 linhas na visão fechada */}
            <p
              className={`mt-3.5 text-sm leading-relaxed text-white/80 ${
                sheetOpen ? '' : 'line-clamp-2'
              }`}
            >
              {project.summary}
            </p>

            {/* Acordeão expansível: Ficha Técnica & Bastidores */}
            <AnimatePresence initial={false}>
              {sheetOpen && (
                <motion.div
                  key="technical-sheet"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={ACCORDION_TRANSITION}
                  className="overflow-hidden"
                >
                  <div className="mt-4 pt-4 border-t border-white/15 space-y-3">
                    {project.technicalSheet.map((item) => (
                      <div key={item.label} className="text-sm leading-relaxed">
                        <span className="font-mono text-[11px] uppercase tracking-wider text-[#39FF14] block mb-0.5">
                          {item.label}
                        </span>
                        <p className="text-white/80">{item.content}</p>
                      </div>
                    ))}

                    {project.videos.length > 0 && (
                      <div className="pt-3 border-t border-white/10 space-y-2">
                        <span className="font-mono text-[11px] uppercase tracking-wider text-white/55 block">
                          Links Diretos no YouTube
                        </span>
                        {project.videos.map((video) => (
                          <a
                            key={video.id}
                            href={video.youtubeUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-start justify-between gap-3 text-xs text-white/85 hover:text-[#39FF14] transition-colors"
                          >
                            <span className="leading-snug">
                              {video.title}
                              {video.date && (
                                <span className="font-mono text-[11px] text-white/50 ml-1.5 tabular-nums">
                                  ({video.date})
                                </span>
                              )}
                            </span>
                            <ExternalLink className="w-3.5 h-3.5 mt-0.5 shrink-0" />
                          </a>
                        ))}
                      </div>
                    )}
                    {project.videos.length === 0 && project.projectUrl && (
                      <div className="pt-3 border-t border-white/10">
                        <a
                          href={project.projectUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 font-mono text-xs text-[#39FF14] hover:text-white transition-colors"
                        >
                          <span>{project.projectUrlLabel ?? 'Acessar projeto'}</span>
                          <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                        </a>
                      </div>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Rodapé do card: tags + botão acordeão + link direto */}
          <div className="mt-5 pt-4 border-t border-white/12 space-y-4">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[11px] text-white/65">
              {project.skills.map((skill, idx) => (
                <span key={skill} className="inline-flex items-center gap-2">
                  {idx > 0 && (
                    <span aria-hidden="true" className="text-[#39FF14]/70">
                      /
                    </span>
                  )}
                  <span>{skill}</span>
                </span>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setSheetOpen((prev) => !prev)}
                aria-expanded={sheetOpen}
                className={`inline-flex items-center gap-2 px-3.5 py-2 border font-mono text-xs font-medium transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#39FF14] ${
                  sheetOpen
                    ? 'border-[#39FF14] bg-[#39FF14]/12 text-[#39FF14]'
                    : 'border-white/25 bg-[#08080A] text-white hover:border-[#39FF14] hover:text-[#39FF14]'
                }`}
              >
                <span>
                  {sheetOpen
                    ? 'Recolher Ficha Técnica'
                    : 'Abrir Ficha Técnica & Bastidores'}
                </span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    sheetOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {activeVideo && (
                <a
                  href={activeVideo.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[#39FF14] hover:text-white transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#39FF14]"
                >
                  <span>YouTube</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}

              {!activeVideo && project.projectUrl && (
                <a
                  href={project.projectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[#39FF14] hover:text-white transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#39FF14]"
                >
                  <span>{project.projectUrlLabel ?? 'Acessar projeto'}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          </div>
        </div>
      </CornerFrame>
    </motion.div>
  );
}
