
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

function ConchShell() {
  return (
    <svg className="w-12 sm:w-16 text-[#dfb64a]" viewBox="0 0 64 48" aria-hidden>
      <path
        d="M8 30 C10 12 30 4 44 12 C56 19 58 34 48 40 C40 45 26 44 18 40 C12 37 7 35 8 30z"
        fill="#eccf74"
        stroke="#c99a2e"
        strokeWidth="1.5"
      />
      <path d="M14 30 C16 20 28 14 38 18" stroke="#c99a2e" strokeWidth="1.4" fill="none" />
      <path d="M18 34 C22 27 32 24 42 27" stroke="#c99a2e" strokeWidth="1.2" fill="none" />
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
            className={`mt-6 flex items-center justify-center ${
              trays.visible ? 'is-visible' : ''
            }`}
          >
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
          </div>

          <Reveal delay={300}>
            <div className="mt-8 flex items-center justify-center">
              <ConchShell />
            </div>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
