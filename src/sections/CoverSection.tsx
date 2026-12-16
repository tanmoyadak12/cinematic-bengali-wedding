
import { useMemo } from 'react';
import { coverConfig } from '@/data/weddingData';
import { useReveal } from '@/hooks/useReveal';
import { resolvePhoto } from '@/config/images';
import {
  Section,
  MangoLeafToran,
  MarigoldString,
  CornerOrnaments,
  GoldDivider,
  Reveal,
  GlowParticles,
} from '@/components/decor';

function WeddingTray({ side, visible }: { side: 'left' | 'right'; visible: boolean }) {
  const flip = side === 'right' ? ({ transform: 'scaleX(-1)' } as const) : undefined;

  return (
    <div
      className={`tray-enter-${side} ${visible ? 'is-visible' : ''}`}
      style={{ transitionDelay: '700ms' }}
    >
      <svg className="w-20 sm:w-28 md:w-36 text-[#a97c1f]" viewBox="0 0 200 150" style={flip} aria-hidden>
        <ellipse cx="100" cy="118" rx="78" ry="14" fill="#c99a2e" opacity=".25" />
        <ellipse cx="100" cy="112" rx="74" ry="13" fill="#dfb64a" />
        <ellipse cx="100" cy="109" rx="74" ry="13" fill="#eccf74" />
        <ellipse cx="100" cy="96" rx="30" ry="20" fill="#b13c3c" />
        <path d="M85 88 q15 -34 30 0 q-15 8 -30 0z" fill="#962c2c" />
        <circle cx="78" cy="96" r="7" fill="#e8862e" />
        <circle cx="122" cy="96" r="7" fill="#e8862e" />
        <path d="M60 100 q10 -14 20 -2" stroke="#3f6b2f" strokeWidth="3" fill="none" />
        <path d="M120 100 q10 -14 20 -2" stroke="#3f6b2f" strokeWidth="3" fill="none" />
        <rect x="92" y="60" width="16" height="26" rx="3" fill="#c99a2e" />
        <ellipse cx="100" cy="58" rx="12" ry="6" fill="#f5e3a8" />
      </svg>
    </div>
  );
}

function ConchShell() {
  return (
    <svg className="w-12 sm:w-16 text-[#dfb64a]" viewBox="0 0 64 48" aria-hidden>
      <path d="M8 30 C10 12 30 4 44 12 C56 19 58 34 48 40 C40 45 26 44 18 40 C12 37 7 35 8 30z" fill="#eccf74" stroke="#c99a2e" strokeWidth="1.5" />
      <path d="M14 30 C16 20 28 14 38 18" stroke="#c99a2e" strokeWidth="1.4" fill="none" />
      <path d="M18 34 C22 27 32 24 42 27" stroke="#c99a2e" strokeWidth="1.2" fill="none" />
    </svg>
  );
}

function Kalash({ side }: { side: 'left' | 'right' }) {
  return (
    <svg
      className={`w-16 sm:w-20 ${side === 'right' ? '-scale-x-100' : ''}`}
      viewBox="0 0 100 140"
      aria-hidden
    >
      <defs>
        <linearGradient id={`pot-${side}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#e7a06a" />
          <stop offset=".45" stopColor="#a84932" />
          <stop offset="1" stopColor="#713024" />
        </linearGradient>
        <linearGradient id={`gold-${side}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f6dc83" />
          <stop offset="1" stopColor="#b88622" />
        </linearGradient>
      </defs>

      {/* Mango leaves */}
      <g fill="#386b36" stroke="#28552c" strokeWidth="1">
        <path d="M48 48 C25 36 15 18 12 7 C34 13 45 28 48 48Z" />
        <path d="M49 47 C34 25 35 10 39 3 C53 19 54 33 49 47Z" />
        <path d="M52 47 C55 22 68 8 80 5 C77 27 65 42 52 47Z" />
        <path d="M53 48 C73 29 87 29 96 32 C83 47 67 52 53 48Z" />
      </g>

      {/* Coconut */}
      <path d="M39 31 Q50 18 62 31 L65 48 Q50 55 36 48Z" fill="#87512c" />
      <path d="M42 33 Q50 25 59 33" stroke="#d8a45a" strokeWidth="2" fill="none" />

      {/* Sacred red thread */}
      <path d="M30 54 Q50 61 70 54" stroke="#a52d2d" strokeWidth="3" fill="none" />

      {/* Pot neck and rim */}
      <path d="M38 54 L62 54 L66 68 L34 68Z" fill={`url(#gold-${side})`} />
      <ellipse cx="50" cy="55" rx="17" ry="5" fill="#f1d27a" stroke="#b88622" />

      {/* Main earthen pot */}
      <path
        d="M35 68 C20 78 20 96 27 116 C32 130 68 130 73 116 C80 96 80 78 65 68Z"
        fill={`url(#pot-${side})`}
        stroke="#743323"
        strokeWidth="1.5"
      />

      {/* Pot shine */}
      <path d="M34 79 Q27 97 36 115" stroke="#f2bd8e" strokeWidth="4" opacity=".55" fill="none" />
      <path d="M30 118 Q50 128 70 118" stroke="#5e291e" strokeWidth="2" fill="none" />

      {/* Decorative golden band */}
      <path d="M29 78 Q50 86 71 78" stroke="#e5bf5c" strokeWidth="3" fill="none" />
      <circle cx="50" cy="81" r="3" fill="#f5df98" />
    </svg>
  );
}

function Emblem() {
  const { ref, visible } = useReveal<HTMLDivElement>(0.3, 'scale');

  return (
    <div
      ref={ref}
      className={`relative mx-auto h-64 w-64 sm:h-80 sm:w-80 ${
        visible ? 'reveal-scale is-visible' : 'reveal-scale'
      }`}
    >
      <div className="absolute inset-0 rounded-full border-4 border-[#dfb64a] shadow-ornate" />
      <div className="absolute inset-3 rounded-full border border-[#c99a2e]/60" />
      <div className="absolute inset-6 rounded-full border-2 border-dotted border-[#dfb64a]/70 animate-slow-spin" />

      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 200 200" aria-hidden>
        <circle cx="100" cy="30" r="4" fill="#c99a2e" />
        <circle cx="100" cy="170" r="4" fill="#c99a2e" />
        <circle cx="30" cy="100" r="4" fill="#c99a2e" />
        <circle cx="170" cy="100" r="4" fill="#c99a2e" />
        <path d="M100 55 l14 28 -28 0z" fill="#dfb64a" opacity=".7" />
        <path d="M100 145 l14 -28 -28 0z" fill="#dfb64a" opacity=".7" />
      </svg>

      <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-full" aria-hidden>
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <span
            key={i}
            className="absolute rounded-full animate-glow-rise"
            style={{
              left: `${12 + i * 14}%`,
              bottom: '5%',
              width: 4 + (i % 3) * 2,
              height: 4 + (i % 3) * 2,
              background: 'radial-gradient(circle, #f5e3a8, rgba(223,182,74,0))',
              boxShadow: '0 0 8px 2px rgba(236,207,116,.8)',
              animationDelay: `${i * 1.6}s`,
              animationDuration: `${8 + i * 1.2}s`,
            }}
          />
        ))}
      </div>

      <div className="absolute inset-0 flex items-center justify-center px-5 text-center">
        <span className="gold-text font-bengali text-3xl font-bold leading-relaxed sm:text-4xl">
          শুভ বিবাহ
        </span>
      </div>
    </div>
  );
}

export default function CoverSection() {
  const names = useMemo(() => ['তিতলি', 'সৌম্য'], []);
  const trays = useReveal<HTMLDivElement>(0.2);

  const backgroundPhoto = resolvePhoto('nibedon');

  const dateLine = useMemo(
    () =>
      new Date(coverConfig.weddingDateIso).toLocaleDateString('bn-BD', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      }),
    [],
  );

  return (
    <Section id="cover" className="relative min-h-screen bg-ivory-50 py-14">
      <div
        className="pointer-events-none absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `linear-gradient(rgba(253,249,239,0.22), rgba(253,249,239,0.30)), url("${backgroundPhoto}")`,
        }}
        aria-hidden
      />

      <div className="relative z-10">
        <MangoLeafToran />
        <MarigoldString side="left" />
        <MarigoldString side="right" />
        <GlowParticles count={12} />

        <div className="mx-auto max-w-3xl px-6 pb-6">
          <CornerOrnaments />

          <Reveal delay={120}>
            <Emblem />
          </Reveal>

          <div
            ref={trays.ref}
            className={`mt-6 flex items-center justify-center gap-3 sm:gap-4 ${
              trays.visible ? 'is-visible' : ''
            }`}
          >
            <WeddingTray side="left" visible={trays.visible} />

            <div className="text-center">
              <p
                className="font-bengali text-2xl font-semibold text-[#7c2424] opacity-0 sm:text-3xl"
                style={
                  trays.visible
                    ? { animation: 'fade-up .9s ease-out .9s both' }
                    : undefined
                }
              >
                {names[0]} <span className="gold-text">&amp;</span> {names[1]}
              </p>

              <GoldDivider className="my-3" />

              <p
                className="text-sm font-medium text-[#962c2c] opacity-0 sm:text-base"
                style={
                  trays.visible
                    ? { animation: 'fade-up .9s ease-out 1.15s both' }
                    : undefined
                }
              >
                {dateLine}
              </p>
            </div>

            <WeddingTray side="right" visible={trays.visible} />
          </div>

          <Reveal delay={300}>
            <div className="mt-8 flex items-end justify-center gap-6">
              <Kalash side="left" />

              <div className="flex flex-col items-center gap-2">
                <span className="h-6 w-px bg-[#dfb64a]" />
                <ConchShell />
                <span className="h-6 w-px bg-[#dfb64a]" />
              </div>

              <Kalash side="right" />
            </div>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
