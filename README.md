# SHUBHAM AI

একটা প্রাইভেট, পাসওয়ার্ড-প্রোটেক্টেড AI চ্যাট অ্যাপ — নিজের কম্পিউটারে বা সার্ভারে চালানোর জন্য।

## যা লাগবে (Requirements)
- [Node.js](https://nodejs.org) (version 18 বা তার বেশি)
- একটা Anthropic API key — https://console.anthropic.com থেকে ফ্রিতে অ্যাকাউন্ট খুলে নেওয়া যায়
  (⚠️ এই API ব্যবহার করলে Anthropic-এর pricing অনুযায়ী চার্জ হবে — খরচের হিসাব console.anthropic.com-এ দেখতে পারবে)

## সেটআপ (Setup)

1. এই ফোল্ডারে টার্মিনাল/কমান্ড প্রম্পট খোলো, তারপর:
   ```
   npm install
   ```

2. `.env.example` ফাইলটার নাম পাল্টে `.env` করো, তারপর ওর ভেতরে তোমার real API key বসাও:
   ```
   ANTHROPIC_API_KEY=sk-ant-xxxxxxxxxxxxxxxx
   PORT=3000
   ```

3. সার্ভার চালু করো:
   ```
   npm start
   ```

4. ব্রাউজারে খোলো: **http://localhost:3000**

## লগইন
- Name: `SHUBHAM`
- Password: `8877`

## কেন backend লাগলো?
API key কখনও browser-এর কোডে সরাসরি রাখা যায় না — যে কেউ Inspect Element দিয়ে সেটা দেখে ও চুরি করে ফেলতে পারবে।
তাই এই `server.js` ফাইলটা key-টা নিরাপদে সার্ভারে রাখে, আর ব্রাউজার থেকে আসা প্রতিটা মেসেজ এটাই Anthropic-এর কাছে পাঠায়।

## অন্য কোথাও হোস্ট করতে চাইলে
Render, Railway, Vercel (serverless function দিয়ে), বা নিজের VPS-এ এই পুরো ফোল্ডারটা deploy করা যাবে —
শুধু `ANTHROPIC_API_KEY` environment variable হিসেবে সেট করে দিতে হবে, `.env` ফাইলটা আপলোড না করে।
