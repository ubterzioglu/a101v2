# Almanya 101 🇩🇪

Almanya'da yaşayan Türk expatlar için modern, kapsamlı dijital rehber platformu.

![Next.js](https://img.shields.io/badge/Next.js-14-black?style=for-the-badge&logo=next.js)
![React](https://img.shields.io/badge/React-18-blue?style=for-the-badge&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.3-blue?style=for-the-badge&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38B2AC?style=for-the-badge&logo=tailwind-css)
![Supabase](https://img.shields.io/badge/Supabase-2.3-green?style=for-the-badge&logo=supabase)

## ✨ Özellikler

- 🏦 **Banka Seçimi** - İhtiyaçlarına en uygun bankayı bul
- 🏥 **Doktor Bul** - Türkçe konuşan doktorlar ve sağlık uzmanları
- 💰 **Maaş Hesaplama** - Brütten nete detaylı hesaplama
- 🛡️ **Sigorta Rehberi** - Sağlık, ev ve araç sigortası karşılaştırma
- 🎓 **Vatandaşlık Testi** - 300+ soruluk deneme sınavı
- 📝 **Resmi Evraklar** - Anmeldung ve diğer işlemler için rehberler
- 🏠 **Ev & Kira** - Konut rehberi ve ipuçları
- 🚗 **Araç & Ehliyet** - Ehliyet değişimi ve araç sahibi olma

## 🚀 Teknolojiler

- **Framework:** [Next.js 14](https://nextjs.org/) (App Router)
- **Language:** [TypeScript](https://www.typescriptlang.org/)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)
- **Animations:** [Framer Motion](https://www.framer.com/motion/)
- **Icons:** [Lucide React](https://lucide.dev/)
- **Database:** [Supabase](https://supabase.com/)
- **Deployment:** [Vercel](https://vercel.com/)

## 📦 Kurulum

### 1. Repoyu klonla

```bash
git clone https://github.com/username/almanya101.git
cd almanya101
```

### 2. Bağımlılıkları yükle

```bash
npm install
# veya
yarn install
# veya
pnpm install
```

### 3. Çevre değişkenlerini ayarla

```bash
cp .env.local.example .env.local
```

`.env.local` dosyasını düzenle:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### 4. Geliştirme sunucusunu başlat

```bash
npm run dev
```

Tarayıcıda [http://localhost:3000](http://localhost:3000) adresini aç.

## 🗄️ Supabase Kurulumu

1. [Supabase](https://supabase.com/)'te yeni bir proje oluştur
2. SQL Editor'de `supabase/schema.sql` içeriğini çalıştır
3. Project Settings > API'den URL ve Anon Key'i al

## 🚀 Vercel'e Deploy Etme

### 1. Vercel CLI'yi yükle

```bash
npm i -g vercel
```

### 2. Deploy et

```bash
vercel
```

### Veya GitHub Integration ile:

1. [Vercel Dashboard](https://vercel.com/dashboard)'a git
2. "Add New Project" seç
3. GitHub reposunu bağla
4. Environment variables ekle:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`

## 📁 Proje Yapısı

```
almanya101/
├── src/
│   ├── app/              # Next.js App Router
│   │   ├── globals.css   # Global styles
│   │   ├── layout.tsx    # Root layout
│   │   └── page.tsx      # Home page
│   ├── components/       # React components
│   │   ├── Navbar.tsx
│   │   ├── Hero.tsx
│   │   ├── Features.tsx
│   │   ├── HowItWorks.tsx
│   │   ├── Testimonials.tsx
│   │   ├── CTA.tsx
│   │   └── Footer.tsx
│   └── lib/              # Utility functions
│       ├── utils.ts
│       └── supabase.ts
├── supabase/
│   └── schema.sql        # Database schema
├── public/               # Static assets
├── next.config.js
├── tailwind.config.ts
└── package.json
```

## 🎨 Tasarım Sistemi

### Renkler

- **Primary:** Indigo/Purple gradient
- **Accent:** Purple (#a855f7), Pink (#ec4899), Cyan (#06b6d4), Orange (#f97316)
- **Neutral:** Slate palette

### Tipografi

- **Font:** Inter (Google Fonts)
- **Headings:** Bold, tracking-tight
- **Body:** Regular, relaxed line-height

### Animasyonlar

- Page transitions: Framer Motion
- Scroll animations: Viewport detection
- Hover effects: Transform & shadow

## 🤝 Katkıda Bulunma

1. Fork'la
2. Feature branch oluştur (`git checkout -b feature/amazing-feature`)
3. Değişikliklerini commit'le (`git commit -m 'Add amazing feature'`)
4. Branch'i push'la (`git push origin feature/amazing-feature`)
5. Pull Request aç

## 📝 Lisans

MIT License - detaylar için [LICENSE](LICENSE) dosyasına bak.

## 🙏 Teşekkürler

- Türk expat topluluğuna
- Tüm katkıda bulunanlara

---

<p align="center">
  Made with ❤️ for Türk expats in Germany
</p>
