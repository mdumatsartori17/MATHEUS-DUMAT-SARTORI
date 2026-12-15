import type { ReactNode } from 'react';

interface CornerFrameProps {
  children: ReactNode;
  className?: string;
  interactive?: boolean;
  cornerSize?: 'sm' | 'md';
}

/**
 * Moldura editorial com cantos geométricos marcados em branco (#FFFFFF)
 * que acendem em verde fluorescente (#39FF14) junto à sombra sólida em hover.
 */
export function CornerFrame({
  children,
  className = '',
  interactive = true,
  cornerSize = 'md',
}: CornerFrameProps) {
  const sizeClass = cornerSize === 'sm' ? 'w-2.5 h-2.5' : 'w-3.5 h-3.5';
  const cornerColor = interactive
    ? 'border-white group-hover:border-[#39FF14] transition-colors duration-200'
    : 'border-white';

  return (
    <div
      className={`group/frame relative bg-[#111115] border border-white/20 ${
        interactive ? 'card-neon-hover' : ''
      } ${className}`}
    >
      {/* Cantos geométricos brancos com destaque verde em hover */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute -top-px -left-px ${sizeClass} border-t-2 border-l-2 ${cornerColor} z-10`}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute -top-px -right-px ${sizeClass} border-t-2 border-r-2 ${cornerColor} z-10`}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute -bottom-px -left-px ${sizeClass} border-b-2 border-l-2 ${cornerColor} z-10`}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute -bottom-px -right-px ${sizeClass} border-b-2 border-r-2 ${cornerColor} z-10`}
      />
      {children}
    </div>
  );
}
