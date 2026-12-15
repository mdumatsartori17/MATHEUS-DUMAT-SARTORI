import { BRAND_LOGO_URL, PROFILE } from '../data/portfolio';

interface BrandMarkProps {
  variant?: 'dark' | 'light';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const SIZE_CLASSES = {
  sm: 'w-11 h-6',
  md: 'w-14 h-8',
  lg: 'w-20 h-11',
};

/**
 * Marca profissional oficial "MS." de Matheus Dumat Sartori.
 * Em fundos escuros (`dark`), inverte o contraste com `mix-blend-screen` para traço branco nítido.
 * Em fundos claros (`light`, ex.: currículo impresso), usa `mix-blend-multiply` em tinta grafite.
 */
export function BrandMark({
  variant = 'dark',
  size = 'sm',
  className = '',
}: BrandMarkProps) {
  const filterClass =
    variant === 'dark'
      ? 'invert contrast-[1.9] brightness-110 mix-blend-screen'
      : 'contrast-[1.35] brightness-[1.03] mix-blend-multiply';

  return (
    <span
      className={`inline-block relative overflow-hidden shrink-0 ${SIZE_CLASSES[size]} ${className}`}
    >
      <img
        src={BRAND_LOGO_URL}
        alt={`Marca profissional MS. — ${PROFILE.fullName}`}
        className={`w-full h-full object-cover object-center scale-[2.15] select-none pointer-events-none ${filterClass}`}
      />
    </span>
  );
}
