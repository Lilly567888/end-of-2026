import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { PartyPopper, RotateCcw, Sparkles } from 'lucide-react';
import { MagneticButton } from './MagneticButton';

interface CountdownSectionProps {
  onMidnightReached: () => void;
}

interface TimeRemaining {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isComplete: boolean;
}

function getTimeUntil2027(): TimeRemaining {
  // Strictly January 1, 2027, 12:00:00 AM in the user's local timezone
  const target = new Date(2027, 0, 1, 0, 0, 0, 0).getTime();
  const now = Date.now();
  const diff = target - now;

  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isComplete: true };
  }

  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return { days, hours, minutes, seconds, isComplete: false };
}

function pad2(n: number): string {
  return String(n).padStart(2, '0');
}

export function CountdownSection({ onMidnightReached }: CountdownSectionProps) {
  const [timeLeft, setTimeLeft] = useState<TimeRemaining>(() => getTimeUntil2027());
  const [previewCelebration, setPreviewCelebration] = useState(false);
  const triggeredRef = useRef(false);

  useEffect(() => {
    if (timeLeft.isComplete && !triggeredRef.current) {
      triggeredRef.current = true;
      onMidnightReached();
    }

    const timer = window.setInterval(() => {
      const next = getTimeUntil2027();
      setTimeLeft(next);
      if (next.isComplete && !triggeredRef.current) {
        triggeredRef.current = true;
        onMidnightReached();
      }
    }, 1000);

    return () => window.clearInterval(timer);
  }, [onMidnightReached, timeLeft.isComplete]);

  const showCelebration = timeLeft.isComplete || previewCelebration;

  const units = [
    { label: 'Days', value: pad2(timeLeft.days) },
    { label: 'Hours', value: pad2(timeLeft.hours) },
    { label: 'Minutes', value: pad2(timeLeft.minutes) },
    { label: 'Seconds', value: pad2(timeLeft.seconds) },
  ];

  const handleTogglePreview = () => {
    const next = !previewCelebration;
    setPreviewCelebration(next);
    if (next) {
      onMidnightReached();
    }
  };

  return (
    <section
      id="countdown"
      className="relative z-10 w-full py-24 sm:py-32 px-4 sm:px-6"
    >
      <div className="mx-auto max-w-5xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="mb-12 sm:mb-16"
        >
          <p className="text-xs tracking-[0.26em] text-[#c9467b] font-medium mb-4">
            Chapter Four · January 1, 2027 · Local Midnight
          </p>
          <h2
            className="font-display font-semibold tracking-tight text-[#3d1628] leading-[1.12]"
            style={{ fontSize: 'clamp(2rem, 4.2vw, 3.35rem)', textWrap: 'balance' }}
          >
            Counting Down to{' '}
            <span className="text-gradient-champagne">Midnight</span>
          </h2>
        </motion.div>

        <AnimatePresence mode="wait">
          {showCelebration ? (
            <motion.div
              key="celebration"
              initial={{ opacity: 0, scale: 0.92, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: -12 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="liquid-glass-gold rounded-[2rem] p-9 sm:p-14 max-w-3xl mx-auto"
            >
              <div className="inline-flex items-center justify-center h-14 w-14 rounded-2xl border border-[#c9467b]/40 bg-white/80 mb-6">
                <PartyPopper className="h-7 w-7 text-[#c9467b]" />
              </div>
              <h3
                className="font-display font-semibold tracking-tight text-gradient-champagne mb-4"
                style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', textWrap: 'balance' }}
              >
                Happy New Year 2027!
              </h3>
              <p className="font-editorial italic text-xl sm:text-2xl text-[#4f1f34] max-w-xl mx-auto leading-relaxed">
                The clock struck midnight. Wishing you and everyone you love a luminous, joyful, and unforgettable 2027.
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <MagneticButton onClick={onMidnightReached} variant="gold">
                  <Sparkles className="h-4 w-4 text-white" />
                  <span>More Fireworks</span>
                </MagneticButton>
                {!timeLeft.isComplete && (
                  <MagneticButton onClick={handleTogglePreview} variant="subtle">
                    <RotateCcw className="h-4 w-4" />
                    <span>Back to Live Countdown</span>
                  </MagneticButton>
                )}
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="timer"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.45 }}
            >
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 max-w-4xl mx-auto">
                {units.map((unit) => (
                  <div
                    key={unit.label}
                    className="liquid-glass relative rounded-3xl p-6 sm:p-8 flex flex-col items-center justify-center overflow-hidden"
                  >
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-5 top-0 h-px bg-gradient-to-r from-transparent via-white to-transparent"
                    />
                    <AnimatePresence mode="popLayout" initial={false}>
                      <motion.span
                        key={unit.value}
                        initial={{ opacity: 0.35, y: -8, scale: 0.96 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 8, scale: 0.96 }}
                        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                        className="font-mono-num font-semibold tracking-tight text-gradient-glass-chrome leading-none"
                        style={{ fontSize: 'clamp(2.4rem, 5.2vw, 4.1rem)' }}
                      >
                        {unit.value}
                      </motion.span>
                    </AnimatePresence>
                    <span className="mt-3 text-xs sm:text-sm tracking-[0.2em] text-[#6e3e54]">
                      {unit.label}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-10 flex flex-col items-center gap-3">
                <p className="text-xs sm:text-sm text-[#8c5a71]">
                  Synced to your local timezone ({Intl.DateTimeFormat().resolvedOptions().timeZone})
                </p>
                <button
                  type="button"
                  onClick={handleTogglePreview}
                  className="text-xs tracking-[0.14em] text-[#c9467b] hover:text-[#8f204e] underline underline-offset-4 decoration-[#c9467b]/45 hover:decoration-[#c9467b] transition-colors cursor-pointer py-1"
                >
                  Preview Midnight Celebration
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
