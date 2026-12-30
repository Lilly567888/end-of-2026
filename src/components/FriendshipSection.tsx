import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Heart, Mail, RotateCcw, Sparkles, X } from 'lucide-react';
import { MagneticButton } from './MagneticButton';
import { celebrationAudio } from '../audio/celebrationAudio';

interface FriendshipSectionProps {
  onEnvelopeOpen: () => void;
  onSendWish: () => void;
}

export function FriendshipSection({ onEnvelopeOpen, onSendWish }: FriendshipSectionProps) {
  const [modalOpen, setModalOpen] = useState(false);
  const [unfolded, setUnfolded] = useState(false);
  const [wishSent, setWishSent] = useState(false);

  const handleOpenWish = () => {
    setModalOpen(true);
    setUnfolded(false);
    setWishSent(false);
    celebrationAudio.playEnvelopeOpen();
    onEnvelopeOpen();
    window.setTimeout(() => {
      setUnfolded(true);
    }, 320);
  };

  const handleReplay = () => {
    setUnfolded(false);
    window.setTimeout(() => {
      celebrationAudio.playEnvelopeOpen();
      setUnfolded(true);
    }, 450);
  };

  const handleClose = () => {
    setUnfolded(false);
    window.setTimeout(() => setModalOpen(false), 240);
  };

  const handleSendWish = () => {
    setWishSent(true);
    onSendWish();
    celebrationAudio.playChime();
  };

  return (
    <section
      id="friendship"
      className="relative z-10 w-full py-24 sm:py-32 px-4 sm:px-6"
    >
      <div className="mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="liquid-glass rounded-[2rem] p-8 sm:p-12 md:p-14 text-center relative overflow-hidden"
        >
          {/* Top specular pink accent line */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-[#e15b8c]/65 to-transparent"
          />

          <p className="text-xs tracking-[0.26em] text-[#c9467b] font-medium mb-4">
            Chapter Three · From My Heart to Yours
          </p>

          <h2
            className="font-display font-semibold tracking-tight text-[#3d1628] leading-[1.12] mb-8"
            style={{ fontSize: 'clamp(2rem, 4.2vw, 3.25rem)', textWrap: 'balance' }}
          >
            To My Amazing Friends{' '}
            <span className="inline-block align-baseline" role="img" aria-label="heart">
              ❤️
            </span>
          </h2>

          <div className="max-w-2xl mx-auto space-y-5 text-base sm:text-lg leading-relaxed text-[#6e3e54]">
            <p>
              Thank you for being a part of my 2026. Every laugh, every conversation, every crazy moment and every memory made this year special.
            </p>
            <p className="text-[#3d1628]">
              Whatever 2027 brings, I hope it brings you happiness, success, good health, and everything your heart wishes for.
            </p>
          </div>

          <div className="mt-10 flex justify-center">
            <MagneticButton
              onClick={handleOpenWish}
              variant="gold"
              className="px-8 sm:px-9 py-4 text-sm sm:text-[0.95rem] tracking-[0.06em]"
            >
              <Mail className="h-4 w-4 text-white" />
              <span>OPEN YOUR SPECIAL WISH</span>
              <span aria-hidden="true">💌</span>
            </MagneticButton>
          </div>
        </motion.div>
      </div>

      {/* 3D Unfolding White & Blush-Pink Liquid Glass Envelope Modal */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
            style={{ backgroundColor: 'rgba(61, 22, 40, 0.42)' }}
            onClick={handleClose}
            role="dialog"
            aria-modal="true"
            aria-label="Special New Year 2027 Wish Envelope"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 18 }}
              transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-lg perspective-1400"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close button */}
              <button
                type="button"
                aria-label="Close wish envelope"
                onClick={handleClose}
                className="absolute -top-12 right-0 inline-flex items-center gap-1.5 rounded-full border border-[#e15b8c]/35 bg-white/90 px-3.5 py-1.5 text-xs text-[#3d1628] hover:bg-white transition-colors cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
                <span>Close</span>
              </button>

              {/* 3D Envelope Stage */}
              <div className="relative h-[430px] sm:h-[450px] w-full flex items-end justify-center pt-16 preserve-3d">
                {/* Back inner envelope plate */}
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-[255px] sm:h-[270px] rounded-2xl border border-[#e15b8c]/35"
                  style={{
                    background:
                      'linear-gradient(160deg, rgba(255, 226, 237, 0.98) 0%, rgba(250, 198, 219, 0.98) 100%)',
                    boxShadow: '0 30px 90px rgba(130, 32, 72, 0.32)',
                  }}
                />

                {/* Sliding White Crystal Letter Card */}
                <motion.div
                  initial={false}
                  animate={{
                    y: unfolded ? -118 : 8,
                    scale: unfolded ? 1 : 0.92,
                    opacity: unfolded ? 1 : 0.78,
                  }}
                  transition={{
                    duration: 0.95,
                    delay: unfolded ? 0.25 : 0,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="relative z-20 w-[90%] rounded-2xl p-6 sm:p-8 text-center border border-[#e15b8c]/40"
                  style={{
                    background:
                      'linear-gradient(160deg, #ffffff 0%, #fff4f8 100%)',
                    boxShadow:
                      'inset 0 1px 0 rgba(255,255,255,1), 0 24px 60px rgba(160, 44, 92, 0.24)',
                  }}
                >
                  <div className="flex items-center justify-center gap-2 text-xs tracking-[0.22em] text-[#c9467b] mb-3">
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>A Note For You</span>
                    <Sparkles className="h-3.5 w-3.5" />
                  </div>

                  <h3 className="font-display text-2xl sm:text-[1.9rem] font-semibold tracking-tight text-gradient-champagne mb-4">
                    Happy New Year 2027!
                  </h3>

                  <p className="font-editorial italic text-xl sm:text-[1.32rem] leading-relaxed text-[#3d1628]">
                    “New year, new beginnings, new dreams, but the same amazing friendship. Let’s make 2027 unforgettable!”
                  </p>

                  <div className="mt-6 pt-5 border-t border-[#e15b8c]/18 flex flex-wrap items-center justify-center gap-3">
                    <button
                      type="button"
                      onClick={handleSendWish}
                      className="inline-flex items-center gap-2 rounded-full border border-[#c9467b]/55 bg-[#e15b8c] px-4 py-2 text-xs font-medium text-white hover:bg-[#c9467b] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <Heart className="h-3.5 w-3.5 text-white" />
                      <span>{wishSent ? 'Salute Sent ✨' : 'Send a Sparkle Back'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleReplay}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#e15b8c]/28 bg-white px-3.5 py-2 text-xs text-[#6e3e54] hover:text-[#3d1628] hover:border-[#e15b8c]/55 transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <RotateCcw className="h-3 w-3" />
                      <span>Replay</span>
                    </button>
                  </div>
                </motion.div>

                {/* Envelope Front Pocket (blush pink silk facets) */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 z-30 h-[180px] sm:h-[192px] rounded-b-2xl overflow-hidden"
                >
                  <svg viewBox="0 0 500 200" preserveAspectRatio="none" className="h-full w-full">
                    <defs>
                      <linearGradient id="envLeft" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="rgba(255, 224, 236, 0.98)" />
                        <stop offset="100%" stopColor="rgba(244, 179, 204, 0.98)" />
                      </linearGradient>
                      <linearGradient id="envRight" x1="100%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="rgba(255, 232, 241, 0.98)" />
                        <stop offset="100%" stopColor="rgba(244, 172, 200, 0.98)" />
                      </linearGradient>
                      <linearGradient id="envBottom" x1="0%" y1="100%" x2="0%" y2="0%">
                        <stop offset="0%" stopColor="rgba(247, 196, 217, 0.99)" />
                        <stop offset="100%" stopColor="rgba(255, 236, 244, 0.98)" />
                      </linearGradient>
                    </defs>
                    <polygon points="0,0 250,115 0,200" fill="url(#envLeft)" stroke="rgba(201,70,123,0.24)" strokeWidth="1" />
                    <polygon points="500,0 250,115 500,200" fill="url(#envRight)" stroke="rgba(201,70,123,0.24)" strokeWidth="1" />
                    <polygon points="0,200 250,96 500,200" fill="url(#envBottom)" stroke="rgba(201,70,123,0.34)" strokeWidth="1.2" />
                  </svg>
                </div>

                {/* 3D Animated Top Envelope Flap */}
                <motion.div
                  aria-hidden="true"
                  initial={false}
                  animate={{
                    rotateX: unfolded ? 172 : 0,
                  }}
                  transition={{
                    duration: 0.72,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  style={{
                    transformOrigin: 'top center',
                    transformStyle: 'preserve-3d',
                    zIndex: unfolded ? 10 : 40,
                  }}
                  className="pointer-events-none absolute inset-x-0 bottom-[115px] sm:bottom-[124px] h-[140px] sm:h-[146px]"
                >
                  <svg viewBox="0 0 500 150" preserveAspectRatio="none" className="h-full w-full drop-shadow-xl">
                    <defs>
                      <linearGradient id="envFlap" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="rgba(255, 240, 246, 0.99)" />
                        <stop offset="100%" stopColor="rgba(244, 179, 204, 0.98)" />
                      </linearGradient>
                    </defs>
                    <polygon
                      points="0,0 500,0 250,142"
                      fill="url(#envFlap)"
                      stroke="rgba(201, 70, 123, 0.4)"
                      strokeWidth="1.5"
                    />
                  </svg>
                  {/* Rose-pink seal emblem */}
                  {!unfolded && (
                    <div
                      className="absolute left-1/2 bottom-2 -translate-x-1/2 h-11 w-11 rounded-full flex items-center justify-center border border-white/80"
                      style={{
                        background: 'radial-gradient(circle at 35% 30%, #ff9ec2 0%, #e15b8c 65%, #a8285c 100%)',
                        boxShadow: '0 6px 18px rgba(168,40,92,0.38)',
                      }}
                    >
                      <span className="font-display text-[11px] font-bold text-white">27</span>
                    </div>
                  )}
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
