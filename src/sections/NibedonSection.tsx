import { invitationConfig } from '@/data/weddingData';
import { useReveal } from '@/hooks/useReveal';
import { Section, CornerOrnaments, GoldDivider, LetterReveal, FloatingPetals, DrawnBorder, GlowParticles } from '@/components/decor';

function WeddingTrayMini({ side, visible, delay }: { side: 'left' | 'right'; visible: boolean; delay: number }) {
  const flip = side === 'right' ? ({ transform: 'scaleX(-1)' } as const) : undefined;
  return (
    <div className={`tray-enter-${side} ${visible ? 'is-visible' : ''}`} style={{ transitionDelay: `${delay}ms` }}>
      <svg className="w-16 sm:w-24 text-[#a97c1f]" viewBox="0 0 200 150" style={flip} aria-hidden>
        <ellipse cx="100" cy="112" rx="74" ry="13" fill="#dfb64a" />
        <ellipse cx="100" cy="109" rx="74" ry="13" fill="#eccf74" />
        <ellipse cx="100" cy="96" rx="30" ry="20" fill="#b13c3c" />
        <path d="M85 88 q15 -34 30 0 q-15 8 -30 0z" fill="#962c2c" />
        <circle cx="78" cy="96" r="7" fill="#e8862e" />
        <circle cx="122" cy="96" r="7" fill="#e8862e" />
        <rect x="92" y="60" width="16" height="26" rx="3" fill="#c99a2e" />
        <ellipse cx="100" cy="58" rx="12" ry="6" fill="#f5e3a8" />
      </svg>
    </div>
  );
}

export default function NibedonSection() {
  const { ref, visible } = useReveal<HTMLDivElement>(0.25);
  return (
    <Section id="nibedon" className="bg-gradient-to-b from-[#7c2424] to-[#962c2c] py-16">
      <GlowParticles count={10} />
      <div className="mx-auto max-w-2xl px-4">
        <div ref={ref} className={`relative rounded-[28px] border-[6px] border-[#dfb64a] bg-[#fdf9ef] p-7 shadow-frame transition-all duration-1000 sm:p-10 ${visible ? 'reveal-scale is-visible' : 'reveal-scale'}`}>
          <DrawnBorder className="rounded-[28px]" />
          <CornerOrnaments />
          <FloatingPetals count={8} />
          <div className="relative z-10">
            <p className="text-center font-bengali text-xs tracking-widest text-[#a97c1f]">
              || শ্রীগণেশায় নমঃ ||
            </p>
            <LetterReveal
              text={invitationConfig.greeting}
              className="gold-text mt-2 block text-center font-bengali text-4xl font-bold sm:text-5xl"
              step={80}
            />
            <GoldDivider className="mt-5" />
            <div className="mt-6 space-y-4 text-center">
              {invitationConfig.paragraphs.map((p, i) => (
                <p
                  key={i}
                  className={`font-bengali leading-relaxed text-[#4a1616] transition-all duration-1000 ${
                    visible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
                  } ${i === 0 ? 'text-base font-semibold italic text-[#962c2c]' : 'text-sm sm:text-base'}`}
                  style={{ transitionDelay: `${900 + i * 700}ms` }}
                >
                  {p}
                </p>
              ))}
            </div>
            <GoldDivider className="my-6" />
            <p
              className={`text-center font-bengali text-sm font-medium leading-relaxed text-[#7c2424] transition-all duration-1000 ${visible ? 'opacity-100' : 'opacity-0'}`}
              style={{ transitionDelay: `${900 + invitationConfig.paragraphs.length * 700}ms` }}
            >
              {invitationConfig.closing}
            </p>
            <div className="mt-8 flex items-end justify-center gap-6 sm:gap-10">
              <WeddingTrayMini side="left" visible={visible} delay={1200} />
              <svg className="w-10 text-[#c99a2e]" viewBox="0 0 40 40" aria-hidden>
                <circle cx="20" cy="16" r="9" fill="#e8862e" opacity=".9" />
                <circle cx="20" cy="16" r="5" fill="#f5e3a8" />
                <path d="M10 30 q10 8 20 0" stroke="#3f6b2f" strokeWidth="3" fill="none" strokeLinecap="round" />
              </svg>
              <WeddingTrayMini side="right" visible={visible} delay={1200} />
            </div>
            <div
              className={`mt-6 flex items-end justify-center gap-8 transition-opacity duration-1000 ${visible ? 'opacity-100' : 'opacity-0'}`}
              style={{ transitionDelay: '1800ms' }}
            >
              <div className="text-center">
                <p className="font-bengali text-xs text-[#a97c1f]">মিত্র পরিবার</p>
                <p className="font-bengali text-sm font-semibold text-[#7c2424]">বারানগর, কলকাতা</p>
              </div>
              <div className="text-center">
                <p className="font-bengali text-xs text-[#a97c1f]">চ্যাটার্জী পরিবার</p>
                <p className="font-bengali text-sm font-semibold text-[#7c2424]">শ্যামবাজার, কলকাতা</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
