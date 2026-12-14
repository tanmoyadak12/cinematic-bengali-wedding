# Cinematic Bengali Wedding — সম্পূর্ণ ফাইল গাইড (বাংলা)

এই ZIP-এ ওয়েবসাইটের মূল React + TypeScript + Vite source code আগে থেকেই আছে। ফোল্ডার/ফাইল নতুন করে বানানোর দরকার নেই। নিচের নিয়মে শুধু নিজের ছবি, অডিও এবং অনুষ্ঠানের তথ্য বসাবেন।

## 1) সম্পূর্ণ Project Structure

```text
cinematic-bengali-wedding-github/
├── public/
│   ├── images/                 # নিজের JPG/PNG ছবি রাখবেন
│   │   ├── README-BN.txt
│   │   └── .gitkeep
│   └── audio/                  # নিজের MP3 অডিও ক্লিপ রাখবেন
│       └── README-BN.txt
├── src/
│   ├── components/
│   │   ├── BackgroundAudio.tsx # ব্যাকগ্রাউন্ড অডিও প্লেয়ার ও কন্ট্রোল
│   │   ├── StampNav.tsx        # স্ট্যাম্প Navigation
│   │   └── decor.tsx           # সাজসজ্জার reusable component
│   ├── config/
│   │   ├── images.ts           # সব ছবির path/URL mapping
│   │   ├── audio.ts            # অডিও playlist ও volume
│   │   ├── navigation.ts      # Navigation item ও section config
│   │   └── weddingConfig.json  # নাম, তারিখ, পরিবার, অনুষ্ঠান, venue
│   ├── data/
│   │   └── weddingData.ts      # config থেকে section-এ data সরবরাহ
│   ├── hooks/
│   │   └── useReveal.ts        # scroll reveal animation helper
│   ├── sections/
│   │   ├── CoverSection.tsx
│   │   ├── PersonSection.tsx
│   │   ├── GatachhoraSection.tsx
│   │   ├── DuibariSection.tsx
│   │   ├── OnushthanSection.tsx
│   │   ├── NibedonSection.tsx
│   │   ├── DinkhonSection.tsx
│   │   └── AshbenSection.tsx
│   ├── types/
│   │   └── wedding.ts          # TypeScript data type
│   ├── App.tsx                 # সব section একসঙ্গে যুক্ত
│   ├── index.css               # মূল design, responsive ও animation CSS
│   ├── main.tsx                # React app entry point
│   └── vite-env.d.ts
├── .bolt/                      # Bolt project instruction/context
├── index.html                  # browser page metadata
├── package.json                # dependency ও run command
├── package-lock.json           # dependency lock
├── vite.config.ts              # Vite config
├── tailwind.config.js          # Tailwind config
├── postcss.config.js
├── tsconfig.json
├── tsconfig.app.json
├── tsconfig.node.json
├── eslint.config.js
├── .gitignore
├── README-BN.md                # project চালানোর বাংলা নির্দেশিকা
└── PROJECT-STRUCTURE-BN.md     # এই ফাইল
```

## 2) ছবি কোথায় রাখবেন

ছবি রাখবেন `public/images/` ফোল্ডারে। ফাইলের নাম ও extension হুবহু রাখুন:

```text
public/images/
├── bride.jpg
├── groom.jpg
├── couple.jpg
├── biye.jpg
├── mehndi.jpg
├── gayeHolud.jpg
├── boubhat.jpg
├── reception.jpg
├── aiburo.jpg
├── brideHome.jpg
├── groomHome.jpg
├── nibedon.jpg
└── ashben.jpg
```

**গুরুত্বপূর্ণ:** শুধু ছবি upload করলেই বর্তমান website-এর ছবি বদলাবে না। `src/config/images.ts`-এ প্রতিটি key-এর `base`, `portrait`, `preview` URL-কে নিচের local path-এ বদলাতে হবে। উদাহরণ:

```ts
bride: {
  base: '/images/bride.jpg',
  portrait: '/images/bride.jpg',
  preview: '/images/bride.jpg',
},
```

একইভাবে `groom`-এর জন্য `/images/groom.jpg`, `couple`-এর জন্য `/images/couple.jpg` ইত্যাদি বসাবেন। `images.ts`-এর key spelling/capitalization বদলাবেন না: `gayeHolud`, `brideHome`, `groomHome`।

## 3) অডিও কোথায় রাখবেন

MP3 রাখবেন `public/audio/` ফোল্ডারে:

```text
public/audio/
├── 01-opening.mp3
├── 02-bride-entry.mp3
├── 03-groom-entry.mp3
├── 04-wedding-moments.mp3
└── 05-finale.mp3
```

Playlist-এর ক্রম/শিরোনাম/Volume বদলাবেন `src/config/audio.ts` ফাইলে। এই ফাইলে path আগে থেকেই লেখা আছে। নিজের MP3 ফাইলের নাম একদম একই রাখুন। এই ZIP-এ MP3 গান দেওয়া নেই; নিজের তৈরি বা ব্যবহারের অনুমতি থাকা অডিও যোগ করতে হবে। Browser autoplay policy-এর কারণে প্রথম user tap/click-এর পর অডিও শুরু হবে।

## 4) নাম, তারিখ, পরিবার, অনুষ্ঠান ও ঠিকানা

`src/config/weddingConfig.json` সম্পাদনা করুন। সেখানে এই অংশগুলো আছে:

- `cover`: প্রথম পৃষ্ঠার শিরোনাম ও বিয়ের তারিখ
- `bride`: কনের নাম, পরিচয়, বাবা-মা, পরিবার, quote ও photo key
- `groom`: বরের নাম, পরিচয়, বাবা-মা, পরিবার, quote ও photo key
- `couple`: couple photo key
- `families`: দুই পরিবারের তথ্য
- `events`: আইবুড়োভাত, মেহেন্দি, গায়ে হলুদ, বিয়ে, বৌভাত, রিসেপশন ইত্যাদি
- `invitation`: নিমন্ত্রণের লেখা
- `schedule`: বিয়ে/রিসেপশনের তারিখ, সময় ও venue
- `finale`: শেষ পৃষ্ঠার লেখা ও button

JSON সম্পাদনার সময় comma, quotation mark এবং bracket ঠিক রাখবেন। কোনো key মুছবেন না; শুধু value বদলাবেন।

## 5) কোন ফাইল অকারণে পরিবর্তন করবেন না

- `src/App.tsx`: সব section ও audio/navigation যুক্ত করে।
- `src/sections/*.tsx`: প্রতিটি পৃষ্ঠার layout ও interaction।
- `src/components/BackgroundAudio.tsx`: audio player behaviour।
- `src/index.css`: design, animation, mobile/desktop styling।
- `package.json` ও `package-lock.json`: dependency management।

শুধু ছবি/তথ্য/অডিও বদলাতে হলে আগে সংশ্লিষ্ট config ও `public` ফোল্ডার ব্যবহার করুন।

## 6) GitHub-এ আপলোড

1. ZIP extract করুন।
2. Repository-র root-এ এই project-এর ভিতরের সব ফাইল ও folder upload করুন; outer ZIP upload করবেন না।
3. `public/images/` এবং `public/audio/`-এর নিজের media file-ও upload করুন।
4. Commit message উদাহরণ: `Add wedding photos and audio assets`।

## 7) Local test

কম্পিউটারে project folder খুলে terminal-এ চালান:

```bash
npm install
npm run typecheck
npm run build
npm run dev
```

Build সফল হলে website deploy করার জন্য প্রস্তুত।
