import { ArrowDownRight, FileText } from 'lucide-react';
import { motion } from 'motion/react';
import {
  PROFILE,
  PROFILE_PHOTO_URL,
  PROJECTS,
  type MainTab,
} from '../data/portfolio';
import { CornerFrame } from './CornerFrame';

interface HeroProps {
  activeTab: MainTab;
  onSelectTab: (tab: MainTab) => void;
}

export function Hero({ activeTab, onSelectTab }: HeroProps) {
  return (
    <section
      id="topo"
      className="print:hidden relative pt-24 pb-12 sm:pt-32 sm:pb-16 border-b border-white/15"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Coluna esquerda: Nome em grande destaque + posicionamento + CTAs */}
          <div className="lg:col-span-7 order-2 lg:order-1">
            {/* Tag superior */}
            <div className="mb-5 sm:mb-6 inline-flex items-center gap-2.5 border border-white/25 bg-[#111115] px-3.5 py-2">
              <span
                aria-hidden="true"
                className="inline-block w-2 h-2 bg-[#39FF14] rotate-45 shrink-0"
              />
              <span className="font-mono text-[11px] sm:text-[13px] tracking-wide text-white/90">
                {PROFILE.kicker}
              </span>
            </div>

            {/* Nome principal em destaque editorial */}
            <h1 className="font-display font-bold text-white text-[clamp(2.45rem,5.4vw,4.6rem)] leading-[0.98] tracking-[-0.035em] text-balance">
              MATHEUS DUMAT{' '}
              <span className="block sm:inline">
                SARTORI<span className="text-[#39FF14]">.</span>
              </span>
            </h1>

            {/* Posicionamento claro e direto sem exageros */}
            <p className="mt-4 sm:mt-5 font-display text-lg sm:text-xl lg:text-[22px] font-semibold text-white/90 tracking-tight leading-snug text-balance">
              Produção de TV, Conteúdo Audiovisual{' '}
              <span className="text-[#39FF14]">&amp;</span> Ferramentas de Redação
            </p>

            {/* Bio principal */}
            <p className="mt-4 sm:mt-5 text-sm sm:text-base leading-relaxed text-white/75 tracking-[0.01em] max-w-2xl">
              {PROFILE.summary}
            </p>

            {/* CTAs principais */}
            <div className="mt-7 sm:mt-8 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
              <motion.button
                type="button"
                onClick={() => onSelectTab('curriculo')}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                className={`inline-flex items-center justify-center gap-2.5 px-6 py-3.5 font-display font-bold text-sm sm:text-base tracking-tight border transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#39FF14] ${
                  activeTab === 'curriculo'
                    ? 'bg-[#39FF14] text-[#08080A] border-[#39FF14] hover:bg-white hover:border-white'
                    : 'bg-[#39FF14]/90 text-[#08080A] border-[#39FF14] hover:bg-white hover:border-white'
                }`}
              >
                <FileText className="w-4 h-4 shrink-0" />
                <span>Currículo &amp; PDF (1 Página)</span>
              </motion.button>

              <motion.button
                type="button"
                onClick={() => onSelectTab('portfolio')}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                className={`inline-flex items-center justify-center gap-2.5 px-5 py-3.5 font-mono text-xs sm:text-sm font-medium border transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#39FF14] ${
                  activeTab === 'portfolio'
                    ? 'bg-white text-[#08080A] border-white'
                    : 'bg-[#111115] text-white border-white/40 hover:border-[#39FF14] hover:text-[#39FF14]'
                }`}
              >
                <span>Explorar Portfólio ({PROJECTS.length})</span>
                <ArrowDownRight className="w-4 h-4 shrink-0" />
              </motion.button>
            </div>
          </div>

          {/* Coluna direita: Retrato editorial em destaque */}
          <div className="lg:col-span-5 order-1 lg:order-2 flex justify-center lg:justify-end">
            <div className="w-56 sm:w-64 lg:w-full lg:max-w-[380px]">
              <CornerFrame
                interactive={false}
                className="overflow-hidden shadow-[6px_6px_0px_#39FF14] border-white/30"
              >
                <div className="relative aspect-[4/4.4] sm:aspect-[4/4.6] w-full overflow-hidden bg-[#DCDCD9]">
                  <img
                    src={PROFILE_PHOTO_URL}
                    alt={`Retrato profissional de ${PROFILE.fullName}`}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-[50%_14%] scale-[1.08]"
                  />
                  {/* Vinheta sutil na base para integrar a foto ao rodapé editorial */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#08080A]/65 via-[#08080A]/20 to-transparent"
                  />
                </div>

                {/* Legenda editorial minimalista acoplada ao retrato */}
                <div className="bg-[#0C0C10] border-t border-white/20 px-4 py-3 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="font-display text-xs sm:text-sm font-bold text-white truncate">
                      Editor &amp; Produtor
                    </p>
                    <p className="font-mono text-[10px] sm:text-[11px] text-white/60 truncate">
                      Morning Show · 10h às 12h
                    </p>
                  </div>
                  <span className="font-mono text-[10px] sm:text-[11px] font-semibold text-[#39FF14] whitespace-nowrap shrink-0">
                    TV Jovem Pan
                  </span>
                </div>
              </CornerFrame>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
