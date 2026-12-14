import { useEffect, useRef, useState } from 'react';
import type { SectionId } from '@/types/wedding';

export interface NavItem {
  id: SectionId;
  title: string;
  color: string;
  icon: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'cover', title: 'শুভ বিবাহ', color: '#b13c3c', icon: 'M12 2l2.4 6.2L21 9.3l-4.9 4.4 1.4 6.3L12 16.8 6.5 20l1.4-6.3L3 9.3l6.6-1.1z' },
  { id: 'titli', title: 'তিতলির বিয়ে', color: '#c9622f', icon: 'M12 21C7 17 3 13.5 3 9.5 3 6.5 5.5 4 8.5 4c1.5 0 2.7.7 3.5 1.7C12.8 4.7 14 4 15.5 4 18.5 4 21 6.5 21 9.5c0 4-4 7.5-9 11.5z' },
  { id: 'soumyo', title: 'সৌম্যর বিয়ে', color: '#3f6b2f', icon: 'M8 3h8l-2 5h4L7 21l3-9H5z' },
  { id: 'gatachhora', title: 'গাঁটছড়া', color: '#a8438f', icon: 'M12 21C7 17 3 13.5 3 9.5 3 6.5 5.5 4 8.5 4c1.5 0 2.7.7 3.5 1.7C12.8 4.7 14 4 15.5 4 18.5 4 21 6.5 21 9.5c0 4-4 7.5-9 11.5z' },
  { id: 'duibari', title: 'দুই বাড়ি', color: '#2f6f8f', icon: 'M3 21V11l9-7 9 7v10h-6v-7H9v7z' },
  { id: 'onushthan', title: 'অনুষ্ঠান', color: '#c98a2e', icon: 'M7 4h10v3H7zM5 9h14l-1.5 4h-11zM6.5 15h11L12 22z' },
  { id: 'nibedon', title: 'সবিনয় নিবেদন', color: '#7c2424', icon: 'M6 2h12a2 2 0 012 2v16l-8-4-8 4V4a2 2 0 012-2z' },
  { id: 'dinkhon', title: 'দিনক্ষণ', color: '#962c2c', icon: 'M7 2v3M17 2v3M3 9h18M4 5h16a1 1 0 011 1v15H3V6a1 1 0 011-1zM12 13v3l2 2' },
  { id: 'ashben', title: 'আসবেন কিন্তু', color: '#dfb64a', icon: 'M12 2l2.4 6.2L21 9.3l-4.9 4.4 1.4 6.3L12 16.8 6.5 20l1.4-6.3L3 9.3l6.6-1.1z' },
];

interface StampNavProps {
  active: SectionId;
  completed: Set<SectionId>;
  onSelect: (id: SectionId) => void;
}

export default function StampNav({ active, completed, onSelect }: StampNavProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const t = window.setTimeout(() => setMounted(true), 250);
    return () => window.clearTimeout(t);
  }, []);

  const scrollBy = (dx: number) => {
    trackRef.current?.scrollBy({ left: dx, behavior: 'smooth' });
  };

  return (
    <div className="sticky top-0 z-40 w-full border-b-2 border-[#dfb64a] bg-[#fdf9ef]/95 backdrop-blur">
      <div className="relative mx-auto flex max-w-6xl items-center px-2 py-2">
        <button
          onClick={() => scrollBy(-240)}
          className="hidden shrink-0 rounded-full p-2 text-[#7c2424] hover:bg-[#f5e3a8] md:block"
          aria-label="আগের অংশ"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M15 6l-6 6 6 6" /></svg>
        </button>

        <div
          ref={trackRef}
          className="no-scrollbar relative flex flex-1 items-center gap-3 overflow-x-auto px-1 py-1 md:px-3"
          style={{ touchAction: 'pan-x' }}
        >
          <div
            className="pointer-events-none absolute left-0 right-0 top-1/2 h-0 border-t-2 border-dotted border-[#c99a2e] transition-[width] duration-1000"
            style={{ width: mounted ? '100%' : '0%' }}
            aria-hidden
          />
          {NAV_ITEMS.map((item, i) => {
            const isActive = active === item.id;
            const isDone = completed.has(item.id) && !isActive;
            return (
              <button
                key={item.id}
                onClick={() => onSelect(item.id)}
                className={`relative z-10 flex shrink-0 flex-col items-center rounded-md px-2 pb-1.5 pt-2 text-center transition-transform duration-300 ${
                  mounted ? 'stamp-enter' : 'opacity-0'
                } ${isActive ? 'scale-110' : 'hover:-translate-y-1'}`}
                style={{
                  background: item.color,
                  border: '2px solid #f5e3a8',
                  boxShadow: isActive
                    ? '0 3px 10px rgba(74,22,22,.3), inset 0 0 0 2px rgba(255,255,255,.25), 0 0 0 3px rgba(236,207,116,.55), 0 0 18px rgba(236,207,116,.6)'
                    : '0 3px 8px rgba(74,22,22,.25), inset 0 0 0 2px rgba(255,255,255,.25)',
                  animationDelay: `${i * 90}ms`,
                }}
                aria-current={isActive ? 'true' : undefined}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="#fdf9ef" aria-hidden>
                  <path d={item.icon} />
                </svg>
                <span
                  className={`mt-0.5 font-bengali text-[10px] leading-tight ${
                    isActive ? 'font-bold text-[#fdf9ef]' : 'text-[#fdf9ef]/90'
                  }`}
                  style={isActive ? { textShadow: '0 1px 2px rgba(0,0,0,.45)' } : undefined}
                >
                  {item.title}
                </span>
                {isActive && (
                  <span className="absolute -right-1.5 -top-1.5 rounded-full bg-[#2f6f2f] p-0.5">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fdf9ef" strokeWidth="3" aria-hidden>
                      <path className="tick-draw" d="M5 13l4 4L19 7" />
                    </svg>
                  </span>
                )}
                {isDone && (
                  <span className="absolute -right-1 -top-1 rounded-full bg-[#fdf9ef] p-0.5">
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#2f6f2f" strokeWidth="3.5" aria-hidden>
                      <path className="tick-draw" d="M5 13l4 4L19 7" />
                    </svg>
                  </span>
                )}
              </button>
            );
          })}
        </div>

        <button
          onClick={() => scrollBy(240)}
          className="hidden shrink-0 rounded-full p-2 text-[#7c2424] hover:bg-[#f5e3a8] md:block"
          aria-label="পরের অংশ"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 6l6 6-6 6" /></svg>
        </button>
      </div>
    </div>
  );
}
