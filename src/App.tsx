import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { UniverseScene } from './three/UniverseScene';
import { FireworksCanvas, type FireworksHandle } from './components/FireworksCanvas';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { GoodbyeSection } from './components/GoodbyeSection';
import { Welcome2027Section } from './components/Welcome2027Section';
import { FriendshipSection } from './components/FriendshipSection';
import { CountdownSection } from './components/CountdownSection';
import { FinalSection } from './components/FinalSection';
import { MusicDock } from './components/MusicDock';
import { CustomCursor } from './components/CustomCursor';
import { celebrationAudio } from './audio/celebrationAudio';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const scrollProgressRef = useRef(0);
  const burstSignalRef = useRef(0);
  const fireworksRef = useRef<FireworksHandle | null>(null);
  const [transitionActive, setTransitionActive] = useState(false);
  const [ambientFireworks, setAmbientFireworks] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const showToast = useCallback((message: string) => {
    setToast(message);
    window.setTimeout(() => {
      setToast((prev) => (prev === message ? null : prev));
    }, 3000);
  }, []);

  // Sync scroll progress smoothly into the 3D WebGL scene and enable ambient fireworks in 2027 section
  useEffect(() => {
    const updateScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      scrollProgressRef.current = docHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / docHeight)) : 0;
    };

    window.addEventListener('scroll', updateScroll, { passive: true });
    updateScroll();

    const trigger = ScrollTrigger.create({
      trigger: '#welcome-2027',
      start: 'top 75%',
      end: 'bottom 20%',
      onEnter: () => setAmbientFireworks(true),
      onLeave: () => setAmbientFireworks(false),
      onEnterBack: () => setAmbientFireworks(true),
      onLeaveBack: () => setAmbientFireworks(false),
    });

    // Subtle interactive sky firework whenever clicking open midnight space
    const onCanvasSpaceClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest('button, a, input, [role="dialog"]')) return;
      fireworksRef.current?.burstAt(e.clientX, e.clientY);
    };
    window.addEventListener('click', onCanvasSpaceClick);

    return () => {
      window.removeEventListener('scroll', updateScroll);
      window.removeEventListener('click', onCanvasSpaceClick);
      trigger.kill();
    };
  }, []);

  const handleEnterCelebration = useCallback(() => {
    burstSignalRef.current += 1;
    setTransitionActive(true);
    celebrationAudio.playChime();
    fireworksRef.current?.launchSalute(5);

    window.setTimeout(() => {
      const el = document.getElementById('memories');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 260);

    window.setTimeout(() => {
      setTransitionActive(false);
    }, 950);
  }, []);

  const handleCelebrateSalute = useCallback(() => {
    burstSignalRef.current += 1;
    celebrationAudio.playChime();
    fireworksRef.current?.launchSalute(6);
    fireworksRef.current?.triggerConfettiRain(85);
    showToast('Cheers to an unforgettable 2027');
  }, [showToast]);

  const handleMidnightReached = useCallback(() => {
    burstSignalRef.current += 1;
    celebrationAudio.playChime();
    fireworksRef.current?.launchSalute(8);
    fireworksRef.current?.triggerConfettiRain(140);
  }, []);

  const handleCardSparkle = useCallback((colorHex: string) => {
    fireworksRef.current?.burstAt(
      window.innerWidth * (0.28 + Math.random() * 0.44),
      window.innerHeight * (0.22 + Math.random() * 0.3),
      colorHex
    );
  }, []);

  const handleEnvelopeOpen = useCallback(() => {
    fireworksRef.current?.launchSalute(3);
  }, []);

  const handleSendWish = useCallback(() => {
    fireworksRef.current?.launchSalute(5);
    fireworksRef.current?.triggerConfettiRain(70);
    showToast('Golden wish sent across 2027');
  }, [showToast]);

  const handleReplay = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    burstSignalRef.current += 1;
    fireworksRef.current?.launchSalute(4);
  }, []);

  return (
    <div className="relative min-h-screen w-full bg-[#fff5f8] text-[#3d1628] overflow-x-hidden">
      {/* Persistent 3D Pearl-White & Pink Liquid Glass Universe */}
      <UniverseScene
        scrollProgressRef={scrollProgressRef}
        burstSignalRef={burstSignalRef}
      />

      {/* Interactive Fireworks & Confetti Overlay */}
      <FireworksCanvas ref={fireworksRef} ambientMode={ambientFireworks} />

      {/* Subtle Custom Magnetic Cursor */}
      <CustomCursor />

      {/* Cinematic Glass Ripple Transition Flash */}
      <AnimatePresence>
        {transitionActive && (
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0, scale: 0.65 }}
            animate={{ opacity: [0, 0.55, 0], scale: [0.65, 1.35, 1.9] }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-none fixed inset-0 z-50 flex items-center justify-center"
          >
            <div
              className="h-[65vmax] w-[65vmax] rounded-full border border-[#e15b8c]/55"
              style={{
                background:
                  'radial-gradient(circle, rgba(255,255,255,0.5) 0%, rgba(244,167,194,0.34) 35%, rgba(225,91,140,0.16) 58%, transparent 74%)',
              }}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Top Navigation Bar */}
      <Navbar onCelebrate={handleCelebrateSalute} />

      {/* Main Vertical Celebration Journey */}
      <main className="relative z-10 w-full">
        <HeroSection onEnterCelebration={handleEnterCelebration} />
        <GoodbyeSection onCardSparkle={handleCardSparkle} />
        <Welcome2027Section onLaunchFireworks={handleCelebrateSalute} />
        <FriendshipSection
          onEnvelopeOpen={handleEnvelopeOpen}
          onSendWish={handleSendWish}
        />
        <CountdownSection onMidnightReached={handleMidnightReached} />
        <FinalSection onReplay={handleReplay} onSparkle={handleCelebrateSalute} />
      </main>

      {/* Optional Collapsible Glass Audio & Fireworks Dock */}
      <MusicDock onQuickFirework={() => fireworksRef.current?.launchSalute(4)} />

      {/* Subtle Floating Confirmation Toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3 }}
            className="fixed top-20 left-1/2 -translate-x-1/2 z-50 liquid-glass-gold rounded-full px-5 py-2 text-xs sm:text-sm font-medium text-[#3d1628] whitespace-nowrap pointer-events-none"
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
