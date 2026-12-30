import { type ReactNode, useRef, useState } from 'react';

interface TiltGlassCardProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  accentColor?: string;
}

export function TiltGlassCard({
  children,
  className = '',
  onClick,
  accentColor = 'rgba(225, 91, 140, 0.16)',
}: TiltGlassCardProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, hovering: false });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 11,
      ry: (px - 0.5) * 11,
      gx: px * 100,
      gy: py * 100,
      hovering: true,
    });
  };

  const handleLeave = () => {
    setTilt((prev) => ({ ...prev, rx: 0, ry: 0, hovering: false }));
  };

  return (
    <div
      ref={cardRef}
      onClick={onClick}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{
        transform: `perspective(1100px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateZ(0)`,
        transition: tilt.hovering ? 'transform 100ms ease-out' : 'transform 450ms cubic-bezier(0.16, 1, 0.3, 1)',
      }}
      className={`liquid-glass group relative overflow-hidden rounded-3xl transition-colors duration-300 hover:border-[#e15b8c]/45 ${onClick ? 'cursor-pointer' : ''} ${className}`}
    >
      {/* Dynamic pearl-rose reflection highlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: tilt.hovering ? 1 : 0,
          background: `radial-gradient(360px circle at ${tilt.gx}% ${tilt.gy}%, ${accentColor}, transparent 68%)`,
        }}
      />
      {/* Top crisp white crystal edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-white to-transparent"
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
