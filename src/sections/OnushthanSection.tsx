import { useCallback, useEffect, useRef, useState } from 'react';
import { eventConfigs } from '@/data/weddingData';
import { Section, GoldDivider, Reveal, LetterReveal, GlowParticles, MangoLeafToran, DrawnBorder } from '@/components/decor';

export default function OnushthanSection() {
  const [current, setCurrent] = useState(0);
  const [interacting, setInteracting] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const animationTimer = useRef<number | null>(null);
  const resumeTimer = useRef<number | null>(null);
  const animating = useRef(false);
  const total = eventConfigs.length;

  const pauseAutoplay = useCallback(() => {
    setInteracting(true);
    if (resumeTimer.current !== null) window.clearTimeout(resumeTimer.current);
    resumeTimer.current = window.setTimeout(() => setInteracting(false), 4200);
  }, []);

  const moveTo = useCallback((idx: number) => {
    if (animating.current) return;
    animating.current = true;
    setCurrent(((idx % total) + total) % total);
    if (animationTimer.current !== null) window.clearTimeout(animationTimer.current);
    animationTimer.current = window.setTimeout(() => {
      animating.current = false;
    }, 500);
  }, [total]);

  const moveBy = useCallback((delta: number) => {
    if (animating.current) return;
    setCurrent((previous) => {
      animating.current = true;
      if (animationTimer.current !== null) window.clearTimeout(animationTimer.current);
      animationTimer.current = window.setTimeout(() => {
        animating.current = false;
      }, 500);
      return ((previous + delta) % total + total) % total;
    });
  }, [total]);

  const next = useCallback(() => {
    pauseAutoplay();
    moveBy(1);
  }, [moveBy, pauseAutoplay]);
  const prev = useCallback(() => {
    pauseAutoplay();
    moveBy(-1);
  }, [moveBy, pauseAutoplay]);

  useEffect(() => {
    const t = window.setInterval(() => {
      if (!interacting) moveBy(1);
    }, 3500);
    return () => window.clearInterval(t);
  }, [interacting, moveBy]);

  useEffect(() => () => {
    if (animationTimer.current !== null) window.clearTimeout(animationTimer.current);
    if (resumeTimer.current !== null) window.clearTimeout(resumeTimer.current);
  }, []);

  const onTouchStart = (e: React.TouchEvent) => {
    pauseAutoplay();
    touchStartX.current = e.touches[0].clientX;
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(dx) > 40) {
      if (dx < 0) moveBy(1);
      else moveBy(-1);
    }
    touchStartX.current = null;
  };

  const prevIdx = (current - 1 + total) % total;
  const nextIdx = (current + 1) % total;

  return (
    <Section id="onushthan" className="bg-gradient-to-b from-[#671f1f] to-[#4a1616] py-16">
      <MangoLeafToran count={22} />
      <GlowParticles count={14} />
      <div className="mx-auto max-w-5xl px-4">
        <Reveal>
          <p className="text-center font-bengali text-sm tracking-widest text-[#eccf74]">
            পরম্পরা মেনে আয়োজন
          </p>
          <LetterReveal
            text="অনুষ্ঠান"
            className="gold-text mt-2 block text-center font-bengali text-4xl font-bold sm:text-5xl"
            step={110}
          />
          <GoldDivider className="mt-4" />
        </Reveal>

        <Reveal delay={150}>
          <div
            className="relative mt-10 select-none touch-pan-y"
            onTouchStart={onTouchStart}
            onTouchEnd={onTouchEnd}
            onPointerDown={pauseAutoplay}
          >
            <div className="relative rounded-3xl border-[5px] border-[#dfb64a] bg-[#962c2c] p-2 shadow-frame transition-shadow duration-700 sm:p-3">
              <DrawnBorder className="rounded-3xl" />
              <div className="relative overflow-hidden rounded-2xl bg-[#4a1616]">
                <div className="flex transition-transform duration-500 ease-out" style={{ transform: `translateX(-${current * 100}%)` }}>
                  {eventConfigs.map((ev) => (
                    <article key={ev.id} className="w-full shrink-0">
                      <div className="relative overflow-hidden">
                        <img
                          src={ev.photo}
                          alt={ev.name}
                          loading="lazy"
                          className="h-56 w-full object-cover photo-slow-zoom sm:h-72"
                          draggable={false}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#4a1616] via-[#4a1616]/30 to-transparent" />
                        <div className="absolute bottom-4 left-5 right-5">
                          <h3
                            className="font-bengali text-3xl font-bold text-[#fdf9ef] drop-shadow sm:text-4xl"
                            style={{ textShadow: '0 0 18px rgba(236,207,116,.4)' }}
                          >
                            {ev.name}
                          </h3>
                        </div>
                      </div>
                      <div className="grid gap-4 p-5 sm:grid-cols-[1fr_auto] sm:items-start">
                        <div>
                          <p className="font-bengali text-sm text-[#eccf74]">
                            {ev.date} · {ev.time}
                          </p>
                          <p className="mt-0.5 font-bengali text-xs text-[#f5e3a8]/80">{ev.venue}</p>
                          <p className="mt-3 text-sm leading-relaxed text-[#fdf9ef]/90">{ev.description}</p>
                        </div>
                        <div className="flex gap-2 sm:flex-col">
                          <button
                            onClick={prev}
                            className="rounded-full border-2 border-[#dfb64a] p-2 text-[#eccf74] transition-colors hover:bg-[#dfb64a] hover:text-[#4a1616]"
                            aria-label="আগের অনুষ্ঠান"
                          >
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M15 6l-6 6 6 6" /></svg>
                          </button>
                          <button
                            onClick={next}
                            className="rounded-full border-2 border-[#dfb64a] p-2 text-[#eccf74] transition-colors hover:bg-[#dfb64a] hover:text-[#4a1616]"
                            aria-label="পরের অনুষ্ঠান"
                          >
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 6l6 6-6 6" /></svg>
                          </button>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </div>

            <button
              onClick={prev}
              className="absolute -left-3 top-1/2 hidden -translate-y-1/2 rounded-full border-2 border-[#dfb64a] bg-[#fdf9ef]/95 p-3 text-[#7c2424] shadow-ornate transition-transform hover:scale-110 md:block"
              aria-label="আগের অনুষ্ঠান"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M15 6l-6 6 6 6" /></svg>
            </button>
            <button
              onClick={next}
              className="absolute -right-3 top-1/2 hidden -translate-y-1/2 rounded-full border-2 border-[#dfb64a] bg-[#fdf9ef]/95 p-3 text-[#7c2424] shadow-ornate transition-transform hover:scale-110 md:block"
              aria-label="পরের অনুষ্ঠান"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M9 6l6 6-6 6" /></svg>
            </button>
          </div>
        </Reveal>

        <Reveal delay={250}>
          <div className="mx-auto mt-6 flex max-w-3xl items-center justify-between gap-3">
            <div className="hidden w-0 flex-1 overflow-hidden rounded-xl opacity-40 sm:block">
              <img src={eventConfigs[prevIdx].photo} alt="" loading="lazy" className="h-16 w-full object-cover" aria-hidden />
            </div>
            <div className="flex gap-2">
              {eventConfigs.map((ev, i) => (
                <button
                  key={ev.id}
                  onClick={() => {
                    pauseAutoplay();
                    moveTo(i);
                  }}
                  className={`h-2.5 rounded-full transition-all duration-300 ${
                    i === current ? 'w-8 bg-[#eccf74]' : 'w-2.5 bg-[#dfb64a]/50 hover:bg-[#dfb64a]'
                  }`}
                  aria-label={ev.name}
                />
              ))}
            </div>
            <div className="hidden w-0 flex-1 overflow-hidden rounded-xl opacity-40 sm:block">
              <img src={eventConfigs[nextIdx].photo} alt="" loading="lazy" className="h-16 w-full object-cover" aria-hidden />
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
