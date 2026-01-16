import { type ReactNode, type ButtonHTMLAttributes } from 'react';

interface NeonButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: 'default' | 'neon' | 'cyan' | 'magenta' | 'error';
  size?: 'sm' | 'md' | 'lg';
  selected?: boolean;
  fullWidth?: boolean;
}

const variantStyles = {
  default: {
    base: 'border-[var(--golf-text-secondary)]/40 text-[var(--golf-text)]',
    selected: 'border-[var(--golf-neon)] text-[var(--golf-neon)] bg-[var(--golf-neon)]/10 shadow-[0_0_20px_rgba(204,255,0,0.3)]',
  },
  neon: {
    base: 'border-[var(--golf-neon)]/30 text-[var(--golf-neon)]/80',
    selected: 'border-[var(--golf-neon)] text-[var(--golf-bg)] bg-[var(--golf-neon)] shadow-[0_0_25px_rgba(204,255,0,0.5)]',
  },
  cyan: {
    base: 'border-[var(--golf-cyan)]/30 text-[var(--golf-cyan)]/80',
    selected: 'border-[var(--golf-cyan)] text-[var(--golf-bg)] bg-[var(--golf-cyan)] shadow-[0_0_25px_rgba(0,212,255,0.5)]',
  },
  magenta: {
    base: 'border-[var(--golf-magenta)]/30 text-[var(--golf-magenta)]/80',
    selected: 'border-[var(--golf-magenta)] text-white bg-[var(--golf-magenta)] shadow-[0_0_25px_rgba(255,0,255,0.5)]',
  },
  error: {
    base: 'border-[var(--golf-error)]/30 text-[var(--golf-error)]/80',
    selected: 'border-[var(--golf-error)] text-white bg-[var(--golf-error)] shadow-[0_0_25px_rgba(255,75,75,0.5)]',
  },
};

const sizeStyles = {
  sm: 'px-4 py-2 text-sm min-h-[40px]',
  md: 'px-5 py-3 text-base min-h-[48px]',
  lg: 'px-6 py-4 text-lg min-h-[60px]',
};

export function NeonButton({
  children,
  variant = 'default',
  size = 'md',
  selected = false,
  fullWidth = false,
  className = '',
  onClick,
  ...props
}: NeonButtonProps) {
  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (navigator.vibrate) {
      navigator.vibrate(30);
    }
    onClick?.(e);
  };

  const styles = variantStyles[variant];

  return (
    <button
      className={`
        rounded-xl border-2 font-bold
        transition-all duration-200 ease-out
        backdrop-blur-sm
        btn-press
        ${sizeStyles[size]}
        ${fullWidth ? 'w-full' : ''}
        ${selected ? styles.selected : styles.base}
        ${className}
      `}
      onClick={handleClick}
      {...props}
    >
      {children}
    </button>
  );
}
