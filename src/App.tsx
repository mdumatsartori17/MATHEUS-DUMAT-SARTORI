import { useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { ContactFooter } from './components/ContactFooter';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { PhotoLightbox } from './components/PhotoLightbox';
import { PortfolioSection } from './components/PortfolioSection';
import { PrintableResume } from './components/PrintableResume';
import { ResumeSection } from './components/ResumeSection';
import { RoteiroPreviewModal } from './components/RoteiroPreviewModal';
import {
  PROJECTS,
  type MainTab,
  type ProjectCategory,
  type ProjectPhoto,
} from './data/portfolio';
import { generateScriptResumePdf } from './utils/generateScriptResumePdf';

export default function App() {
  // Aba 1 ("Currículo Profissional") ativa por padrão e posicionada primeiro
  const [activeTab, setActiveTab] = useState<MainTab>('curriculo');
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('Todos');
  const [inspectedPhoto, setInspectedPhoto] = useState<ProjectPhoto | null>(null);
  const [pdfBlobUrl, setPdfBlobUrl] = useState<string | null>(null);
  const [pdfFilename, setPdfFilename] = useState<string>(
    'Curriculo_Matheus_Dumat_Sartori.pdf',
  );
  const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);
  const [pdfFeedback, setPdfFeedback] = useState(false);
  const [roteiroPreviewOpen, setRoteiroPreviewOpen] = useState(false);

  // Pré-gera o PDF vetorial do roteiro em memória para que o clique no botão tenha gesto síncrono nativo (<a download>)
  useEffect(() => {
    let active = true;
    let createdUrl: string | null = null;

    generateScriptResumePdf()
      .then((result) => {
        if (!active) {
          URL.revokeObjectURL(result.blobUrl);
          return;
        }
        createdUrl = result.blobUrl;
        setPdfBlobUrl(result.blobUrl);
        setPdfFilename(result.filename);
      })
      .catch(() => {
        // Fallback gerado sob demanda ao clicar
      });

    return () => {
      active = false;
      if (createdUrl) {
        URL.revokeObjectURL(createdUrl);
      }
    };
  }, []);

  const handlePrintResume = () => {
    window.print();
  };

  const handleDownloadPdf = async () => {
    setPdfFeedback(true);
    if (pdfBlobUrl) return;

    setIsGeneratingPdf(true);
    try {
      const result = await generateScriptResumePdf(true);
      setPdfBlobUrl(result.blobUrl);
      setPdfFilename(result.filename);
    } finally {
      setIsGeneratingPdf(false);
    }
  };

  const handleSelectTabAndScroll = (
    tab: MainTab,
    category?: ProjectCategory,
  ) => {
    setActiveTab(tab);
    if (tab === 'portfolio') {
      setActiveCategory(category ?? 'Todos');
    }
    const tabsAnchor = document.getElementById('conteudo-principal');
    if (tabsAnchor) {
      tabsAnchor.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-editorial-grid text-white print:bg-white print:text-black">
        {/* Cabeçalho institucional fixo */}
        <Navbar activeTab={activeTab} onSelectTab={handleSelectTabAndScroll} />

        <main className="print:hidden">
          {/* Hero fixo acima das abas */}
          <Hero activeTab={activeTab} onSelectTab={handleSelectTabAndScroll} />

          {/* Barra principal de duas abas centralizadas (Currículo primeiro, depois Portfólio) */}
          <section
            id="conteudo-principal"
            className="scroll-mt-16"
            aria-label="Conteúdo principal por abas"
          >
            <div className="md:sticky md:top-16 z-30 bg-[#08080A]/95 backdrop-blur-md border-b border-white/15">
              <div className="max-w-6xl mx-auto px-4 sm:px-8">
                <div
                  role="tablist"
                  aria-label="Seções principais do site"
                  className="grid grid-cols-2 max-w-xl mx-auto"
                >
                  <button
                    type="button"
                    role="tab"
                    id="tab-curriculo"
                    aria-selected={activeTab === 'curriculo'}
                    aria-controls="panel-curriculo"
                    onClick={() => setActiveTab('curriculo')}
                    className={`relative py-4 px-3 sm:px-6 text-center font-display text-sm sm:text-base font-bold tracking-tight transition-colors cursor-pointer whitespace-nowrap flex items-center justify-center focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#39FF14] ${
                      activeTab === 'curriculo'
                        ? 'text-white'
                        : 'text-white/55 hover:text-white/85'
                    }`}
                  >
                    <span>Currículo Profissional</span>
                    {activeTab === 'curriculo' && (
                      <motion.span
                        layoutId="active-main-tab-indicator"
                        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                        className="absolute inset-x-0 bottom-0 h-[2.5px] bg-[#39FF14]"
                      />
                    )}
                  </button>

                  <button
                    type="button"
                    role="tab"
                    id="tab-portfolio"
                    aria-selected={activeTab === 'portfolio'}
                    aria-controls="panel-portfolio"
                    onClick={() => setActiveTab('portfolio')}
                    className={`relative py-4 px-3 sm:px-6 text-center font-display text-sm sm:text-base font-bold tracking-tight transition-colors cursor-pointer whitespace-nowrap flex items-center justify-center focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#39FF14] ${
                      activeTab === 'portfolio'
                        ? 'text-white'
                        : 'text-white/55 hover:text-white/85'
                    }`}
                  >
                    <span className="inline-flex items-center gap-2">
                      <span>Portfólio &amp; Produções</span>
                      <span
                        className={`font-mono text-xs tabular-nums ${
                          activeTab === 'portfolio'
                            ? 'text-[#39FF14]'
                            : 'text-white/40'
                        }`}
                      >
                        ({PROJECTS.length})
                      </span>
                    </span>
                    {activeTab === 'portfolio' && (
                      <motion.span
                        layoutId="active-main-tab-indicator"
                        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                        className="absolute inset-x-0 bottom-0 h-[2.5px] bg-[#39FF14]"
                      />
                    )}
                  </button>
                </div>
              </div>
            </div>

            {/* Painel da aba selecionada */}
            <div className="max-w-6xl mx-auto px-4 sm:px-8">
              <AnimatePresence mode="wait">
                {activeTab === 'curriculo' ? (
                  <motion.div
                    key="panel-curriculo"
                    id="panel-curriculo"
                    role="tabpanel"
                    aria-labelledby="tab-curriculo"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <ResumeSection
                      pdfBlobUrl={pdfBlobUrl}
                      pdfFilename={pdfFilename}
                      isGeneratingPdf={isGeneratingPdf}
                      pdfFeedback={pdfFeedback}
                      onDownloadPdf={handleDownloadPdf}
                      onOpenPreview={() => setRoteiroPreviewOpen(true)}
                      onSwitchToPortfolio={(category) =>
                        handleSelectTabAndScroll('portfolio', category)
                      }
                    />
                  </motion.div>
                ) : (
                  <motion.div
                    key="panel-portfolio"
                    id="panel-portfolio"
                    role="tabpanel"
                    aria-labelledby="tab-portfolio"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <PortfolioSection
                      activeCategory={activeCategory}
                      onCategoryChange={setActiveCategory}
                      onInspectPhoto={setInspectedPhoto}
                    />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </section>
        </main>

        <ContactFooter />

        <PhotoLightbox
          photo={inspectedPhoto}
          onClose={() => setInspectedPhoto(null)}
        />

        <RoteiroPreviewModal
          open={roteiroPreviewOpen}
          onClose={() => setRoteiroPreviewOpen(false)}
          onDownloadPdf={handleDownloadPdf}
          onPrint={handlePrintResume}
          pdfBlobUrl={pdfBlobUrl}
          pdfFilename={pdfFilename}
          isGenerating={isGeneratingPdf}
        />

        {/* Currículo limpo em formato de roteiro otimizado para 1 folha A4 ao imprimir/salvar PDF */}
        <PrintableResume />
      </div>
    </MotionConfig>
  );
}
