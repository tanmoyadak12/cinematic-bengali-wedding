import { useState } from 'react';
import { useReveal } from '@/hooks/useReveal';
import type { PersonConfig } from '@/types/wedding';
import {
  Section,
  GoldDivider,
  CornerOrnaments,
  FloatingPetals,
  GoldenDoors,
} from '@/components/decor';

interface PersonSectionProps {
  sectionId: 'titli' | 'soumyo';
  person: PersonConfig;
  accent: string;
  deep: string;
  gemColor: string;
  variant?: 'doors' | 'curtain';
}

function Portrait({ person, frame, frameDark }: { person: PersonConfig; frame: string; frameDark: string }) {
  const { ref, visible } = useReveal<HTMLDivElement>(0.3);
  const [loaded, setLoaded] = useState(false);
  return (
    <div ref={ref} className="relative mx-auto w-64 sm:w-72">
      <div
        className="relative rounded-t-full p-2.5 shadow-frame"
        style={{ background: `linear-gradient(160deg, ${frame}, ${frameDark})` }}
      >
        <div className="relative overflow-hidden rounded-t-full">
          {!loaded && <div className="aspect-[3/4] w-full animate-pulse bg-[#ecdfc0]" />}
          <img
            src={person.photo}
            alt={person.fullName}
            loading="lazy"
            onLoad={() => setLoaded(true)}
            className={`aspect-[3/4] w-full object-cover transition-all duration-1000 ${
              visible && loaded ? 'scale-100 blur-0 opacity-100' : 'scale-110 blur-md opacity-0'
            }`}
          />
          <div className="pointer-events-none absolute inset-0 rounded-t-full ring-2 ring-[#f5e3a8]/70" />
        </div>
        <div className="shimmer-sweep rounded-t-full" aria-hidden />
      </div>
      <div className="mx-auto mt-3 h-2 w-3/4 rounded-full bg-[#dfb64a]/40 blur-[2px]" />
    </div>
  );
}

function DoorsReveal({ person, deep, accent }: { person: PersonConfig; deep: string; accent: string }) {
  const { ref, visible } = useReveal<HTMLDivElement>(0.45);
  return (
    <div ref={ref}>
      <GoldenDoors open={visible}>
        <div className="relative overflow-hidden rounded-2xl border-2 border-[#dfb64a] bg-ivory-100 shadow-ornate">
          <div className="relative px-5 py-10 sm:px-10">
            <FloatingPetals count={10} />
            <div className="relative z-10">
              <Portrait person={person} frame={accent} frameDark={deep} />
              <div className="mt-8 text-center">
                <p className="font-bengali text-sm tracking-widest" style={{ color: deep }}>
                  {person.epithet}
                </p>
                <h2
                  className={`mt-1 font-bengali text-4xl font-bold transition-all duration-1000 sm:text-5xl ${visible ? 'translate-x-0 opacity-100' : 'translate-x-10 opacity-0'}`}
                  style={{ color: deep, transitionDelay: '1.6s' }}
                >
                  {person.name}
                </h2>
                <GoldDivider className="mt-4" />
              </div>
              <div className="mx-auto mt-8 max-w-xl rounded-2xl border-2 border-[#dfb64a] bg-[#fffefa] p-6 text-center shadow-ornate">
                <p className="font-bengali text-xl font-semibold" style={{ color: deep }}>
                  {person.fullName}
                </p>
                <GoldDivider className="my-3" />
                <p className="font-bengali text-sm text-[#5f4511]">{person.parents}</p>
                <p className="mt-2 text-sm leading-relaxed text-[#7c2424]/80">{person.family}</p>
              </div>
              <div className="mx-auto mt-6 flex max-w-md items-start gap-3">
                <svg className="mt-1 h-6 w-6 shrink-0" viewBox="0 0 24 24" fill={accent} aria-hidden>
                  <path d="M12 2l3 5-3 15-3-15z" />
                </svg>
                <p className="font-bengali text-base italic leading-relaxed text-[#7c2424]">
                  “{person.quote}”
                </p>
              </div>
            </div>
          </div>
        </div>
      </GoldenDoors>
    </div>
  );
}

function CurtainReveal({ person, deep, accent }: { person: PersonConfig; deep: string; accent: string }) {
  const { ref, visible } = useReveal<HTMLDivElement>(0.35);
  return (
    <div ref={ref} className={`relative overflow-hidden rounded-2xl bg-[#5f1717] shadow-ornate ${visible ? 'curtains-open' : ''}`}>
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 50% 0%, rgba(236,207,116,.35), transparent 60%), linear-gradient(180deg, #671f1f, #4a1616)',
        }}
        aria-hidden
      />
      <div className="absolute inset-x-0 top-0 z-20 flex justify-around px-4" aria-hidden>
        {Array.from({ length: 7 }, (_, i) => (
          <div key={i} className="animate-sway" style={{ animationDelay: `${i * 0.35}s` }}>
            <svg width="20" height="34" viewBox="0 0 20 34" aria-hidden>
              <line x1="10" y1="0" x2="10" y2="8" stroke="#a97c1f" strokeWidth="1.2" />
              <circle cx="10" cy="20" r="10" fill={i % 2 ? '#e8862e' : '#f0a63a'} />
              <circle cx="7" cy="17" r="3" fill="#f7b95c" opacity=".7" />
            </svg>
          </div>
        ))}
      </div>
      <div className="pointer-events-none absolute inset-0 z-20" aria-hidden>
        <div
          className="curtain-panel curtain-left absolute inset-y-0 left-0 w-1/2"
          style={{
            background: 'linear-gradient(90deg,#671f1f,#962c2c 75%,rgba(150,44,44,0))',
            boxShadow: 'inset -10px 0 22px rgba(46,13,13,.55)',
          }}
        />
        <div
          className="curtain-panel curtain-right absolute inset-y-0 right-0 w-1/2"
          style={{
            background: 'linear-gradient(270deg,#671f1f,#962c2c 75%,rgba(150,44,44,0))',
            boxShadow: 'inset 10px 0 22px rgba(46,13,13,.55)',
          }}
        />
      </div>
      <div className="relative z-10 px-5 py-12 sm:px-10">
        <FloatingPetals count={10} />
        <div className="relative z-10 text-center">
          <p className="font-bengali text-sm tracking-widest text-[#eccf74]">{person.epithet}</p>
          <h2
            className={`mt-1 font-bengali text-4xl font-bold sm:text-5xl ${visible ? 'animate-fade-up' : 'opacity-0'}`}
            style={{
              color: '#f5e3a8',
              textShadow: '0 0 24px rgba(236,207,116,.6)',
              animationDelay: '1.4s',
            }}
          >
            {person.name}
          </h2>
          <GoldDivider className="mt-4" />
        </div>
        <div
          className={`relative mx-auto mt-8 w-64 sm:w-72 ${visible ? '' : 'opacity-0'}`}
          style={visible ? { animation: 'fade-up 1.2s cubic-bezier(.22,1,.36,1) 1.5s both' } : undefined}
        >
          <div
            className="relative rounded-t-full p-2.5 shadow-frame"
            style={{ background: `linear-gradient(160deg, ${accent}, ${deep})` }}
          >
            <div className="relative overflow-hidden rounded-t-full">
              <img
                src={person.photo}
                alt={person.fullName}
                loading="lazy"
                className="aspect-[3/4] w-full object-cover"
              />
              <div className="pointer-events-none absolute inset-0 rounded-t-full ring-2 ring-[#f5e3a8]/70" />
            </div>
            <div className="shimmer-sweep rounded-t-full" aria-hidden />
          </div>
        </div>
        <div
          className={`relative z-10 mx-auto mt-8 max-w-xl rounded-2xl border-2 border-[#dfb64a] bg-[#fffefa]/95 p-6 text-center shadow-ornate ${visible ? '' : 'opacity-0'}`}
          style={visible ? { animation: 'fade-up 1s ease-out 2s both' } : undefined}
        >
          <p className="font-bengali text-xl font-semibold" style={{ color: deep }}>
            {person.fullName}
          </p>
          <GoldDivider className="my-3" />
          <p className="font-bengali text-sm text-[#5f4511]">{person.parents}</p>
          <p className="mt-2 text-sm leading-relaxed text-[#7c2424]/80">{person.family}</p>
          <div className="mx-auto mt-5 flex max-w-md items-start gap-3 text-left">
            <svg className="mt-1 h-6 w-6 shrink-0" viewBox="0 0 24 24" fill={accent} aria-hidden>
              <path d="M12 2l3 5-3 15-3-15z" />
            </svg>
            <p className="font-bengali text-base italic leading-relaxed text-[#7c2424]">
              “{person.quote}”
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function PersonSection({
  sectionId,
  person,
  accent,
  deep,
  gemColor,
  variant = 'doors',
}: PersonSectionProps) {
  return (
    <Section id={sectionId} className="bg-ivory-100 py-16">
      <div className="relative mx-auto max-w-3xl px-4 sm:px-6">
        <CornerOrnaments />
        {variant === 'doors' ? (
          <DoorsReveal person={person} deep={deep} accent={gemColor} />
        ) : (
          <CurtainReveal person={person} deep={deep} accent={accent} />
        )}
      </div>
    </Section>
  );
}
