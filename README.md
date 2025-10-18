This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

Дашбордын тойм
Энэ төслийн дашборд нь криптовалютын зах зээлийн цогц, интерактив харагдацыг хангаж, орчин үеийн Next.js/React UI ашиглан бодит цаг хугацаанд шинэчлэгддэг. Гол хэсэг, онцлогуудыг доор харуулав:
Зах зээлийн тойм

Бодит цаг хугацааны нийтлэг статистик: Дэлхийн крипто зах зээлийг нэг хараад харах—нийт 24 цагийн эзлэхүүн (сонгосон валютанд хөрвүүлсэн), Bitcoin-ийн ноёрхол, идэвхтэй хосын тоо, одоогийн зах зээлийн байдал.
Холболтын төлөв: Таны өгөгдлийн холболт идэвхтэй эсвэл офлайн байгааг харж, статистик сүүлд хэзээ шинэчлэгдсэн тухай мэдэх.
Эрүүл мэндийн үзүүлэлтүүд: Анимейшнтай төлөв картаар чиг хандлага, сэтгэл хөдлөлийг хурдан үнэлэх—жишээ нь эзлэхүүний чиг хандлага, хэлбэлзэл (дунд зэрэг/түрэмгий), сэтгэл хөдлөл (оптимист).

Зах зээлийн хүснэгт

Динамик, шүүгчтэй хүснэгт: Бүх идэвхтэй арилжаалагддаг зоосны хос (USDT) үндсэн мэдээлэлтэй: үнэ, 24 цагийн өөрчлөлт, эзлэхүүн, тус бүрт sparkline микро-график.
Ойлгомжтой шүүлтүүрүүд: Зоос хайх, дуртайгаар, нэмэгдэгч, буурэгчээр шүүх, хуудсыг хуваах.
Бодит цаг хугацааны өгөгдөл ба эрэмбэлэх: Бүх үнэ, чиг хандлага, эзлэхүүн WebSockets-ээр бодит цаг хугацаанд шинэчлэгдэнэ. Хүснэгтийн толгой дээр дарж ямар ч баганад эрэмбэлэх.
Дуртайгаа харахад хялбар: Зоосыг дуртайгаар тэмдэглэх; одны дүрс нь дуртай төлөвийг шууд солих.

Дуртай систем

Дуртай хаалт: Хаалга нээхэд бүх тэмдэглэсэн зоосыг харах, 'нэмэгдэгч' ба 'буурэгч' тоог харьцуулах, зоос арилгах эсвэл дэлгэрэнгүй харах. Статистик бодит цаг хугацаанд шинэчлэгдэнэ.
Анимейшнтай картад: Тус бүрт дуртай зоосны хариуцлагатай мэдээллийн карт—бодит цаг хугацааны үнэ, 24 цагийн PnL, жижиг чиг хандлагын шинжилгээнд sparkline график сонголттой.

Зоосны дэлгэрэнгүй модал

Зоос тус бүрийн шинжилгээ: Ямар ч зоос дээр дарвал модал гарч, сүүлийн 60 минутын түүхэн үнийн sparkline (бодит цаг хугацаанд авсан), одоогийн, хамгийн өндөр, хамгийн доогуур статистик (сонгосон валютандаа).
Дуртай солих: Одоогийн зоосыг шууд од/одгүй болгох.
Гялалзсан UI: Модал нь гар утасны найрлагатай, жигд шилжилттэй.

Технологи & UX онцлогууд

Технологи: Next.js (App Router), React, Zustand төлөвийн менежментэд, Framer Motion анимейшинд, үнийн шинэчлэлтийн WebSocket тэжээлд.
Шилдэг туршлага: Кодын сан нь модульчлагдсан, дахин ашиглагддаг анхдагч бүрэлдэхүүнүүд (Card, Table, Metric, Popover гэх мэт), i18n ба гэрэл/харанхуй сэдэв дэмждэг.
Маш интерактив: Хавар анимейшн, анимейшнтай тоо, hover/tap төлөв, жигд шилжилт бүхэнд хэрэглэсэн хамгийн сайн хэрэглэгчийн туршлагад.
Гүйцэтгэл: Хамгийн бага сааталд зохицсон, гар утас, дэлгэцэнд оновчтой.

## Dashboard Overview

The dashboard in this project provides a comprehensive, interactive view of the cryptocurrency market, updating in real-time with a modern Next.js/React UI. Here’s a breakdown of its main sections and features:

### Market Overview

- **Real-time Aggregated Stats:** View the global crypto market at a glance—total 24h volume (converted to selected currency), Bitcoin dominance, number of active pairs, and current market status.
- **Connection Status:** See if your data connection is live or offline, and when the stats were last updated.
- **Health Indicators:** Quickly gauge trends and sentiment with animated status cards, such as volume trend, volatility (e.g. moderate/turbulent), and sentiment (e.g. optimistic).

### Market Table

- **Dynamic, Filterable Table:** Contains all actively traded coin pairs (USDT) with key info: price, 24h change, volume, and sparkline micro-charts for each asset.
- **Intuitive Filters:** Search for coins, filter by favorites, gainers, or losers, and paginate results.
- **Live Data and Sorting:** All prices, trends, and volumes update live via WebSockets. Click table headers to sort by any column.
- **Favorites at a Glance:** Mark coins as favorites for prioritization; star icons toggle favorite status instantly.

### Favorites System

- **Favorites Drawer:** Open a side sheet to review all marked coins, compare 'gainers' and 'losers' counts, and remove coins or jump to their detail views. Stats update in real time.
- **Animated Cards:** Each favorite coin has a responsive info card with live price, 24h PnL, and optional sparkline chart for mini trend analysis.

### Coin Detail Modal

- **Per-Coin Analytics:** Clicking any coin reveals a modal with a historical price sparkline (last 60 min, fetched live), plus current, high, and low stats (in your chosen currency).
- **Favorite Toggle:** Instantly star/unstar the current coin.
- **Polished UI:** Modal is mobile-friendly and supports smooth transitions.

### Technology & UX Highlights

- **Tech:** Next.js (App Router), React, Zustand for state management, Framer Motion for animation, and live WebSocket feeds for price updates.
- **Best Practices:** Codebase is modular, leveraging reusable primitive components (`Card`, `Table`, `Metric`, `Popover`, etc.), supports i18n and light/dark themes.
- **Highly Interactive:** Uses spring animations, animated numbers, hover/tap states, and smooth transitions throughout for optimal user experience.
- **Performance:** Designed for minimal delays and optimized for mobile and desktop.

---

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
