import { motion } from 'framer-motion';
import { ArrowUp, Sparkles } from 'lucide-react';
import { MagneticButton } from './MagneticButton';

interface FinalSectionProps {
  onReplay: () => void;
  onSparkle: () => void;
}

export function FinalSection({ onReplay, onSparkle }: FinalSectionProps) {
  return (
    <footer
      id="finale"
      className="relative z-10 w-full min-h-[78svh] flex flex-col items-center justify-between pt-28 pb-24 sm:pb-28 px-4 sm:px-6 overflow-hidden"
    >
      {/* Glowing radial blush sphere behind the final 2027 horizon */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[360px] w-[360px] sm:h-[540px] sm:w-[540px] rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(244,167,194,0.34) 0%, rgba(255,214,229,0.2) 44%, rgba(255,245,248,0) 72%)',
        }}
      />

      <div className="relative z-10 flex-1 flex flex-col items-center justify-center text-center max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-6 sm:space-y-8"
        >
          <p className="font-display font-semibold tracking-tight text-[#3d1628] leading-[1.2] text-2xl sm:text-3xl md:text-4xl">
            GOODBYE 2026.
            <br />
            <span className="text-[#6e3e54] font-normal">THANK YOU FOR EVERYTHING.</span>
          </p>

          <div
            aria-hidden="true"
            className="mx-auto h-px w-24 bg-gradient-to-r from-transparent via-[#e15b8c]/70 to-transparent"
          />

          <p className="font-display font-semibold tracking-tight leading-[1.15] text-3xl sm:text-4xl md:text-5xl text-gradient-champagne">
            HELLO 2027.
            <br />
            <span className="font-editorial italic font-semibold text-[#3d1628]">
              Let’s Make It Magical.
            </span>
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 1.0, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 sm:mt-12 font-display font-bold tracking-[-0.04em] leading-none text-gradient-glass-chrome select-none"
          style={{
            fontSize: 'clamp(4rem, 12vw, 8.5rem)',
            filter: 'drop-shadow(0 8px 34px rgba(225,91,140,0.28))',
          }}
        >
          2027
        </motion.div>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <MagneticButton onClick={onSparkle} variant="gold">
            <Sparkles className="h-4 w-4 text-white" />
            <span>Light Up the Sky</span>
          </MagneticButton>
          <MagneticButton onClick={onReplay} variant="glass">
            <ArrowUp className="h-4 w-4 text-[#c9467b]" />
            <span>Back to Top</span>
          </MagneticButton>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, delay: 0.2 }}
        className="relative z-10 mt-16 text-center"
      >
        <p className="text-sm sm:text-base tracking-wide text-[#6e3e54]">
          Made With Love For My Amazing Friends{' '}
          <span role="img" aria-label="heart">
            ❤️
          </span>
        </p>
      </motion.div>
    </footer>
  );
}
