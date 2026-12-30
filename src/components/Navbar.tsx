import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  onCelebrate: () => void;
}

const NAV_LINKS = [
  { label: 'Memories', href: '#memories' },
  { label: 'Hello 2027', href: '#welcome-2027' },
  { label: 'Friendship', href: '#friendship' },
  { label: 'Countdown', href: '#countdown' },
];

export function Navbar({ onCelebrate }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled ? 'py-3' : 'py-5'
      }`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div
          className={`flex items-center justify-between gap-8 rounded-full px-5 sm:px-6 py-2.5 transition-all duration-300 ${
            scrolled
              ? 'liquid-glass border-[#e15b8c]/28'
              : 'bg-white/65 border border-[#e15b8c]/18'
          }`}
        >
          {/* Zone 1: Single-line display wordmark */}
          <a
            href="#hero"
            className="font-display text-base sm:text-lg font-semibold tracking-tight text-[#3d1628] whitespace-nowrap shrink-0 hover:text-[#c9467b] transition-colors"
          >
            2026 → 2027
          </a>

          {/* Zone 2: 4 concise single-line navigation links */}
          <nav className="hidden md:flex items-center gap-7" aria-label="Primary">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-normal text-[#6e3e54] hover:text-[#3d1628] transition-colors whitespace-nowrap shrink-0 relative py-1 after:content-[''] after:absolute after:inset-x-0 after:bottom-0 after:h-px after:bg-[#e15b8c] after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-200 after:origin-left"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Single primary action */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onCelebrate}
              className="hidden sm:inline-flex items-center justify-center rounded-full border border-[#c9467b]/45 bg-[#e15b8c]/14 px-4 py-1.5 text-xs font-medium text-[#8f204e] hover:bg-[#e15b8c] hover:text-white hover:border-[#e15b8c] transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e15b8c]"
            >
              Celebrate
            </button>

            <button
              type="button"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              onClick={() => setMenuOpen((prev) => !prev)}
              className="inline-flex md:hidden items-center justify-center h-9 w-9 rounded-full border border-[#e15b8c]/28 bg-white/80 text-[#3d1628] hover:border-[#e15b8c]/60 transition-colors cursor-pointer"
            >
              {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile navigation drawer */}
        {menuOpen && (
          <nav
            aria-label="Mobile"
            className="md:hidden mt-2.5 liquid-glass rounded-2xl p-3 flex flex-col gap-1"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleLinkClick}
                className="rounded-xl px-4 py-2.5 text-sm text-[#3d1628]/85 hover:bg-[#e15b8c]/10 hover:text-[#3d1628] transition-colors"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onCelebrate();
              }}
              className="mt-1 rounded-xl border border-[#e15b8c]/40 bg-[#e15b8c]/14 px-4 py-2.5 text-sm font-medium text-[#8f204e] hover:bg-[#e15b8c]/22 transition-colors text-left cursor-pointer"
            >
              Celebrate
            </button>
          </nav>
        )}
      </div>
    </header>
  );
}
