import { useEffect } from 'react';
import { X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import type { ProjectPhoto } from '../data/portfolio';

interface PhotoLightboxProps {
  photo: ProjectPhoto | null;
  onClose: () => void;
}

export function PhotoLightbox({ photo, onClose }: PhotoLightboxProps) {
  useEffect(() => {
    if (!photo) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [photo, onClose]);

  return (
    <AnimatePresence>
      {photo && (
        <motion.div
          key="photo-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={photo.caption}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={onClose}
          className="print:hidden fixed inset-0 z-50 bg-[#08080A]/92 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            onClick={(event) => event.stopPropagation()}
            className="relative max-w-4xl w-full bg-[#111115] border border-white/30 shadow-[8px_8px_0px_#39FF14]"
          >
            <div className="flex items-center justify-between gap-4 px-4 sm:px-6 py-3.5 border-b border-white/15">
              <span className="font-mono text-xs text-[#39FF14] uppercase tracking-wider">
                {photo.shortLabel}
              </span>
              <button
                type="button"
                onClick={onClose}
                aria-label="Fechar foto"
                className="inline-flex items-center justify-center w-9 h-9 border border-white/30 text-white hover:border-[#39FF14] hover:text-[#39FF14] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <figure className="bg-[#08080A]">
              <div className="p-3 sm:p-5 flex items-center justify-center">
                <img
                  src={photo.src}
                  alt={photo.alt}
                  referrerPolicy="no-referrer"
                  className="max-h-[72vh] w-auto max-w-full object-contain border border-white/15"
                />
              </div>
              <figcaption className="px-4 sm:px-6 py-3 border-t border-white/15 font-mono text-xs text-white/80 text-center">
                {photo.caption}
              </figcaption>
            </figure>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
