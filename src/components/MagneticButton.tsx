import { type ReactNode, useRef, useState } from 'react';

interface MagneticButtonProps {
  children: ReactNode;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  className?: string;
  variant?: 'gold' | 'glass' | 'subtle';
  type?: 'button' | 'submit' | 'reset';
  ariaLabel?: string;
}

export function MagneticButton({
  children,
  onClick,
  className = '',
  variant = 'gold',
  type = 'button',
  ariaLabel,
}: MagneticButtonProps) {
  const ref = useRef<HTMLButtonElement | null>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    setOffset({
      x: (e.clientX - cx) * 0.16,
      y: (e.clientY - cy) * 0.16,
    });
  };

  const handleLeave = () => {
    setOffset({ x: 0, y: 0 });
  };

  const variantClasses =
    variant === 'gold'
      ? 'bg-gradient-to-r from-[#d84c82] via-[#e56396] to-[#c9467b] border border-[#ffffff]/60 text-white hover:brightness-105 shadow-[0_12px_30px_-8px_rgba(201,70,123,0.48)]'
      : variant === 'subtle'
        ? 'bg-white/80 border border-[#e15b8c]/28 text-[#3d1628] hover:bg-white hover:border-[#e15b8c]/55'
        : 'liquid-glass text-[#3d1628] hover:border-[#e15b8c]/55 shadow-[0_12px_28px_-10px_rgba(201,70,123,0.22)]';

  return (
    <button
      ref={ref}
      type={type}
      aria-label={ariaLabel}
      onClick={onClick}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{
        transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
        transition:
          offset.x === 0 && offset.y === 0
            ? 'transform 380ms cubic-bezier(0.16, 1, 0.3, 1)'
            : 'transform 110ms linear',
      }}
      className={`group relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-full px-7 py-3.5 text-sm font-medium tracking-wide whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e15b8c] focus-visible:ring-offset-2 focus-visible:ring-offset-[#fff5f8] ${variantClasses} ${className}`}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      >
        <span className="animate-sheen absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/40 to-transparent" />
      </span>
      <span className="relative z-10 inline-flex items-center gap-2.5">{children}</span>
    </button>
  );
}
