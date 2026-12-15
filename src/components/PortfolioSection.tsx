import { AnimatePresence } from 'motion/react';
import {
  PORTFOLIO_CATEGORIES,
  PROJECTS,
  type ProjectCategory,
  type ProjectPhoto,
} from '../data/portfolio';
import { ProjectCard } from './ProjectCard';

interface PortfolioSectionProps {
  activeCategory: ProjectCategory;
  onCategoryChange: (category: ProjectCategory) => void;
  onInspectPhoto: (photo: ProjectPhoto) => void;
}

export function PortfolioSection({
  activeCategory,
  onCategoryChange,
  onInspectPhoto,
}: PortfolioSectionProps) {
  const filteredProjects =
    activeCategory === 'Todos'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeCategory);

  const getCategoryCount = (category: ProjectCategory) => {
    if (category === 'Todos') return PROJECTS.length;
    return PROJECTS.filter((p) => p.category === category).length;
  };

  return (
    <div className="py-10 sm:py-14">
      {/* Cabeçalho centralizado da aba Portfólio & Produções + filtros centralizados */}
      <div className="flex flex-col items-center text-center gap-6 mb-10 sm:mb-12">
        <div className="max-w-2xl mx-auto">
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white text-balance">
            Portfólio &amp; Produções
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-white/75 leading-relaxed">
            Da operação de bancada na TV ao vivo às reportagens especiais, escuta documental, criação de conteúdo e ferramentas de redação.
          </p>
        </div>

        {/* Filtros de categoria centralizados */}
        <div
          role="tablist"
          aria-label="Filtrar produções por categoria"
          className="flex flex-wrap items-center justify-center gap-2"
        >
          {PORTFOLIO_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            const count = getCategoryCount(category);
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onCategoryChange(category)}
                className={`inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-2 sm:py-2.5 font-mono text-[11px] sm:text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#39FF14] ${
                  isActive
                    ? 'bg-[#39FF14] text-[#08080A] border-[#39FF14] font-semibold'
                    : 'bg-[#111115] text-white/80 border-white/25 hover:border-white hover:text-white'
                }`}
              >
                <span>{category}</span>
                <span
                  className={`tabular-nums text-[10px] sm:text-[11px] ${
                    isActive ? 'text-[#08080A]/75' : 'text-white/45'
                  }`}
                >
                  ({count})
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Grade balanceada: quando há número ímpar de cards, o 1º abre em destaque horizontal */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-7">
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              featured={filteredProjects.length % 2 === 1 && index === 0}
              onInspectPhoto={onInspectPhoto}
            />
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
