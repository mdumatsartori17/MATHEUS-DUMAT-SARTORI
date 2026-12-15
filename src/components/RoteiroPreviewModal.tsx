import { useEffect } from 'react';
import { Download, Printer, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { PrintableResume } from './PrintableResume';

interface RoteiroPreviewModalProps {
  open: boolean;
  onClose: () => void;
  onDownloadPdf: () => void;
  onPrint: () => void;
  pdfBlobUrl: string | null;
  pdfFilename: string;
  isGenerating: boolean;
}

export function RoteiroPreviewModal({
  open,
  onClose,
  onDownloadPdf,
  onPrint,
  pdfBlobUrl,
  pdfFilename,
  isGenerating,
}: RoteiroPreviewModalProps) {
  useEffect(() => {
    if (!open) return;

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
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Pré-visualização do currículo em folha A4 padrão ATS"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
          className="print:hidden fixed inset-0 z-50 bg-[#08080A]/92 backdrop-blur-md overflow-y-auto p-4 sm:p-8"
        >
          <div className="max-w-[820px] mx-auto space-y-4">
            {/* Barra de ações do modal */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="sticky top-0 z-10 flex flex-wrap items-center justify-between gap-3 p-3.5 sm:p-4 bg-[#111115] border border-white/25"
            >
              <div className="min-w-0">
                <p className="font-mono text-xs text-[#39FF14] uppercase tracking-wider">
                  Currículo ATS &amp; Leitura Rápida · 1 Folha A4
                </p>
                <p className="font-mono text-[11px] text-white/65 truncate">
                  {pdfFilename}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {pdfBlobUrl ? (
                  <a
                    href={pdfBlobUrl}
                    download={pdfFilename}
                    onClick={onDownloadPdf}
                    className="inline-flex items-center gap-2 px-4 py-2 bg-[#39FF14] text-[#08080A] font-mono text-xs font-semibold hover:bg-white transition-colors whitespace-nowrap shrink-0"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Baixar PDF (.pdf)</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    disabled={isGenerating}
                    onClick={onDownloadPdf}
                    className="inline-flex items-center gap-2 px-4 py-2 bg-[#39FF14] text-[#08080A] font-mono text-xs font-semibold hover:bg-white transition-colors cursor-pointer disabled:opacity-60 whitespace-nowrap shrink-0"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>{isGenerating ? 'Gerando PDF...' : 'Baixar PDF (.pdf)'}</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={onPrint}
                  className="inline-flex items-center gap-1.5 px-3 py-2 border border-white/25 bg-[#08080A] text-white font-mono text-xs hover:border-[#39FF14] hover:text-[#39FF14] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Imprimir</span>
                </button>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Fechar pré-visualização (ESC)"
                  className="inline-flex items-center gap-1.5 px-3 py-2 border border-white/25 bg-[#08080A] text-white font-mono text-xs hover:border-[#39FF14] hover:text-[#39FF14] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <X className="w-3.5 h-3.5" />
                  <span>Fechar</span>
                </button>
              </div>
            </div>

            {/* Folha A4 visual */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white text-black p-5 sm:p-8 shadow-2xl border border-white/20"
            >
              <PrintableResume previewMode />
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
