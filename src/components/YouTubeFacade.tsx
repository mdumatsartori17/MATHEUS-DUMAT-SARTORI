import { useEffect, useState } from 'react';
import { Film, Play } from 'lucide-react';
import type { ProjectVideo } from '../data/portfolio';

interface YouTubeFacadeProps {
  video: ProjectVideo;
  fallbackImage?: string;
}

/**
 * Padrão Fachada (Facade Pattern) para vídeos do YouTube:
 * Renderiza apenas uma miniatura leve (`hqdefault.jpg`) com botão de play centralizado
 * no carregamento inicial e só monta o `<iframe>` quando o visitante clica para reproduzir.
 */
export function YouTubeFacade({ video, fallbackImage }: YouTubeFacadeProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [thumbError, setThumbError] = useState(false);

  // Ao trocar de vídeo no mesmo card, retorna ao estado de fachada leve
  useEffect(() => {
    setIsPlaying(false);
    setThumbError(false);
  }, [video.id]);

  const startParam =
    typeof video.startSeconds === 'number' && video.startSeconds > 0
      ? `start=${video.startSeconds}&`
      : '';
  const embedSrc = `https://www.youtube.com/embed/${video.youtubeId}?${startParam}autoplay=1&rel=0`;
  const thumbnailSrc = `https://img.youtube.com/vi/${video.youtubeId}/hqdefault.jpg`;

  if (isPlaying) {
    return (
      <div className="relative aspect-video w-full bg-[#08080A] overflow-hidden">
        <iframe
          key={video.id}
          src={embedSrc}
          title={video.title}
          className="w-full h-full border-0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={() => setIsPlaying(true)}
      aria-label={`Reproduzir vídeo: ${video.title}`}
      className="group/facade relative aspect-video w-full bg-[#0A0A0E] overflow-hidden block text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#39FF14]"
    >
      {!thumbError ? (
        <img
          src={thumbnailSrc}
          alt={video.title}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setThumbError(true)}
          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover/facade:scale-[1.03]"
        />
      ) : fallbackImage ? (
        <img
          src={fallbackImage}
          alt={video.title}
          loading="lazy"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover/facade:scale-[1.03]"
        />
      ) : (
        <div className="w-full h-full flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#14141A] to-[#08080A] text-white/60">
          <Film className="w-8 h-8 text-[#39FF14]" />
        </div>
      )}

      {/* Scrim de contraste medido */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#08080A]/85 via-[#08080A]/30 to-[#08080A]/15 group-hover/facade:via-[#08080A]/20 transition-colors"
      />

      {/* Botão Play centralizado */}
      <span
        aria-hidden="true"
        className="absolute inset-0 flex items-center justify-center"
      >
        <span className="inline-flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 bg-[#08080A]/88 border-2 border-white text-white group-hover/facade:bg-[#39FF14] group-hover/facade:border-[#39FF14] group-hover/facade:text-[#08080A] group-hover/facade:scale-105 transition-all duration-200 shadow-[4px_4px_0px_rgba(0,0,0,0.65)]">
          <Play className="w-6 h-6 fill-current ml-0.5" />
        </span>
      </span>

      {/* Legenda discreta do vídeo na base */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 p-3.5 sm:p-4 flex items-end justify-between gap-3">
        <p className="font-display text-xs sm:text-sm font-semibold text-white leading-snug line-clamp-1">
          {video.title}
        </p>
        {video.date && (
          <span className="font-mono text-[10px] sm:text-[11px] tabular-nums text-white/75 whitespace-nowrap shrink-0">
            {video.date}
          </span>
        )}
      </div>
    </button>
  );
}
