import { useEffect, useState } from 'react';
import { useReveal } from '@/hooks/useReveal';
import { finaleConfig, finaleBackground } from '@/data/weddingData';
import { Section, GlowParticles, FloatingPetals, Reveal } from '@/components/decor';
import type { SectionId } from '@/types/wedding';

function useParallax(speed = 0.06) {
  const [offset, setOffset] = useState(0);
  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      raf = window.requestAnimationFrame(() => {
        const el = document.getElementById('ashben');
        if (!el) return;
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
          setOffset(rect.top * speed);
        }
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.cancelAnimationFrame(raf);
    };
  }, [speed]);
  return offset;
}

export default function AshbenSection({ onNavigate }: { onNavigate: (id: SectionId) => void }) {
  const { ref, visible } = useReveal<HTMLDivElement>(0.2);
  const parallax = useParallax();

  return (
    <Section id="ashben" className="min-h-[110vh]">
      <div ref={ref} className="absolute inset-0">
        <img
          src={finaleBackground}
          alt=""
          aria-hidden
          className={`h-full w-full object-cover will-change-transform ${visible ? 'cinema-zoom' : ''}`}
          style={{
            filter: 'saturate(1.1) brightness(.75) sepia(.25)',
            transform: `translateY(${parallax}px)`,
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse at 50% 110%, rgba(240,166,58,.35), transparent 55%), linear-gradient(180deg, rgba(46,13,13,.55), rgba(74,22,22,.35) 45%, rgba(46,13,13,.75))',
          }}
        />
        <div
          className={`light-layer absolute inset-0 ${visible ? 'light-on' : ''}`}
          style={{
            background:
              'radial-gradient(ellipse at 25% 60%, rgba(240,166,58,.22), transparent 45%), radial-gradient(ellipse at 75% 55%, rgba(240,166,58,.22), transparent 45%)',
            transitionDuration: '3.5s',
            transitionDelay: '0.6s',
          }}
        />
        <div
          className={`light-layer absolute inset-0 ${visible ? 'light-on' : ''}`}
          style={{
            background:
              'radial-gradient(ellipse at 50% 95%, rgba(245,227,168,.3), transparent 50%)',
            transitionDuration: '4s',
            transitionDelay: '1.6s',
          }}
        />
      </div>
      <GlowParticles count={22} />
      <FloatingPetals count={10} />

      <div className="relative z-10 flex min-h-[110vh] flex-col items-center justify-center px-6 py-24 text-center">
        <Reveal>
          <p className="font-bengali text-sm tracking-widest text-[#f5e3a8]/90">
            আপনাদের সাক্ষাতের অপেক্ষায়
          </p>
          <h2
            className="mt-3 font-bengali text-5xl font-bold leading-tight text-[#fdf9ef] drop-shadow-[0_2px_12px_rgba(46,13,13,.9)] sm:text-7xl"
            style={{ textShadow: '0 0 30px rgba(240,166,58,.45)' }}
          >
            {finaleConfig.title}
          </h2>
          <p className="mt-4 font-bengali text-2xl font-semibold text-[#eccf74] sm:text-3xl">
            {finaleConfig.subtitle}
          </p>
          <p className="mx-auto mt-4 max-w-md font-bengali text-sm leading-relaxed text-[#fdf9ef]/85 sm:text-base">
            {finaleConfig.line}
          </p>
        </Reveal>

        <Reveal delay={200}>
          <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row">
            {finaleConfig.buttons.map((b, i) => (
              <button
                key={b.target}
                onClick={() => onNavigate(b.target as SectionId)}
                className="glow-pulse rounded-full border-2 border-[#eccf74] bg-[#b13c3c] px-8 py-3 font-bengali text-sm font-semibold text-[#fdf9ef] transition-all duration-300 hover:scale-105 hover:bg-[#7c2424]"
                style={{ animationDelay: `${i * 0.4}s` }}
              >
                {b.label}
              </button>
            ))}
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
