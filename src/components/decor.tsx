import { useMemo } from 'react';
import { useReveal } from '@/hooks/useReveal';
import type { ReactNode } from 'react';
import type { RevealDirection } from '@/hooks/useReveal';

export function GoldDivider({ className = '' }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-3 ${className}`}>
      <span className="ornate-divider w-16 sm:w-28" />
      <svg width="26" height="26" viewBox="0 0 24 24" fill="#c99a2e" aria-hidden>
        <path d="M12 2l2.4 6.2L21 9.3l-4.9 4.4 1.4 6.3L12 16.8 6.5 20l1.4-6.3L3 9.3l6.6-1.1z" />
      </svg>
      <span className="ornate-divider w-16 sm:w-28" />
    </div>
  );
}

export type SectionId =
  | 'cover'
  | 'titli'
  | 'soumyo'
  | 'gatachhora'
  | 'duibari'
  | 'onushthan'
  | 'nibedon'
  | 'dinkhon'
  | 'ashben';

export function Section({
  id,
  children,
  className = '',
}: {
  id: SectionId;
  children: ReactNode;
  className?: string;
}) {
  const { ref, visible } = useReveal<HTMLElement>(0.01, 'up');
  return (
    <section
      ref={ref}
      id={id}
      className={`section-page relative min-h-[100svh] overflow-hidden scroll-mt-14 md:min-h-[100vh] ${visible ? 'section-visible' : ''} ${className}`}
    >
      {children}
    </section>
  );
}

export function Reveal({
  children,
  className = '',
  delay = 0,
  direction = 'up',
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: RevealDirection;
}) {
  const { ref, cls } = useReveal<HTMLDivElement>(0.15, direction);
  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`${cls} ${className}`}
    >
      {children}
    </div>
  );
}

export function LetterReveal({
  text,
  className = '',
  step = 60,
  delay = 0,
}: {
  text: string;
  className?: string;
  step?: number;
  delay?: number;
}) {
  const { ref, visible } = useReveal<HTMLSpanElement>(0.3);
  const letters = useMemo(() => Array.from(text), [text]);
  return (
    <span ref={ref} className={`letter-reveal ${visible ? 'is-visible' : ''} ${className}`} aria-label={text}>
      {letters.map((ch, i) => (
        <span
          key={i}
          className="ltr"
          aria-hidden
          style={{ transitionDelay: `${delay + i * step}ms` }}
        >
          {ch === ' ' ? '\u00A0' : ch}
        </span>
      ))}
    </span>
  );
}

interface Petal {
  left: number;
  delay: number;
  duration: number;
  size: number;
  drift: number;
}

export function FloatingPetals({ count = 14 }: { count?: number }) {
  const petals = useMemo<Petal[]>(
    () =>
      Array.from({ length: count }, (_, i) => ({
        left: (i * 100) / count + Math.random() * 6,
        delay: -Math.random() * 18,
        duration: 12 + Math.random() * 10,
        size: 8 + Math.random() * 8,
        drift: Math.random() * 8,
      })),
    [count],
  );
  const colors = ['#e8a13d', '#c9622f', '#dfb64a', '#b13c3c'];
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {petals.map((p, i) => (
        <span
          key={i}
          className="absolute rounded-[50%_0_50%_50%] animate-petal-fall"
          style={{
            left: `${p.left}%`,
            top: '-6%',
            width: p.size,
            height: p.size * 0.8,
            background: colors[i % colors.length],
            opacity: 0.8,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.duration}s`,
            marginLeft: p.drift,
          }}
        />
      ))}
    </div>
  );
}

export function GlowParticles({ count = 16 }: { count?: number }) {
  const dots = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        left: (i * 100) / count + Math.random() * 5,
        bottom: Math.random() * 10,
        delay: -Math.random() * 12,
        duration: 9 + Math.random() * 8,
        size: 3 + Math.random() * 4,
      })),
    [count],
  );
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {dots.map((d, i) => (
        <span
          key={i}
          className="absolute rounded-full animate-glow-rise"
          style={{
            left: `${d.left}%`,
            bottom: `${d.bottom}%`,
            width: d.size,
            height: d.size,
            background: 'radial-gradient(circle, #f5e3a8, rgba(223,182,74,0))',
            boxShadow: '0 0 8px 2px rgba(236,207,116,.7)',
            animationDelay: `${d.delay}s`,
            animationDuration: `${d.duration}s`,
          }}
        />
      ))}
    </div>
  );
}

export function CornerOrnaments() {
  const c = 'pointer-events-none absolute w-14 sm:w-20 text-[#c99a2e]';
  return (
    <>
      <svg className={`${c} top-3 left-3`} viewBox="0 0 60 60" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
        <path d="M2 22V2h20M2 34V2h32" opacity=".8" />
        <circle cx="10" cy="10" r="3" fill="currentColor" stroke="none" />
      </svg>
      <svg className={`${c} top-3 right-3 rotate-90`} viewBox="0 0 60 60" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
        <path d="M2 22V2h20M2 34V2h32" opacity=".8" />
        <circle cx="10" cy="10" r="3" fill="currentColor" stroke="none" />
      </svg>
      <svg className={`${c} bottom-3 left-3 -rotate-90`} viewBox="0 0 60 60" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
        <path d="M2 22V2h20M2 34V2h32" opacity=".8" />
        <circle cx="10" cy="10" r="3" fill="currentColor" stroke="none" />
      </svg>
      <svg className={`${c} bottom-3 right-3 rotate-180`} viewBox="0 0 60 60" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
        <path d="M2 22V2h20M2 34V2h32" opacity=".8" />
        <circle cx="10" cy="10" r="3" fill="currentColor" stroke="none" />
      </svg>
    </>
  );
}

export function MangoLeafToran({ count = 18 }: { count?: number }) {
  const leaves = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        left: (i * 100) / count,
        len: 22 + ((i * 13) % 18),
        rotate: -12 + ((i * 17) % 24),
        delay: (i % 5) * 0.4,
        drop: i * 45,
      })),
    [count],
  );
  const { ref, visible } = useReveal<HTMLDivElement>(0.2);
  return (
    <div className="pointer-events-none absolute top-0 left-0 right-0 z-10 flex justify-between px-2" aria-hidden>
      {leaves.map((l, i) => (
        <div
          key={i}
          ref={i === 0 ? ref : undefined}
          className={`drop-in origin-top animate-sway ${visible ? 'is-visible' : ''}`}
          style={{
            animationDelay: `${l.delay}s`,
            transform: `rotate(${l.rotate}deg)`,
            transitionDelay: `${l.drop}ms`,
          }}
        >
          <svg width="14" height={l.len + 14} viewBox={`0 0 14 ${l.len + 14}`} aria-hidden>
            <line x1="7" y1="0" x2="7" y2="10" stroke="#a97c1f" strokeWidth="1" />
            <path
              d={`M7 10 C 12 ${10 + l.len / 3}, 12 ${10 + l.len}, 7 ${10 + l.len} C 2 ${10 + l.len}, 2 ${10 + l.len / 3}, 7 10 Z`}
              fill={i % 3 === 0 ? '#4d7c3a' : i % 3 === 1 ? '#6b9c3e' : '#3f6b2f'}
            />
            {i % 4 === 0 && <circle cx="7" cy={12 + l.len} r="2.4" fill="#e8862e" />}
          </svg>
        </div>
      ))}
    </div>
  );
}

export function MarigoldString({ side = 'left' }: { side?: 'left' | 'right' }) {
  const blooms = useMemo(
    () =>
      Array.from({ length: 10 }, (_, i) => ({
        top: 6 + i * 10,
        size: 26 + ((i * 7) % 14),
        color: i % 2 ? '#e8862e' : '#f0a63a',
        delay: i * 0.3,
      })),
    [],
  );
  return (
    <div
      className={`pointer-events-none absolute top-0 bottom-0 w-8 ${side === 'left' ? 'left-2 sm:left-6' : 'right-2 sm:right-6'} hidden sm:block`}
      aria-hidden
    >
      {blooms.map((b, i) => (
        <div
          key={i}
          className="absolute rounded-full animate-sway"
          style={{
            top: `${b.top}%`,
            left: side === 'left' ? 0 : 'auto',
            right: side === 'right' ? 0 : 'auto',
            width: b.size,
            height: b.size,
            background: `radial-gradient(circle at 35% 35%, #f7b95c, ${b.color} 55%, #c9622f)`,
            boxShadow: '0 2px 6px rgba(150,60,10,.35)',
            animationDelay: `${b.delay}s`,
          }}
        />
      ))}
    </div>
  );
}

function CurtainDrape() {
  return (
    <>
      {[0, 1, 2, 3].map((i) => (
        <div
          key={i}
          className="absolute top-0 h-full w-2 bg-[#4a1616] opacity-40"
          style={{ left: `${i * 26}%`, filter: 'blur(2px)' }}
        />
      ))}
    </>
  );
}

export function RedCurtains() {
  const { ref, visible } = useReveal<HTMLDivElement>(0.25);
  return (
    <div ref={ref} className={`absolute inset-0 z-20 pointer-events-none ${visible ? 'curtains-open' : ''}`} aria-hidden>
      <div
        className="curtain-panel curtain-left absolute inset-y-0 left-0 w-10 sm:w-16 md:w-24"
        style={{
          background: 'linear-gradient(90deg,#671f1f,#962c2c 60%,rgba(150,44,44,0))',
          boxShadow: 'inset -8px 0 18px rgba(46,13,13,.5)',
        }}
      >
        <CurtainDrape />
      </div>
      <div
        className="curtain-panel curtain-right absolute inset-y-0 right-0 w-10 sm:w-16 md:w-24"
        style={{
          background: 'linear-gradient(270deg,#671f1f,#962c2c 60%,rgba(150,44,44,0))',
          boxShadow: 'inset 8px 0 18px rgba(46,13,13,.5)',
        }}
      >
        <CurtainDrape />
      </div>
    </div>
  );
}

export function GoldenDoors({ open, children }: { open: boolean; children: ReactNode }) {
  return (
    <div className={`doors-scene relative ${open ? 'doors-open' : ''}`}>
      {children}
      <div
        className="doors-glow pointer-events-none absolute inset-0 z-10"
        style={{
          background:
            'radial-gradient(ellipse at 50% 45%, rgba(245,227,168,.55), rgba(223,182,74,.18) 45%, transparent 75%)',
        }}
        aria-hidden
      />
      <div className="door-panel left absolute inset-y-0 left-0 z-20 w-1/2 overflow-hidden" aria-hidden={!open}>
        <DoorFace side="left" />
      </div>
      <div className="door-panel right absolute inset-y-0 right-0 z-20 w-1/2 overflow-hidden" aria-hidden={!open}>
        <DoorFace side="right" />
      </div>
    </div>
  );
}

function DoorFace({ side }: { side: 'left' | 'right' }) {
  const isLeft = side === 'left';
  return (
    <div
      className="relative h-full w-full"
      style={{
        background: 'linear-gradient(105deg, #1f5350 0%, #2a6a66 45%, #173c3a 100%)',
        boxShadow: isLeft ? 'inset -14px 0 24px rgba(0,0,0,.45)' : 'inset 14px 0 24px rgba(0,0,0,.45)',
      }}
    >
      <div className="absolute inset-3 border-2 border-[#c99a2e]/70 rounded-sm" />
      <div className="absolute inset-6 border border-[#dfb64a]/40 rounded-sm" />
      <svg className="absolute inset-0 h-full w-full opacity-30" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
        {isLeft ? (
          <path d="M0 30 H100 M0 50 H100 M0 70 H100" stroke="#eccf74" strokeWidth="0.6" fill="none" />
        ) : (
          <path d="M0 30 H100 M0 50 H100 M0 70 H100" stroke="#eccf74" strokeWidth="0.6" fill="none" />
        )}
      </svg>
      <div
        className="absolute top-1/2 -translate-y-1/2"
        style={isLeft ? { right: '10px' } : { left: '10px' }}
      >
        <svg width="20" height="52" viewBox="0 0 20 52" aria-hidden>
          <rect x="4" y="4" width="12" height="44" rx="6" fill="#dfb64a" stroke="#a97c1f" />
          <circle cx="10" cy="44" r="4.5" fill="#eccf74" stroke="#a97c1f" />
        </svg>
      </div>
    </div>
  );
}

export function DrawnBorder({ className = '' }: { className?: string }) {
  const { ref, visible } = useReveal<HTMLDivElement>(0.3);
  return (
    <div ref={ref} className={`draw-border pointer-events-none absolute inset-0 ${visible ? 'is-visible' : ''} ${className}`} aria-hidden>
      <svg className="h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none" fill="none">
        <rect x="1.5" y="1.5" width="97" height="97" stroke="#dfb64a" strokeWidth="0.7" style={{ ['--dash' as string]: 420 }} />
      </svg>
      <svg className="absolute inset-2 h-[calc(100%-16px)] w-[calc(100%-16px)]" viewBox="0 0 100 100" preserveAspectRatio="none" fill="none">
        <rect x="2" y="2" width="96" height="96" stroke="#c99a2e" strokeWidth="0.4" strokeDasharray="3 2" style={{ ['--dash' as string]: 420 }} />
      </svg>
    </div>
  );
}

export function ShimmerOverlay() {
  return <div className="shimmer-sweep rounded-inherit" aria-hidden />;
}
