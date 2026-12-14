বিয়ের ওয়েবসাইটের একাধিক Background Audio Clip এখানে রাখুন।

ফাইলের নাম হুবহু এভাবে দিন (MP3):
01-opening.mp3          — ওয়েবসাইট খোলার/প্রথম অংশের সুর
02-bride-entry.mp3      — কনের পরিচিতি
03-groom-entry.mp3      — বরের পরিচিতি
04-wedding-moments.mp3  — অনুষ্ঠান/বিয়ের অংশ
05-finale.mp3           — শেষের “আসবেন কিন্তু” অংশ

ফাইলগুলো এই ফোল্ডারেই রাখুন:
public/audio/

তারপর src/config/audio.ts-এ playlist-এর ক্রম ঠিক করুন।
এই ZIP-এ playlist entries আগে থেকেই যোগ করা আছে। সব ফাইল আপলোড না করলে
যে ট্র্যাকের ফাইল নেই সেটি চালানোর সময় error হবে। তাই ব্যবহারের আগে
সব নামের MP3 ফাইল public/audio/ ফোল্ডারে upload করুন।

অডিও চালু হবে ভিজিটরের প্রথম Tap/Click/Key interaction-এর পর।
এটি browser autoplay policy-এর নিয়ম। অডিও ব্যাকগ্রাউন্ডে চলে; ছোট
Music control থেকে Play/Pause ও Mute করা যায়।

শুধু নিজের তৈরি বা ব্যবহারের অনুমতি থাকা অডিও ব্যবহার করুন।
