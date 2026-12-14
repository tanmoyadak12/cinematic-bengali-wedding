import { useEffect, useRef, useState } from 'react';
import StampNav, { NAV_ITEMS } from '@/components/StampNav';
import BackgroundAudio from '@/components/BackgroundAudio';
import CoverSection from '@/sections/CoverSection';
import PersonSection from '@/sections/PersonSection';
import GatachhoraSection from '@/sections/GatachhoraSection';
import DuibariSection from '@/sections/DuibariSection';
import OnushthanSection from '@/sections/OnushthanSection';
import NibedonSection from '@/sections/NibedonSection';
import DinkhonSection from '@/sections/DinkhonSection';
import AshbenSection from '@/sections/AshbenSection';
import { brideConfig, groomConfig } from '@/data/weddingData';
import type { SectionId } from '@/types/wedding';

const ORDER = NAV_ITEMS.map((n) => n.id);

export default function App() {
  const [active, setActive] = useState<SectionId>('cover');
  const [completed, setCompleted] = useState<Set<SectionId>>(new Set());
  const [slideClass, setSlideClass] = useState('');
  const prevIndex = useRef(0);
  const clickLock = useRef(false);

  useEffect(() => {
    const sections = ORDER.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const obs = new IntersectionObserver(
      (entries) => {
        if (clickLock.current) return;
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id as SectionId);
        });
      },
      { rootMargin: '-30% 0px -55% 0px' },
    );
    sections.forEach((s) => obs.observe(s));
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    setCompleted((prev) => {
      if (prev.has(active)) return prev;
      const next = new Set(prev);
      next.add(active);
      return next;
    });
  }, [active]);

  const navigate = (id: SectionId) => {
    const idx = ORDER.indexOf(id);
    const dirClass = idx >= prevIndex.current ? 'nav-slide-right' : 'nav-slide-left';
    prevIndex.current = idx;
    setSlideClass('');
    window.requestAnimationFrame(() => setSlideClass(dirClass));
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    clickLock.current = true;
    setActive(id);
    window.setTimeout(() => {
      clickLock.current = false;
      setSlideClass('');
    }, 1100);
  };

  return (
    <main className={`relative ${slideClass}`}>
      <BackgroundAudio />
      <StampNav active={active} completed={completed} onSelect={navigate} />
      <CoverSection />
      <PersonSection
        sectionId="titli"
        person={brideConfig}
        accent="#c9622f"
        deep="#7c2424"
        gemColor="#e8862e"
        variant="doors"
      />
      <PersonSection
        sectionId="soumyo"
        person={groomConfig}
        accent="#3f6b2f"
        deep="#4a1616"
        gemColor="#3f6b2f"
        variant="curtain"
      />
      <GatachhoraSection />
      <DuibariSection />
      <OnushthanSection />
      <NibedonSection />
      <DinkhonSection />
      <AshbenSection onNavigate={navigate} />
    </main>
  );
}
