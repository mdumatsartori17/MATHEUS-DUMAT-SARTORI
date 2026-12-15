import { ArrowUpRight, Linkedin, Mail, Phone } from 'lucide-react';
import { motion } from 'motion/react';
import { PROFILE, SOCIAL_LINKS } from '../data/portfolio';
import { BrandMark } from './BrandMark';
import { CornerFrame } from './CornerFrame';

const CONTACT_ITEMS = [
  {
    name: 'E-mail',
    handle: SOCIAL_LINKS.email,
    href: SOCIAL_LINKS.emailHref,
    icon: Mail,
    external: false,
  },
  {
    name: 'Telefone',
    handle: SOCIAL_LINKS.phoneDisplay,
    href: SOCIAL_LINKS.phoneHref,
    icon: Phone,
    external: false,
  },
  {
    name: 'LinkedIn',
    handle: 'Trajetória & Rede Profissional',
    href: SOCIAL_LINKS.linkedin,
    icon: Linkedin,
    external: true,
  },
];

export function ContactFooter() {
  return (
    <footer
      id="contato"
      className="print:hidden scroll-mt-20 pt-14 pb-10 sm:pt-20 sm:pb-12 border-t border-white/15"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-8">
        {/* Chamada para conexão profissional */}
        <div className="mb-8 sm:mb-10">
          <div className="flex items-center gap-3 font-mono text-xs tracking-[0.14em] uppercase text-[#39FF14] mb-2.5">
            <span aria-hidden="true" className="w-8 h-px bg-[#39FF14]" />
            <span>Contato &amp; Conexões</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 items-end">
            <h2 className="lg:col-span-7 font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white leading-[1.1] text-balance">
              Vamos conversar sobre redação, TV ao vivo ou projetos audiovisuais.
            </h2>
            <p className="lg:col-span-5 text-sm sm:text-base text-white/75 leading-relaxed lg:text-right">
              {SOCIAL_LINKS.emailDisplay}
            </p>
          </div>
        </div>

        {/* Cartões balanceados em 3 colunas: E-mail, Telefone e LinkedIn */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 sm:gap-6">
          {CONTACT_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <motion.a
                key={item.name}
                href={item.href}
                target={item.external ? '_blank' : undefined}
                rel={item.external ? 'noopener noreferrer' : undefined}
                whileTap={{ scale: 0.99 }}
                className="block group focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#39FF14]"
              >
                <CornerFrame className="p-4 sm:p-6 h-full flex flex-row md:flex-col items-center md:items-stretch justify-between gap-4 md:gap-5">
                  <div className="flex items-center md:justify-between gap-4 min-w-0">
                    <span className="inline-flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 border border-white/25 text-white group-hover:border-[#39FF14] group-hover:text-[#39FF14] transition-colors shrink-0">
                      <Icon className="w-5 h-5" />
                    </span>

                    <div className="md:hidden min-w-0">
                      <div className="font-display text-lg font-bold text-white group-hover:text-[#39FF14] transition-colors">
                        {item.name}
                      </div>
                      <p className="font-mono text-[11px] text-white/75 truncate">
                        {item.handle}
                      </p>
                    </div>

                    <ArrowUpRight className="hidden md:block w-5 h-5 text-white/55 group-hover:text-[#39FF14] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                  </div>

                  <div className="hidden md:block min-w-0">
                    <div className="font-display text-2xl font-bold text-white group-hover:text-[#39FF14] transition-colors">
                      {item.name}
                    </div>
                    <p className="mt-1 font-mono text-xs text-white/75 break-all">
                      {item.handle}
                    </p>
                  </div>

                  <ArrowUpRight className="md:hidden w-5 h-5 text-white/55 group-hover:text-[#39FF14] shrink-0" />
                </CornerFrame>
              </motion.a>
            );
          })}
        </div>

        {/* Rodapé minimalista com marca profissional MS. */}
        <div className="mt-12 sm:mt-14 pt-6 sm:pt-8 border-t border-white/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <BrandMark variant="dark" size="md" />
            <p className="font-mono text-[11px] sm:text-xs text-white/65">
              {PROFILE.footerText}
            </p>
          </div>
          <a
            href="#topo"
            className="font-mono text-xs text-white/55 hover:text-[#39FF14] transition-colors whitespace-nowrap"
          >
            Voltar ao topo ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
