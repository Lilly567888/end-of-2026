import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';
import { celebrationAudio } from '../audio/celebrationAudio';

export interface FireworksHandle {
  burstAt: (x: number, y: number, colorHex?: string) => void;
  launchSalute: (count?: number) => void;
  triggerConfettiRain: (count?: number) => void;
}

interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  color: string;
  gravity: number;
  drag: number;
  trail: Array<{ x: number; y: number }>;
}

interface ConfettiPiece {
  x: number;
  y: number;
  vx: number;
  vy: number;
  w: number;
  h: number;
  angle: number;
  vAngle: number;
  color: string;
  life: number;
  maxLife: number;
}

const COLORS = ['#E15B8C', '#C9467B', '#F48FB1', '#FF6BA2', '#F8BBD0'];

interface FireworksCanvasProps {
  ambientMode: boolean;
}

export const FireworksCanvas = forwardRef<FireworksHandle, FireworksCanvasProps>(
  ({ ambientMode }, ref) => {
    const canvasRef = useRef<HTMLCanvasElement | null>(null);
    const sparksRef = useRef<Spark[]>([]);
    const confettiRef = useRef<ConfettiPiece[]>([]);
    const ambientRef = useRef(ambientMode);
    ambientRef.current = ambientMode;

    const createBurst = (x: number, y: number, colorHex?: string, intensity = 1) => {
      const count = Math.floor(42 * intensity);
      const baseColor = colorHex ?? COLORS[Math.floor(Math.random() * COLORS.length)];
      const secondaryColor = COLORS[Math.floor(Math.random() * COLORS.length)];

      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.2;
        const speed = (1.8 + Math.random() * 4.6) * intensity;
        sparksRef.current.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 0,
          maxLife: 48 + Math.random() * 34,
          size: 1.5 + Math.random() * 2.4,
          color: i % 3 === 0 ? secondaryColor : baseColor,
          gravity: 0.048,
          drag: 0.968,
          trail: [{ x, y }],
        });
      }

      // Inner pearl-white flash sparks
      for (let i = 0; i < 12; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 0.6 + Math.random() * 1.8;
        sparksRef.current.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 0,
          maxLife: 24 + Math.random() * 16,
          size: 2.3,
          color: '#FFFFFF',
          gravity: 0.02,
          drag: 0.95,
          trail: [],
        });
      }

      celebrationAudio.playFireworkBurst();
    };

    const spawnConfetti = (count = 80) => {
      const w = window.innerWidth;
      for (let i = 0; i < count; i++) {
        confettiRef.current.push({
          x: Math.random() * w,
          y: -20 - Math.random() * 240,
          vx: (Math.random() - 0.5) * 2.4,
          vy: 1.8 + Math.random() * 3.1,
          w: 6 + Math.random() * 7,
          h: 3 + Math.random() * 4,
          angle: Math.random() * Math.PI * 2,
          vAngle: (Math.random() - 0.5) * 0.16,
          color: i % 4 === 0 ? '#FFFFFF' : COLORS[i % COLORS.length],
          life: 0,
          maxLife: 210 + Math.random() * 140,
        });
      }
    };

    useImperativeHandle(ref, () => ({
      burstAt: (x: number, y: number, colorHex?: string) => {
        createBurst(x, y, colorHex, 1.05);
      },
      launchSalute: (count = 5) => {
        const w = window.innerWidth;
        const h = window.innerHeight;
        for (let i = 0; i < count; i++) {
          window.setTimeout(() => {
            const x = w * (0.14 + Math.random() * 0.72);
            const y = h * (0.14 + Math.random() * 0.44);
            createBurst(x, y, COLORS[i % COLORS.length], 1.15);
          }, i * 240);
        }
      },
      triggerConfettiRain: (count = 110) => {
        spawnConfetti(count);
      },
    }));

    useEffect(() => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const prefersReducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
      if (prefersReducedMotion) return;

      const resize = () => {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = window.innerWidth * dpr;
        canvas.height = window.innerHeight * dpr;
        canvas.style.width = `${window.innerWidth}px`;
        canvas.style.height = `${window.innerHeight}px`;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      };
      resize();
      window.addEventListener('resize', resize);

      let ambientTimer = 0;
      let frameId = 0;
      let lastTime = performance.now();

      const animate = (now: number) => {
        const dtScale = Math.min(2, (now - lastTime) / 16.667);
        lastTime = now;

        const w = window.innerWidth;
        const h = window.innerHeight;
        ctx.clearRect(0, 0, w, h);

        if (ambientRef.current) {
          ambientTimer += dtScale;
          if (ambientTimer > 95) {
            ambientTimer = 0;
            createBurst(
              w * (0.15 + Math.random() * 0.7),
              h * (0.12 + Math.random() * 0.36),
              undefined,
              0.85
            );
          }
        }

        // Update and draw sparks with luminous rose trails
        const sparks = sparksRef.current;
        if (sparks.length > 0) {
          ctx.save();
          ctx.globalCompositeOperation = 'source-over';
          for (let i = sparks.length - 1; i >= 0; i--) {
            const s = sparks[i];
            s.life += dtScale;
            if (s.life >= s.maxLife) {
              sparks.splice(i, 1);
              continue;
            }
            s.vx *= Math.pow(s.drag, dtScale);
            s.vy = s.vy * Math.pow(s.drag, dtScale) + s.gravity * dtScale;
            s.x += s.vx * dtScale;
            s.y += s.vy * dtScale;

            if (s.trail.length > 0) {
              s.trail.push({ x: s.x, y: s.y });
              if (s.trail.length > 5) s.trail.shift();
            }

            const alpha = Math.max(0, 1 - s.life / s.maxLife);

            if (s.trail.length > 1) {
              ctx.beginPath();
              ctx.moveTo(s.trail[0].x, s.trail[0].y);
              for (let t = 1; t < s.trail.length; t++) {
                ctx.lineTo(s.trail[t].x, s.trail[t].y);
              }
              ctx.strokeStyle = s.color;
              ctx.globalAlpha = alpha * 0.5;
              ctx.lineWidth = s.size * 0.85;
              ctx.stroke();
            }

            ctx.beginPath();
            ctx.arc(s.x, s.y, s.size * (0.45 + alpha * 0.7), 0, Math.PI * 2);
            ctx.fillStyle = s.color;
            ctx.globalAlpha = alpha * 0.92;
            ctx.fill();
          }
          ctx.restore();
        }

        // Update and draw celebratory confetti ribbons
        const confetti = confettiRef.current;
        if (confetti.length > 0) {
          ctx.save();
          for (let i = confetti.length - 1; i >= 0; i--) {
            const c = confetti[i];
            c.life += dtScale;
            if (c.life >= c.maxLife || c.y > h + 40) {
              confetti.splice(i, 1);
              continue;
            }
            c.x += (c.vx + Math.sin(c.life * 0.08) * 0.8) * dtScale;
            c.y += c.vy * dtScale;
            c.angle += c.vAngle * dtScale;
            const alpha = Math.min(1, (c.maxLife - c.life) / 40);

            ctx.save();
            ctx.translate(c.x, c.y);
            ctx.rotate(c.angle);
            ctx.scale(1, Math.cos(c.angle * 1.4));
            ctx.globalAlpha = alpha * 0.92;
            ctx.fillStyle = c.color;
            ctx.fillRect(-c.w / 2, -c.h / 2, c.w, c.h);
            ctx.restore();
          }
          ctx.restore();
        }

        frameId = requestAnimationFrame(animate);
      };

      frameId = requestAnimationFrame(animate);

      return () => {
        cancelAnimationFrame(frameId);
        window.removeEventListener('resize', resize);
      };
    }, []);

    return (
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="fixed inset-0 z-[5] pointer-events-none"
      />
    );
  }
);

FireworksCanvas.displayName = 'FireworksCanvas';
