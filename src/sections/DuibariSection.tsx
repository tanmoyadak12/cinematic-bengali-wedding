import { familyConfigs } from '@/data/weddingData';
import { Section, GoldDivider, Reveal, LetterReveal } from '@/components/decor';

function HouseCard({
  house,
  index,
}: {
  house: (typeof familyConfigs)[number];
  index: number;
}) {
  return (
    <Reveal delay={index * 150} direction={index === 0 ? 'left' : 'right'}>
      <article className="overflow-hidden rounded-3xl border-2 border-[#dfb64a] bg-[#fffefa] shadow-ornate">
        <div className="relative h-48 sm:h-56">
          <img src={house.photo} alt={house.house} loading="lazy" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#4a1616]/80 via-transparent" />
          <div className="absolute bottom-3 left-4">
            <p className="font-bengali text-lg font-semibold text-[#fdf9ef]">{house.house}</p>
          </div>
        </div>
        <div className="p-5">
          <p className="text-center font-bengali text-2xl font-bold text-[#7c2424]">{house.title}</p>
          <p className="mt-1 text-center font-bengali text-sm font-medium text-[#a97c1f]">
            {house.familyName}
          </p>
          <GoldDivider className="my-4" />
          <p className="text-sm leading-relaxed text-[#7c2424]/85">{house.landmark}</p>
          <p className="mt-3 text-sm leading-relaxed text-[#5f4511]">{house.address}</p>
          <a
            href={house.mapsLink}
            target="_blank"
            rel="noreferrer"
            className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full border-2 border-[#962c2c] bg-[#b13c3c] px-4 py-2 text-sm font-semibold text-[#fdf9ef] transition-colors hover:bg-[#7c2424]"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
              <path d="M12 21C7 17 3 13.5 3 9.5 3 6.5 5.5 4 8.5 4c1.5 0 2.7.7 3.5 1.7C12.8 4.7 14 4 15.5 4 18.5 4 21 6.5 21 9.5c0 4-4 7.5-9 11.5z" />
            </svg>
            মানচিত্রে দেখুন
          </a>
        </div>
      </article>
    </Reveal>
  );
}

export default function DuibariSection() {
  return (
    <Section id="duibari" className="bg-ivory-50 py-16">
      <div className="mx-auto max-w-4xl px-6">
        <Reveal>
          <p className="text-center font-bengali text-sm tracking-widest text-[#a97c1f]">
            শুভ উদ্যোগের প্রেক্ষাপট
          </p>
          <LetterReveal
            text="দুই বাড়ি"
            className="gold-text mt-2 block text-center font-bengali text-4xl font-bold sm:text-5xl"
            step={100}
          />
          <GoldDivider className="mt-4" />
        </Reveal>
        <div className="mt-10 grid gap-8 md:grid-cols-2">
          {familyConfigs.map((house, i) => (
            <HouseCard key={house.id} house={house} index={i} />
          ))}
        </div>
      </div>
    </Section>
  );
}
