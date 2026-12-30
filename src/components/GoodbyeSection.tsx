import { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, Sparkles, Star, SunMedium } from 'lucide-react';
import { TiltGlassCard } from './TiltGlassCard';

interface GoodbyeSectionProps {
  onCardSparkle: (colorHex: string) => void;
}

const MEMORY_CHAPTERS = [
  {
    index: '01.',
    title: 'Moments We Will Never Forget.',
    subtitle: 'the time we spent together',
    reflection:
      'Even the ordinary days turned extraordinary the moment we lived them together.',
    accent: 'rgba(225, 91, 140, 0.16)',
    colorHex: '#E15B8C',
    icon: Sparkles,
  },
  {
    index: '02.',
    title: 'Lessons That Made Us Stronger.',
    subtitle: 'Quiet resilience, new beginnings, and the courage to keep moving forward.',
    reflection:
      'Every detour taught us patience, gratitude, and how deeply we can grow in a single year.',
    accent: 'rgba(244, 143, 177, 0.22)',
    colorHex: '#C9467B',
    icon: Star,
  },
  {
    index: '03.',
    title: 'Memories That Made Us Smile.',
    subtitle: 'Unfiltered laughter, inside jokes, and late-night conversations worth replaying.',
    reflection:
      'Some laughs still echo months later—the kind that make your chest warm every time you remember.',
    accent: 'rgba(225, 91, 140, 0.18)',
    colorHex: '#D85A8F',
    icon: SunMedium,
  },
  {
    index: '04.',
    title: 'People Who Made This Year Special.',
    subtitle: 'The friends who stayed, listened, cheered loudest, and felt like home.',
    reflection:
      'A year is never measured by its dates—it is measured by the souls who walked beside you.',
    accent: 'rgba(201, 70, 123, 0.18)',
    colorHex: '#B63169',
    icon: Heart,
  },
];

export function GoodbyeSection({ onCardSparkle }: GoodbyeSectionProps) {
  const [activeIndex, setActiveIndex] = useState<string | null>(null);

  return (
    <section
      id="memories"
      className="relative z-10 w-full py-24 sm:py-32 px-4 sm:px-6"
    >
      <div className="mx-auto max-w-6xl">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-3xl mx-auto mb-16 sm:mb-20"
        >
          <p className="text-xs tracking-[0.26em] text-[#c9467b] font-medium mb-4">
            Chapter One · Reflections of 2026
          </p>
          <h2
            className="font-display font-semibold tracking-tight text-[#3d1628] leading-[1.12]"
            style={{ fontSize: 'clamp(2rem, 4.2vw, 3.4rem)', textWrap: 'balance' }}
          >
            Every Ending Has a{' '}
            <span className="font-editorial italic font-semibold text-gradient-champagne">
              Beautiful Story.
            </span>
          </h2>
        </motion.div>

        {/* 4 Floating Liquid Glass Memory Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-7">
          {MEMORY_CHAPTERS.map((card, i) => {
            const Icon = card.icon;
            const isExpanded = activeIndex === card.index;
            return (
              <motion.div
                key={card.index}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.75,
                  delay: i * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                <TiltGlassCard
                  accentColor={card.accent}
                  className="h-full p-7 sm:p-9"
                  onClick={() => {
                    setActiveIndex((prev) => (prev === card.index ? null : card.index));
                    onCardSparkle(card.colorHex);
                  }}
                >
                  <div className="flex flex-col h-full justify-between gap-6">
                    <div>
                      <div className="flex items-center justify-between mb-6">
                        <span className="font-mono-num text-xs tracking-[0.2em] text-[#c9467b]">
                          {card.index}
                        </span>
                        <Icon
                          className="h-5 w-5 transition-transform duration-300 group-hover:scale-110"
                          style={{ color: card.colorHex }}
                        />
                      </div>

                      <h3 className="font-display text-xl sm:text-2xl font-medium tracking-tight text-[#3d1628] leading-snug mb-3">
                        {card.title}
                      </h3>
                      <p className="text-[15px] leading-relaxed text-[#6e3e54]">
                        {card.subtitle}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-[#e15b8c]/15">
                      {isExpanded ? (
                        <motion.p
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.3 }}
                          className="font-editorial italic text-lg text-[#b63169] leading-relaxed"
                        >
                          “{card.reflection}”
                        </motion.p>
                      ) : (
                        <p className="text-xs tracking-[0.14em] text-[#8c5a71] group-hover:text-[#c9467b] transition-colors">
                          Tap to reveal note
                        </p>
                      )}
                    </div>
                  </div>
                </TiltGlassCard>
              </motion.div>
            );
          })}
        </div>

        {/* Emotional Closing Quote */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="mt-16 sm:mt-20 max-w-3xl mx-auto text-center px-2"
        >
          <p className="font-editorial italic text-2xl sm:text-[1.9rem] leading-relaxed text-[#4f1f34]">
            “Some moments become memories, some people become unforgettable, and some years stay in our hearts forever.”
          </p>
        </motion.div>
      </div>
    </section>
  );
}
