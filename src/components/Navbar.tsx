import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PROFILE, type MainTab } from '../data/portfolio';
import { BrandMark } from './BrandMark';

interface NavbarProps {
  activeTab: MainTab;
  onSelectTab: (tab: MainTab) => void;
}

export function Navbar({ activeTab, onSelectTab }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleTabNav = (tab: MainTab) => {
    setMobileMenuOpen(false);
    onSelectTab(tab);
  };

  return (
    <header className="print:hidden fixed top-0 inset-x-0 z-40 bg-[#08080A]/92 backdrop-blur-md border-b border-white/15">
      <div className="max-w-6xl mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-6 sm:gap-8">
        {/* Zona 1: Marca profissional MS. + wordmark */}
        <a
          href="#topo"
          className="inline-flex items-center gap-3 font-display text-sm sm:text-base font-bold tracking-[0.06em] text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#39FF14]"
        >
          <BrandMark variant="dark" size="sm" />
          <span
            aria-hidden="true"
            className="inline-block w-2 h-2 bg-[#39FF14] rotate-45 shrink-0"
          />
          <span>{PROFILE.brand}</span>
        </a>

        {/* Zona 2: Links diretos para as duas abas principais */}
        <nav
          aria-label="Navegação principal"
          className="hidden md:flex items-center gap-8"
        >
          <button
            type="button"
            onClick={() => handleTabNav('curriculo')}
            className={`relative py-1 text-sm font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:bg-[#39FF14] after:transition-all focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#39FF14] ${
              activeTab === 'curriculo'
                ? 'text-white after:w-full'
                : 'text-white/70 hover:text-white after:w-0 hover:after:w-full'
            }`}
          >
            Currículo Profissional
          </button>

          <button
            type="button"
            onClick={() => handleTabNav('portfolio')}
            className={`relative py-1 text-sm font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 after:content-[''] after:left-0 after:bottom-0 after:h-[1.5px] after:bg-[#39FF14] after:transition-all focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#39FF14] ${
              activeTab === 'portfolio'
                ? 'text-white after:w-full'
                : 'text-white/70 hover:text-white after:w-0 hover:after:w-full'
            }`}
          >
            Portfólio &amp; Produções
          </button>
        </nav>

        {/* Zona 3: Ação principal (Contato) + menu mobile */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#contato"
            className="hidden md:inline-flex items-center justify-center px-4 py-2 text-xs font-mono font-semibold uppercase tracking-wider bg-[#39FF14] text-[#08080A] border border-[#39FF14] hover:bg-white hover:border-white transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#39FF14]"
          >
            Contato
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 border border-white/25 text-white hover:border-[#39FF14] hover:text-[#39FF14] transition-colors"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Menu Mobile */}
      {mobileMenuOpen && (
        <nav
          aria-label="Navegação mobile"
          className="md:hidden border-t border-white/15 bg-[#08080A] px-4 py-4 flex flex-col gap-2"
        >
          <button
            type="button"
            onClick={() => handleTabNav('curriculo')}
            className={`py-3 text-left text-base font-medium border-b border-white/10 transition-colors ${
              activeTab === 'curriculo' ? 'text-[#39FF14]' : 'text-white/85'
            }`}
          >
            Currículo Profissional
          </button>
          <button
            type="button"
            onClick={() => handleTabNav('portfolio')}
            className={`py-3 text-left text-base font-medium border-b border-white/10 transition-colors ${
              activeTab === 'portfolio' ? 'text-[#39FF14]' : 'text-white/85'
            }`}
          >
            Portfólio &amp; Produções
          </button>
          <a
            href="#contato"
            onClick={() => setMobileMenuOpen(false)}
            className="mt-2 inline-flex items-center justify-center py-3 px-4 text-sm font-mono font-semibold uppercase tracking-wider bg-[#39FF14] text-[#08080A]"
          >
            Contato
          </a>
        </nav>
      )}
    </header>
  );
}
