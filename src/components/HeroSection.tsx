import { motion } from 'framer-motion';
import { ChevronDown, Sparkles } from 'lucide-react';
import { MagneticButton } from './MagneticButton';

interface HeroSectionProps {
  onEnterCelebration: () => void;
}

export function HeroSection({ onEnterCelebration }: HeroSectionProps) {
  return (
    <section
      id="hero"
      className="relative z-10 min-h-[100svh] w-full flex flex-col items-center justify-between px-4 sm:px-6 pt-28 pb-12 sm:pb-16"
    >
      {/* Top Hero Headline Block */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        className="text-center max-w-3xl mx-auto mt-2 sm:mt-4"
      >
        <p className="text-xs sm:text-sm tracking-[0.26em] text-[#c9467b] font-medium mb-4">
          New Year’s Eve Celebration · 2026 to 2027
        </p>
        <h1
          className="font-display font-semibold tracking-tight text-[#3d1628] leading-[1.06]"
          style={{
            fontSize: 'clamp(2.4rem, 5.4vw, 4.4rem)',
            textWrap: 'balance',
            textShadow: '0 4px 28px rgba(255, 255, 255, 0.9)',
          }}
        >
          GOODBYE <span className="text-gradient-champagne">2026</span>
        </h1>
        <p
          className="font-editorial italic text-xl sm:text-2xl md:text-[1.65rem] text-[#6e3e54] mt-3 sm:mt-4"
          style={{ textShadow: '0 2px 16px rgba(255, 255, 255, 0.9)' }}
        >
          365 Days of Memories, Moments &amp; Stories.
        </p>
      </motion.div>

      {/* Unobstructed central window showcasing the floating 3D liquid glass 2026 → 2027 sculpture */}
      <div className="flex-1 min-h-[170px] sm:min-h-[250px] md:min-h-[280px] w-full flex items-center justify-center pointer-events-none" aria-hidden="true">
        <span className="sr-only">3D floating liquid glass sculpture showing 2026 transforming into 2027</span>
      </div>

      {/* Bottom Hero Action Block */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.95, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        className="flex flex-col items-center gap-6 mb-10 sm:mb-12"
      >
        <MagneticButton
          onClick={onEnterCelebration}
          variant="gold"
          className="px-8 sm:px-10 py-4 text-sm sm:text-[0.95rem] font-medium tracking-[0.08em]"
        >
          <span>ENTER THE CELEBRATION</span>
          <Sparkles className="h-4 w-4 text-white" />
        </MagneticButton>

        <a
          href="#memories"
          className="inline-flex flex-col items-center gap-1.5 text-xs tracking-[0.18em] text-[#8c5a71] hover:text-[#c9467b] transition-colors"
        >
          <span>Scroll to explore</span>
          <ChevronDown className="h-4 w-4 animate-bounce" />
        </a>
      </motion.div>
    </section>
  );
}
