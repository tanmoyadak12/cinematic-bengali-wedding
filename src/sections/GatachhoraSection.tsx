import { useState } from 'react';
import { useReveal } from '@/hooks/useReveal';
import { couplePhoto } from '@/data/weddingData';
import { Section, RedCurtains, FloatingPetals, GoldDivider, Reveal, LetterReveal, GlowParticles } from '@/components/decor';

function Curtain() {
  const { ref, visible } = useReveal<HTMLDivElement>(0.35);
  const [loaded, setLoaded] = useState(false);
  return (
    <div ref={ref} className={`relative mx-auto max-w-2xl ${visible ? 'reveal-scale is-visible' : 'reveal-scale'}`}>
      <div className="relative rounded-3xl border-[6px] border-[#dfb64a] bg-[#962c2c] p-3 shadow-ornate">
        <div className="rounded-2xl border-2 border-[#f5e3a8]/70 bg-[#7c2424] p-2">
          <div className="relative overflow-hidden rounded-xl">
            {!loaded && <div className="aspect-[4/3] w-full animate-pulse bg-[#671f1f]" />}
            <img
              src={couplePhoto}
              alt="তিতলি ও সৌম্য"
              loading="lazy"
              onLoad={() => setLoaded(true)}
              className={`aspect-[4/3] w-full object-cover transition-all duration-[1200ms] ease-out ${
                visible && loaded ? 'scale-100 opacity-100' : 'scale-105 opacity-0'
              }`}
            />
            <img
              src={couplePhoto}
              alt=""
              aria-hidden
              className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-0"
              style={visible ? { animation: 'photo-slow-zoom 22s ease-in-out infinite alternate', opacity: 0.0 } : undefined}
            />
            <div className="pointer-events-none absolute inset-0 rounded-xl ring-2 ring-[#f5e3a8]/60" />
          </div>
        </div>
        <div className="shimmer-sweep rounded-3xl" aria-hidden />
      </div>
    </div>
  );
}

export default function GatachhoraSection() {
  const [touched, setTouched] = useState(false);
  return (
    <Section id="gatachhora" className="bg-ivory-200 py-20">
      <RedCurtains />
      <FloatingPetals count={12} />
      <GlowParticles count={8} />
      <div className="relative z-10 mx-auto max-w-3xl px-6">
        <Reveal>
          <p className="text-center font-bengali text-sm tracking-widest text-[#a97c1f]">
            দুই হৃদয়ের বন্ধন
          </p>
          <LetterReveal
            text="গাঁটছড়া"
            className="gold-text mt-2 block text-center font-bengali text-5xl font-bold drop-shadow-sm sm:text-6xl"
            step={110}
          />
          <GoldDivider className="mt-4" />
        </Reveal>
        <Reveal delay={200} direction="scale">
          <div
            className="mt-10"
            onTouchStart={() => setTouched(true)}
            onMouseEnter={() => setTouched(true)}
          >
            <Curtain />
          </div>
        </Reveal>
        <Reveal delay={350}>
          <p className="mx-auto mt-8 max-w-lg text-center font-bengali text-sm leading-relaxed text-[#7c2424]/85">
            {touched ? 'শুভ কামনার প্রতিটি মুহূর্ত আপনাদের জন্য রাখা হয়েছে।' : 'ফ্রেমে ছুঁয়ে দেখুন আমাদের প্রথম সাতপাকের ছবি।'}
          </p>
        </Reveal>
      </div>
    </Section>
  );
}
