# Cinematic Bengali Wedding Invitation — GitHub File Guide

এই প্রজেক্টটি Vite + React + TypeScript দিয়ে তৈরি। মূল ওয়েবসাইটের ডিজাইন, অ্যানিমেশন, লেখা ও সেকশন আগের মতোই রাখা হয়েছে।

## ফোল্ডার কাঠামো

```text
project/
├── public/
│   ├── images/                 # নিজের wedding photo এখানে রাখবেন
│       ├── bride.jpg           # কনের ছবি
│       ├── groom.jpg           # বরের ছবি
│       ├── couple.jpg          # বর-কনের একসঙ্গে ছবি
│       ├── biye.jpg            # বিয়ের অনুষ্ঠান
│       ├── mehndi.jpg          # মেহেন্দি
│       ├── gayeHolud.jpg       # গায়ে হলুদ
│       ├── boubhat.jpg         # বৌভাত
│       ├── reception.jpg       # রিসেপশন
│       ├── aiburo.jpg          # আইবুড়ো ভাত
│       ├── brideHome.jpg       # কনের বাড়ি
│       ├── groomHome.jpg       # বরের বাড়ি
│       ├── nibedon.jpg         # সবিনয় নিবেদন ব্যাকগ্রাউন্ড
│       └── ashben.jpg          # শেষের cinematic background
│   └── audio/                  # Background music ও audio clips এখানে রাখবেন
│       └── README-BN.txt       # অডিও যোগ করার নিয়ম
├── src/
│   ├── components/             # Navigation, decoration ও BackgroundAudio component
│   ├── config/                 # ছবি, audio, Navigation ও wedding content configuration
│   ├── data/                   # Config থেকে UI-তে data প্রস্তুত করে
│   ├── hooks/                  # Scroll/reveal behavior
│   ├── sections/               # ওয়েবসাইটের প্রতিটি আলাদা section/page
│   ├── types/                  # TypeScript data types
│   ├── App.tsx                 # সব section-এর মূল layout ও navigation
│   ├── index.css               # Global styles ও animation styles
│   └── main.tsx                # React app entry point
├── .bolt/                      # Bolt project metadata/instructions
├── index.html                  # HTML entry document
├── package.json                # Dependencies ও run/build commands
├── package-lock.json           # Locked dependency versions
├── vite.config.ts              # Vite configuration
├── tailwind.config.js          # Tailwind CSS configuration
├── postcss.config.js           # PostCSS configuration
├── eslint.config.js            # Lint configuration
├── tsconfig*.json               # TypeScript configuration
└── .gitignore                  # Git-এ কোন ফাইল বাদ থাকবে
```

## কোন ফাইলে কী আছে?

### ছবি
- `src/config/images.ts` — বর্তমানে ব্যবহৃত ছবির registry; Pexels URL এবং image key এখানে আছে।
- `public/audio/` — নিজের MP3 background music ও audio clips রাখার জায়গা।
- `src/config/audio.ts` — কোন অডিও চলবে, playlist-এর ক্রম, volume ও loop সেটিংস।
- `src/components/BackgroundAudio.tsx` — ছোট, discreet background audio control; প্রথম user interaction-এর পর অডিও চালায়।
- `public/images/` — নিজের ছবি রাখার নির্দিষ্ট জায়গা।
- **গুরুত্বপূর্ণ:** শুধু `public/images/`-এ ছবি upload করলেই ওয়েবসাইটে ছবি বদলাবে না। `src/config/images.ts`-এ সংশ্লিষ্ট key-এর URL `/images/ফাইলের-নাম.jpg` করতে হবে।

### লেখা ও বিয়ের তথ্য
- `src/config/weddingConfig.json` — বর-কনের নাম, পরিবার, ঠিকানা, অনুষ্ঠান, তারিখ, নিমন্ত্রণের লেখা ও শেষের section-এর তথ্য।
- `src/data/weddingData.ts` — JSON config পড়ে section-গুলোর জন্য image ও data প্রস্তুত করে।

### Navigation ও পেজ
- `src/config/navigation.ts` — উপরের stamp navigation-এর নাম, রং, icon ও section ID।
- `src/components/StampNav.tsx` — stamp navigation UI।
- `src/sections/CoverSection.tsx` — শুভ বিবাহ cover।
- `src/sections/PersonSection.tsx` — কনে ও বরের পরিচিতি এবং reveal animation।
- `src/sections/GatachhoraSection.tsx` — গাঁটছড়া section।
- `src/sections/DuibariSection.tsx` — দুই বাড়ি section।
- `src/sections/OnushthanSection.tsx` — অনুষ্ঠান carousel/slider।
- `src/sections/NibedonSection.tsx` — সবিনয় নিবেদন।
- `src/sections/DinkhonSection.tsx` — দিনক্ষণ ও schedule।
- `src/sections/AshbenSection.tsx` — আসবেন কিন্তু final section।

### Decoration ও behavior
- `src/components/decor.tsx` — reusable decorative elements, reveal effects ও visual components।
- `src/hooks/useReveal.ts` — scroll reveal hook।
- `src/App.tsx` — সব section জোড়া লাগায়, active navigation এবং scroll navigation পরিচালনা করে।
- `src/index.css` — global styling ও animation classes।

## নিজের ছবি যোগ করার নিয়ম

1. `public/images/` ফোল্ডারে ছবি upload করুন।
2. উপরের তালিকার মতো একই filename ব্যবহার করুন; বড়/ছোট হাতের অক্ষর হুবহু মিলতে হবে।
3. তারপর `src/config/images.ts`-এ সংশ্লিষ্ট key-এর `base`, `portrait`, `preview` path বদলান।
4. উদাহরণ:

```ts
bride: {
  base: '/images/bride.jpg',
  portrait: '/images/bride.jpg',
  preview: '/images/bride.jpg',
},
```

5. Save/Commit করে Preview দেখুন।

## Wedding content বদলানোর নিয়ম

নাম, তারিখ, পরিবার, ঠিকানা, অনুষ্ঠান ও invitation text বদলাতে `src/config/weddingConfig.json` edit করুন। ছবি বদলানোর কাজ `src/config/images.ts`-এ। Navigation title/order বদলাতে `src/config/navigation.ts` edit করতে হয়।

## GitHub-এ upload

ZIP extract করে `project` ফোল্ডারের **ভেতরের সব ফাইল ও ফোল্ডার** repository root-এ upload করবেন। `project` নামে আরেকটি nested folder-এর ভিতরে সব রেখে দেবেন না, যদি repository root-এই website চালাতে চান। `node_modules/` এবং `dist/` upload করবেন না।

## Run / Build

```bash
npm install
npm run dev
npm run build
```

নোট: এই ZIP-এ আসল বর-কনের ব্যক্তিগত ছবি অন্তর্ভুক্ত নেই। `public/images/` ফোল্ডারটি প্রস্তুত রাখা হয়েছে; আপনার ছবিগুলো নিজে upload করতে হবে। বর্তমান `images.ts` এখনো Pexels image URL ব্যবহার করে, তাই নিজের ছবি বসাতে ওই registry update করতে হবে।


## Background music / audio clips যোগ করার নিয়ম

1. MP3 ফাইল `public/audio/` ফোল্ডারে upload করুন।
2. `src/config/audio.ts` খুলে `AUDIO_PLAYLIST`-এ ফাইলের path যোগ করুন। উদাহরণ:

```ts
export const AUDIO_PLAYLIST = [
  { src: '/audio/wedding-background.mp3', title: 'Wedding Background Music' },
  { src: '/audio/shehnai.mp3', title: 'Shehnai' },
] as const;
```

3. একাধিক অডিও দিলে একটি শেষ হলে পরেরটি চলবে; playlist শেষে আবার প্রথমটি শুরু হবে।
4. ওয়েবসাইটে প্রথমবার visitor tap/click করার পর ব্যাকগ্রাউন্ড অডিও শুরু হবে। ছোট music control থেকে Pause/Play এবং Mute করা যাবে।
5. Browser autoplay policy-এর কারণে visitor-এর প্রথম interaction-এর আগে শব্দসহ autoplay নিশ্চিত করা যায় না।
6. নিজের তৈরি বা ব্যবহারের অনুমতি আছে এমন অডিও ব্যবহার করুন।

## অডিও ফাইলের নির্দিষ্ট নাম

`public/audio/` ফোল্ডারে নিচের MP3 ফাইলগুলো রাখুন:

```text
public/audio/
├── README-BN.txt
├── 01-opening.mp3
├── 02-bride-entry.mp3
├── 03-groom-entry.mp3
├── 04-wedding-moments.mp3
└── 05-finale.mp3
```

অডিওর ক্রম বদলাতে `src/config/audio.ts`-এর `AUDIO_PLAYLIST`-এ লাইনগুলোর ক্রম বদলান।
নতুন ক্লিপ যোগ করতে একই ফাইলে `{ src: '/audio/নাম.mp3', title: 'Clip title' }` যোগ করুন
এবং MP3 ফাইলটি `public/audio/`-এ upload করুন। ফাইলের নাম ও বড়/ছোট হাতের অক্ষর
হুবহু মিলতে হবে। প্রথম user tap/click-এর আগে browser সাধারণত শব্দসহ autoplay আটকায়।
