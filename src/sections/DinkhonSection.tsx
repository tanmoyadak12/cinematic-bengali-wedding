import { useEffect, useState } from 'react';
import { scheduleConfig } from '@/data/weddingData';
import { Section, GoldDivider, Reveal, LetterReveal } from '@/components/decor';

interface Left {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function useCountdown(targetIso: string): Left {
  const [left, setLeft] = useState<Left>({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  useEffect(() => {
    const target = new Date(targetIso).getTime();
    const tick = () => {
      const diff = Math.max(0, target - Date.now());
      setLeft({
        days: Math.floor(diff / 86400000),
        hours: Math.floor((diff / 3600000) % 24),
        minutes: Math.floor((diff / 60000) % 60),
        seconds: Math.floor((diff / 1000) % 60),
      });
    };
    tick();
    const t = window.setInterval(tick, 1000);
    return () => window.clearInterval(t);
  }, [targetIso]);
  return left;
}

function CountCell({ value, label }: { value: number; label: string }) {
  return (
    <div className="min-w-16 rounded-xl border-2 border-[#dfb64a] bg-[#fffefa] px-3 py-2 text-center shadow-ornate">
      <p className="font-bengali text-2xl font-bold tabular-nums text-[#7c2424] sm:text-3xl">
        {value.toLocaleString('bn-BD', { minimumIntegerDigits: 2 })}
      </p>
      <p className="font-bengali text-[10px] text-[#a97c1f]">{label}</p>
    </div>
  );
}

function CalendarCard() {
  const d = new Date(scheduleConfig.weddingDate);
  const year = d.getFullYear();
  const month = d.getMonth();
  const first = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const cells: (number | null)[] = [
    ...Array.from({ length: first }, () => null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];
  const dayNames = ['রবি', 'সোম', 'মঙ্গল', 'বুধ', 'বৃহঃ', 'শুক্র', 'শনি'];

  return (
    <div className="rounded-2xl border-2 border-[#dfb64a] bg-[#fffefa] p-5 shadow-ornate">
      <p className="text-center font-bengali text-xl font-bold text-[#7c2424]">
        {d.toLocaleDateString('bn-BD', { month: 'long', year: 'numeric' })}
      </p>
      <GoldDivider className="my-3" />
      <div className="grid grid-cols-7 gap-1 text-center">
        {dayNames.map((n) => (
          <span key={n} className="font-bengali text-[11px] font-semibold text-[#a97c1f]">
            {n}
          </span>
        ))}
        {cells.map((day, i) => (
          <div
            key={i}
            className={`flex h-9 items-center justify-center rounded-lg font-bengali text-sm transition-colors duration-500 ${
              day === d.getDate()
                ? 'bg-[#b13c3c] font-bold text-[#fdf9ef] shadow-[0_0_14px_rgba(236,207,116,.7)]'
                : 'text-[#7c2424]'
            }`}
          >
            {day !== null && day.toLocaleString('bn-BD')}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function DinkhonSection() {
  const left = useCountdown(scheduleConfig.weddingDate);
  const reception = new Date(scheduleConfig.receptionDate);
  const receptionDate = reception.toLocaleDateString('bn-BD', { day: 'numeric', month: 'long', year: 'numeric' });

  const rows = [
    { label: 'বাংলা তারিখ', value: scheduleConfig.bengaliDate },
    { label: 'ইংরেজি তারিখ', value: scheduleConfig.englishDate },
    { label: 'বার', value: scheduleConfig.dayOfWeek },
    { label: 'বিয়ের সময়', value: scheduleConfig.weddingTime },
    { label: 'রিসেপশন', value: `${receptionDate} · ${scheduleConfig.receptionDateTime}` },
    { label: 'স্থান', value: scheduleConfig.venue },
  ];

  return (
    <Section id="dinkhon" className="bg-ivory-100 py-16">
      <div className="mx-auto max-w-3xl px-6">
        <Reveal>
          <p className="text-center font-bengali text-sm tracking-widest text-[#a97c1f]">
            শুভ সময়ের প্রত্যাশায়
          </p>
          <LetterReveal
            text="দিনক্ষণ"
            className="gold-text mt-2 block text-center font-bengali text-4xl font-bold sm:text-5xl"
            step={100}
          />
          <GoldDivider className="mt-4" />
        </Reveal>

        <Reveal delay={150}>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <CalendarCard />
            <div className="flex flex-col justify-center gap-3 rounded-2xl border-2 border-[#dfb64a] bg-[#fffefa] p-5 shadow-ornate">
              {rows.map((row, i) => (
                <div
                  key={row.label}
                  className="flex items-baseline justify-between gap-3 border-b border-dotted border-[#dfb64a]/60 pb-2 transition-all duration-700 last:border-0"
                  style={{ transitionDelay: `${i * 120}ms`, opacity: 1 }}
                >
                  <span className="shrink-0 font-bengali text-xs text-[#a97c1f]">{row.label}</span>
                  <span className="text-right font-bengali text-sm font-semibold text-[#7c2424]">
                    {row.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal delay={250} direction="scale">
          <div className="mt-8 rounded-2xl border-2 border-[#dfb64a] bg-gradient-to-b from-[#fdf9ef] to-[#f7efdb] p-5 shadow-ornate">
            <p className="text-center font-bengali text-sm text-[#a97c1f]">
              শুভ মুহূর্ত বাকি আছে
            </p>
            <div className="mt-4 flex items-center justify-center gap-3 sm:gap-4">
              <CountCell value={left.days} label="দিন" />
              <span className="font-bengali text-2xl text-[#dfb64a]">:</span>
              <CountCell value={left.hours} label="ঘণ্টা" />
              <span className="font-bengali text-2xl text-[#dfb64a]">:</span>
              <CountCell value={left.minutes} label="মিনিট" />
              <span className="font-bengali text-2xl text-[#dfb64a]">:</span>
              <CountCell value={left.seconds} label="সেকেন্ড" />
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
