import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { MagneticButton } from './MagneticButton';
import { TiltGlassCard } from './TiltGlassCard';

interface Welcome2027SectionProps {
  onLaunchFireworks: () => void;
}

export function Welcome2027Section({ onLaunchFireworks }: Welcome2027SectionProps) {
  return (
    <section
      id="welcome-2027"
      className="relative z-10 w-full py-28 sm:py-36 px-4 sm:px-6 overflow-hidden"
    >
      {/* Soft shimmering blush-pink radial halo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[420px] w-[420px] sm:h-[620px] sm:w-[620px] rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(244,167,194,0.34) 0%, rgba(255,214,229,0.22) 38%, rgba(255,255,255,0.18) 60%, transparent 74%)',
        }}
      />

      <div className="relative mx-auto max-w-5xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="text-xs tracking-[0.26em] text-[#c9467b] font-medium mb-4">
            Chapter Two · A Brand New Horizon
          </p>
          <h2
            className="font-display font-semibold tracking-tight text-[#3d1628] leading-[1.05]"
            style={{ fontSize: 'clamp(2.4rem, 5vw, 4.1rem)', textWrap: 'balance' }}
          >
            HELLO <span className="text-gradient-aurora">2027</span>
          </h2>
          <p className="font-editorial italic text-xl sm:text-2xl md:text-[1.7rem] text-[#6e3e54] mt-4">
            365 New Opportunities. Endless Possibilities.
          </p>
        </motion.div>

        {/* Glowing rose-glass 2027 focal display */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
          className="relative my-10 sm:my-14 flex items-center justify-center select-none"
        >
          <div
            className="relative font-display font-bold tracking-[-0.04em] leading-none text-gradient-glass-chrome animate-float-slow"
            style={{
              fontSize: 'clamp(5rem, 17vw, 12.5rem)',
              filter: 'drop-shadow(0 16px 40px rgba(225, 91, 140, 0.28)) drop-shadow(0 0 24px rgba(255, 255, 255, 0.8))',
            }}
          >
            2027
          </div>
          {/* Orbiting fine rose ring */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute h-[140px] w-[280px] sm:h-[210px] sm:w-[480px] md:w-[600px] rounded-full border border-[#e15b8c]/35"
            style={{ transform: 'rotate(-8deg)' }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute h-[160px] w-[250px] sm:h-[240px] sm:w-[420px] md:w-[540px] rounded-full border border-[#f4a7c2]/55"
            style={{ transform: 'rotate(11deg)' }}
          />
        </motion.div>

        {/* Premium Pearl-Pink Wish Card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.85, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl mx-auto"
        >
          <TiltGlassCard
            accentColor="rgba(225, 91, 140, 0.18)"
            className="p-8 sm:p-11 text-center"
          >
            <p className="font-editorial italic text-2xl sm:text-[1.75rem] leading-relaxed text-[#3d1628]">
              “May this new year bring happiness, success, peace, unforgettable memories, and countless reasons to smile.”
            </p>
            <div className="mt-8 flex justify-center">
              <MagneticButton onClick={onLaunchFireworks} variant="glass">
                <span>Launch Fireworks</span>
                <Sparkles className="h-4 w-4 text-[#c9467b]" />
              </MagneticButton>
            </div>
          </TiltGlassCard>
        </motion.div>
      </div>
    </section>
  );
}
