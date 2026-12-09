<p align="center">
  <a href="https://dsc-uhamka.vercel.app" target="_blank" rel="noopener noreferrer">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="./docs/media/banner-dark.png" />
      <source media="(prefers-color-scheme: light)" srcset="./docs/media/banner-light.png" />
      <img src="./docs/media/banner-dark.png" alt="DSC UHAMKA — Learn. Build. Belong." width="100%" />
    </picture>
  </a>
</p>

<div align="center">

# 🌐 DSC UHAMKA — Modern Community Web Platform

**Developer Student Clubs Universitas Muhammadiyah Prof. DR. HAMKA (FTII)**  
*Editorial Google Clarity × Antigravity Micro-Interactions × Hardened Full-Stack Next.js 15*

<p>
  <a href="https://dsc-uhamka.vercel.app"><img src="https://img.shields.io/badge/Live_Demo-dsc--uhamka.vercel.app-1A73E8?style=for-the-badge&logo=vercel&logoColor=white" alt="Live Demo" /></a>
  <a href="https://discord.com/invite/ew8JcEjr6D"><img src="https://img.shields.io/badge/Discord-Join_Community-5865F2?style=for-the-badge&logo=discord&logoColor=white" alt="Discord" /></a>
  <a href="https://www.youtube.com/@GDSCUhamka"><img src="https://img.shields.io/badge/YouTube-@GDSCUhamka-EA4335?style=for-the-badge&logo=youtube&logoColor=white" alt="YouTube" /></a>
</p>

<p>
  <img src="https://img.shields.io/badge/Next.js-15.5_App_Router-000000?style=flat-square&logo=next.js" alt="Next.js 15.5" />
  <img src="https://img.shields.io/badge/React-19.1-149ECA?style=flat-square&logo=react&logoColor=white" alt="React 19" />
  <img src="https://img.shields.io/badge/TypeScript-5.8-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript 5.8" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind CSS v4" />
  <img src="https://img.shields.io/badge/Motion-Lenis_%2B_GSAP_%2B_Framer-34A853?style=flat-square" alt="Motion Stack" />
  <img src="https://img.shields.io/badge/AI-Google_Gemini-4285F4?style=flat-square&logo=googlegemini&logoColor=white" alt="Google Gemini" />
  <img src="https://img.shields.io/badge/Security-Strict_CSP_Nonce-FBBC04?style=flat-square&logo=shield&logoColor=black" alt="Strict CSP Nonce" />
  <img src="https://img.shields.io/badge/License-MIT-22C55E?style=flat-square" alt="MIT License" />
</p>

<p>
  <a href="#-video-demonstrasi">Video Demo</a> •
  <a href="#-galeri-tampilan-light--dark-mode">Galeri UI</a> •
  <a href="#-fitur-unggulan">Fitur Unggulan</a> •
  <a href="#%EF%B8%8F-arsitektur--keamanan">Arsitektur & Keamanan</a> •
  <a href="#-panduan-memulai-lokal">Setup Lokal</a> •
  <a href="#%EF%B8%8F-deployment-vercel">Deploy Vercel</a>
</p>

</div>

---

## 🎬 Video Demonstrasi

> **30-Second Editorial Kinetic Product Showreel (`1920×1080`, `120 BPM`)** — menampilkan transisi *Light ↔ Dark Mode*, 3 pilar divisi (*The Pixels*, *The Vectors*, *The Cyphers*), arsip 7 kegiatan + dokumentasi YouTube/Drive, asisten AI **Ask DSC** berbasis Gemini, serta sistem animasi 4 lapis (*Lenis + GSAP + Framer Motion + Canvas*).

<!--
  =============================================================================
  SLOT VIDEO DEMO GITHUB NATIVE PLAYER (TINGGAL DRAG & DROP!)
  1. Buka README.md ini di web GitHub lalu klik ikon Pensil (Edit this file).
  2. Drag & drop file: docs/media/dsc-uhamka-demo.mp4 (< 10 MB) ke area bawah ini.
  3. Ganti blok <table> pratinjau di bawah dengan URL https://github.com/user-attachments/assets/...
     yang otomatis muncul dari GitHub — maka video player MP4 native langsung aktif!
  =============================================================================
-->

<div align="center">
  <a href="https://dsc-uhamka.vercel.app" target="_blank" rel="noopener noreferrer">
    <img src="./docs/media/banner-dark.png" alt="Pratinjau Video Demonstrasi DSC UHAMKA (Drag & drop docs/media/dsc-uhamka-demo.mp4 di GitHub Editor)" width="92%" />
  </a>
  <br />
  <sub>
    🎬 <em>Siap di-embed sebagai GitHub Native Video Player:</em> drag &amp; drop file <code>docs/media/dsc-uhamka-demo.mp4</code> (&lt; 10 MB, dibuat dengan <a href="https://www.remotion.dev/">Remotion</a>) langsung di editor web GitHub untuk mengganti pratinjau di atas.
  </sub>
</div>

---

## 📸 Galeri Tampilan (Light & Dark Mode)

Seluruh antarmuka dirancang memenuhi rasio kontras aksesibilitas **WCAG AA (`>= 4.5:1`)** baik pada mode terang maupun mode gelap, dengan penyimpanan preferensi tema persisten tanpa *hydration mismatch*.

### 🖥️ Desktop Experience — Light Mode vs Dark Mode

| Halaman | ☀️ Light Mode | 🌙 Dark Mode |
| :--- | :---: | :---: |
| **Homepage (`/`)**<br>Hero dinamis, Impact Metrics, & Ambient Canvas | <img src="./docs/media/home-light.png" alt="Homepage Light Mode" width="420" /> | <img src="./docs/media/home-dark.png" alt="Homepage Dark Mode" width="420" /> |
| **Events Hub (`/events`)**<br>Filter periode, divisi, & *Fuzzy Search* (`<= 1` typo) | <img src="./docs/media/events-light.png" alt="Events Hub Light Mode" width="420" /> | <img src="./docs/media/events-dark.png" alt="Events Hub Dark Mode" width="420" /> |
| **Divisions (`/divisions`)**<br>Tab interaktif *The Pixels*, *The Vectors*, *The Cyphers* | <img src="./docs/media/divisions-light.png" alt="Divisions Light Mode" width="420" /> | <img src="./docs/media/divisions-dark.png" alt="Divisions Dark Mode" width="420" /> |
| **Core Team (`/team`)**<br>Lead Spotlight & direktori 20 pengurus inti | <img src="./docs/media/team-light.png" alt="Core Team Light Mode" width="420" /> | <img src="./docs/media/team-dark.png" alt="Core Team Dark Mode" width="420" /> |

### 🤖 Sorotan Fitur Interaktif (Event Documentation & Ask DSC AI)

| 📅 Event Split-View, Galeri & Dokumentasi Media (`/events/[slug]`) | ✨ Ask DSC — Gemini AI Assistant (`POST /api/chatbot`) |
| :---: | :---: |
| <img src="./docs/media/event-detail-dark.png" alt="Event Split View Detail" width="460" /> | <img src="./docs/media/chatbot-dark.png" alt="Ask DSC Gemini AI Chatbot" width="460" /> |

### 📱 Responsive Mobile Experience (`390 × 844`)

| Home (Light) | Home (Dark) | Events Hub (Dark) | Core Team (Light) |
| :---: | :---: | :---: | :---: |
| <img src="./docs/media/mobile-home-light.png" alt="Mobile Home Light" width="195" /> | <img src="./docs/media/mobile-home-dark.png" alt="Mobile Home Dark" width="195" /> | <img src="./docs/media/mobile-events-dark.png" alt="Mobile Events Dark" width="195" /> | <img src="./docs/media/mobile-team-light.png" alt="Mobile Team Light" width="195" /> |

---

## ✨ Fitur Unggulan

### 1. 🏠 Editorial Homepage & Global Ergonomics (`/`)
- **Interactive Hero & Impact Metrics:** Frasa judul dinamis (*rotating word animation*) dan kartu pencapaian nyata komunitas (**272+ anggota aktif**, **29 kegiatan & study jam**, **3 divisi inti**, **100% gratis tanpa formulir**).
- **Full-Color Infinite Partner Marquee:** Slider logo mitra resmi (*Google Student Ambassadors*, *Kretya Studio*, *Shinji Sho*, *Data Science Indonesia*, *ACT*) yang terus bergerak halus dengan penyesuaian kontras khusus di Dark Mode.
- **Command Palette (`Ctrl+K` / `⌘K`):** Navigasi cepat berbasis keyboard ke seluruh rute halaman dan katalog kegiatan.

### 2. 📅 Events Hub & Arsip 7 Kegiatan Lengkap (`/events` & `/events/[slug]`)
- **Fuzzy Search:** Pencarian cepat dengan toleransi salah ketik 1 karakter (jarak Levenshtein `<= 1` untuk kata `>= 4` huruf), filter tab periode (*All, Upcoming, Past*), serta *division pills*.
- **Halaman Detail Split-View:** Checklist persiapan interaktif, timeline agenda (`WIB / UTC+7`), galeri foto dengan *lightbox* modal, kartu **Event Documentation** (rekaman YouTube + highlight video/folder Google Drive dengan thumbnail WebP lokal), serta *Sticky Registration Rail* dengan tautan **Add to Google Calendar (`Asia/Jakarta`)**.

### 3. 🤖 Asisten AI "Ask DSC" Berbasis Google Gemini (`POST /api/chatbot`)
- Dibekali pengetahuan lengkap DSC UHAMKA (profil kampus FTII Ciracas, daftar PIC 3 divisi, FAQ, seluruh katalog event, dan tautan media sosial aktif yang dapat diklik lewat parser Markdown).
- Dilindungi **Guardrail 2 Lapis**: pre-filter **22 pola regex** untuk topik sensitif/negatif sebelum memanggil API Gemini, verifikasi `isSameOrigin`, batas payload stream **8 KB** (`1–2.000` karakter), dan *rate limiting* `10 req/menit/IP`.

### 4. 🔐 Layanan Komunitas Terintegrasi (`/roadmap`, `/certificates`, `/content`)
- **Learning Roadmap (`/roadmap`):** Jalur belajar mandiri 4 tahap (`Stage 01`–`Stage 04`) dengan filter status dan navigasi keyboard.
- **E-Certificate Verification (`/certificates`):** Validasi UUID sertifikat melalui **Supabase PostgreSQL RLS** dan fungsi `SECURITY DEFINER` `verify_certificate(uuid)` yang hanya menampilkan `id` & tanggal terbit (tidak pernah mengekspos email peserta).
- **Headless Google Sheets CMS (`/content` & `/content/[slug]`):** Sinkronisasi atomik catatan komunitas dari spreadsheet ke JSON tervalidasi yang dirender aman sebagai teks biasa (*React-escaped*).
- **Dynamic Open Graph Images (`/api/og/[slug]`):** Generator otomatis kartu sosial PNG `1200×630` di Edge Runtime untuk setiap halaman dan kegiatan.

### 5. 🎞️ Sistem Animasi 4-Lapis (`motion-system.tsx` & `ambient-motion.tsx`)
Seluruh animasi otomatis menghormati preferensi aksesibilitas `prefers-reduced-motion: reduce`:
1. **Lenis Smooth Scroll:** Inersia gulir halus yang tersinkronisasi langsung ke `gsap.ticker` dan mengecualikan area scroll internal modal/chat.
2. **GSAP + ScrollTrigger (`SplitHeading`):** Animasi kemunculan judul kata demi kata dengan kompensasi *descender* agar huruf `g, j, p, q, y` tidak terpotong.
3. **Framer Motion v12 (`MotionCard`):** Transisi masuk berurutan (*staggered reveal*), indikator tab meluncur (`layoutId`), serta respon pegas (*spring hover*).
4. **Ambient Motion Canvas:** Kanvas partikel 4 warna Google (30 FPS) yang bereaksi lembut pada kursor dan jeda otomatis saat tab tidak aktif.

---

## 🏗️ Arsitektur & Keamanan

Berbeda dari situs statis biasa, aplikasi ini berjalan sebagai **Next.js 15 Dynamic Server (`export const dynamic = 'force-dynamic'`)** agar setiap request mendapatkan **CSP nonce kriptografis yang unik** sekaligus mengeksekusi API backend dengan aman.

```mermaid
flowchart LR
    User["Browser Pengunjung"] --> MW["middleware.ts\nGenerate CSP Nonce + Strict Headers"]
    MW --> App["Next.js 15 App Router\n(force-dynamic SSR)"]
    App --> UI["UI & 4-Layer Motion\nLenis · GSAP · Motion · Canvas"]
    App --> API["5 API Routes\nsrc/lib/api.ts Guard & RateLimit"]
    API --> Gemini["Google Gemini API\n(Ask DSC)"]
    API --> Supa["Supabase Postgres\n(RLS + verify_certificate RPC)"]
    API --> Redis["Upstash Redis REST\n(SHA-256 IP Counters)"]
    API --> OG["next/og Edge\n(PNG 1200×630)"]
    API --> Google["Google Drive / Sheets API"]
```

### Rangkuman Pertahanan Keamanan (*Defense-in-Depth*)
- **Strict Per-Request CSP Nonce ([src/middleware.ts](./src/middleware.ts)):** `script-src 'self' 'nonce-...' 'strict-dynamic'`, `img-src 'self' data: blob:`, `object-src 'none'`, `frame-ancestors 'none'`, dan `upgrade-insecure-requests` di produksi.
- **HTTP Hardening Headers ([next.config.ts](./next.config.ts)):** `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`, `Strict-Transport-Security`, dan `X-XSS-Protection: 0`.
- **Anti-DoS & Sanitasi Error ([src/lib/api.ts](./src/lib/api.ts)):** Stream reader berbatas `8 KB`, hashing IP `SHA-256` pada rate limiter Upstash Redis (*fail-closed* `503` pada endpoint sertifikat di produksi), dan sanitasi pesan error upstream (`502`).

> Untuk rincian teknis lengkap setiap layanan, baca **[IMPLEMENTATION.md](./IMPLEMENTATION.md)**.

---

## 🛠️ Tech Stack

| Lapisan | Teknologi | Peran Utama |
| :--- | :--- | :--- |
| **Framework & Runtime** | Next.js `15.5` (App Router SSR), Node.js `22+` | Rendering dinamis ber-nonce, API routes, & Edge OG |
| **UI & Styling** | React `19.1`, TypeScript `5.8`, Tailwind CSS `v4`, Radix UI | Komponen aksesibel (Dialog, Accordion) & token tema Light/Dark |
| **Animasi** | Lenis `1.3`, GSAP `3.15` (`ScrollTrigger`), Framer Motion `12` | Smooth scroll, word reveal, spring cards, & ambient canvas |
| **AI & Layanan Cloud** | Google Gemini REST API, Supabase RLS, Upstash Redis, Google Sheets/Drive | Chatbot komunitas, cek e-sertifikat, rate limiting, & CMS |
| **Media & Font** | Sharp `0.35`, `@fontsource-variable` (*Plus Jakarta Sans* & *Inter*) | Optimasi 78 aset WebP + base64 LQIP (`CLS = 0`) & font lokal |
| **Pengujian & CI** | Node `tsx --test` (13 unit/service tests), Playwright E2E, GitHub Actions | Validasi kontras WCAG AA, keamanan API, CMS, & E2E browser |

---

## 📁 Struktur Direktori

```text
├── .github/workflows/ci.yml           # CI GitHub Actions (test, build, typecheck di Node 22)
├── docs/
│   ├── media/                         # Banner Light/Dark, Social Preview (1280×640), & Screenshots
│   ├── CONTENT-SOURCES.md             # Audit sumber data & aset komunitas
│   └── RETOUCH-VALIDATION.md          # Laporan validasi visual & kualitas aset
├── public/
│   ├── images/                        # Aset sumber (poster, foto tim, dokumentasi)
│   └── optimized/                     # 78 aset WebP hasil kompresi otomatis Sharp
├── scripts/
│   ├── prepare-images.mjs             # Pipeline kompresi WebP & generator base64 LQIP
│   ├── sync-cms.mjs                   # Sinkronisasi atomik Headless CMS Google Sheets
│   ├── capture-readme-media.mjs       # Auto-capture 16 screenshot Desktop & Mobile (Light/Dark)
│   ├── generate-banners.mjs           # Generator Hero Banner adaptif & GitHub Social Preview
│   └── verify-services.mjs            # Suite pengujian Playwright E2E (CSP nonce, OG, mobile)
├── src/
│   ├── app/
│   │   ├── api/                       # 5 Endpoints: chatbot, certificate/verify, og, drive, content
│   │   ├── certificates/              # Halaman verifikasi e-sertifikat (/certificates)
│   │   ├── content/                   # Halaman catatan komunitas CMS (/content & /content/[slug])
│   │   ├── divisions/                 # Halaman 3 pilar divisi (/divisions)
│   │   ├── events/                    # Halaman katalog & detail event (/events & /events/[slug])
│   │   ├── faq/                       # Halaman FAQ interaktif (/faq)
│   │   ├── roadmap/                   # Halaman jalur belajar (/roadmap)
│   │   ├── team/                      # Halaman direktori 20 pengurus (/team)
│   │   ├── layout.tsx                 # Root layout SSR (force-dynamic, nonce, fonts, Shell)
│   │   └── page.tsx                   # Halaman utama (/)
│   ├── components/
│   │   ├── layout/shell.tsx           # Floating Navbar, Command Palette (⌘K), Theme & Join Modal
│   │   ├── ui/motion-system.tsx       # Lenis SmoothScroll, GSAP SplitHeading, Framer MotionCard
│   │   ├── ui/ambient-motion.tsx      # Background Canvas 4-color particle flow
│   │   ├── ChatbotWidget.tsx          # Dialog AI "Ask DSC" + parser tautan Markdown
│   │   └── ...                        # Komponen halaman (home, events, divisions, team, faq, dll.)
│   ├── content/                       # Data lokal terkurasi (events, team, faq, roadmap, assets)
│   ├── lib/                           # Helper keamanan API, tanggal WIB, kalender, Supabase, Drive
│   └── middleware.ts                  # Pembangkitan CSP nonce dinamis per-request
├── supabase/migrations/               # Migrasi SQL tabel certificates + RLS + RPC verify_certificate
├── tests/                             # 13 Unit & Service tests (content, contrast, events, services)
├── .env.example                       # Template variabel environment (JANGAN commit .env.local!)
├── IMPLEMENTATION.md                  # Panduan arsitektur, keamanan, & setup layanan lengkap
└── next.config.ts                     # Konfigurasi Next.js server & HTTP security headers
```

---

## 🚀 Panduan Memulai (Lokal)

### Prasyarat
- **Node.js `>= 22.0.0`** dan **npm `>= 10`**

### 1. Kloning & Instalasi
```bash
git clone https://github.com/Firdaus-Firmansyah/dsc-uhamka-redesign.git
cd dsc-uhamka-redesign
npm ci
```

### 2. Konfigurasi Environment Variables
Salin template `.env.example` menjadi `.env.local`, lalu isi nilai sesuai layanan yang ingin diaktifkan secara lokal:
```bash
cp .env.example .env.local
```
> [!IMPORTANT]
> **Jangan pernah melakukan commit file `.env.local` atau file kunci di folder `secrets/` ke GitHub.** Keduanya sudah otomatis dikecualikan di `.gitignore` dan `.vercelignore`.

### 3. Jalankan Server Pengembangan
```bash
npm run dev
```
Buka [http://localhost:3000](http://localhost:3000) di browser Anda.

### 4. Pengujian & Build Produksi
```bash
# 1. Jalankan 13 unit & service tests (WCAG contrast, events, CMS, API security)
npm test

# 2. Verifikasi strict TypeScript
npm run typecheck

# 3. Build produksi Next.js server
npm run build
npm start

# 4. (Opsional) Jalankan verifikasi E2E Playwright terhadap server lokal port 3000
npx playwright install chromium
npm run test:e2e
```

---

## ☁️ Deployment Vercel

Website ini berjalan sebagai **Next.js Server Native** di Vercel (bukan *static export*, karena API Routes dan CSP nonce per-request membutuhkan server runtime).

1. Masuk ke [Vercel Dashboard](https://vercel.com/) → **Add New → Project** → impor repositori ini.
2. Biarkan preset otomatis **Next.js** (jangan menimpa *Output Directory* ke `out`).
3. Tambahkan variabel produksi pada **Settings → Environment Variables**:
   - **Wajib untuk produksi & Chatbot:** `SITE_URL`, `GEMINI_API_KEY`, `GEMINI_MODEL`
   - **Opsional (Verifikasi Sertifikat & Rate Limit):** `SUPABASE_URL`, `SUPABASE_ANON_KEY`, `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN`
   - **Opsional (Headless CMS Google Sheets):** `GOOGLE_SHEET_ID`, `GOOGLE_SERVICE_ACCOUNT_JSON`
4. Klik **Deploy** — aplikasi langsung aktif dengan HTTPS, Edge OG Image, dan rotasi CSP nonce otomatis.

---

## 📝 Manajemen Konten & Regenerasi Media

| Kebutuhan | Lokasi / Perintah |
| :--- | :--- |
| **Edit Kegiatan / Tim / FAQ / Roadmap** | Sunting `src/content/events.json`, `team.json`, `faq.json`, atau `roadmap.json` (zona waktu WIB `+07:00`). |
| **Optimasi Gambar Baru ke WebP + LQIP** | Letakkan gambar sumber di `public/images/`, lalu jalankan `npm run images`. |
| **Sinkronisasi Catatan Google Sheets** | Siapkan tab `Content` (`slug,title,description,content`) lalu jalankan `npm run cms:sync`. |
| **Refresh Screenshot & Banner README** | Jalankan `node scripts/capture-readme-media.mjs` dilanjutkan `node scripts/generate-banners.mjs`. |
| **Pasang Social Preview GitHub** | Unggah `./docs/media/social-preview.png` (`1280×640`) pada menu **GitHub Repo → Settings → Social preview**. |

---

## 👥 Tim & Lisensi

- **Komunitas:** Developer Student Clubs (DSC) Universitas Muhammadiyah Prof. DR. HAMKA — Kampus E FTII Ciracas, Jakarta Timur.
- **Divisi Inti:** *The Pixels* (UI/UX & Creative Design), *The Vectors* (Web, Mobile & AI Engineering), *The Cyphers* (Cloud, Cybersecurity & IoT), *Core Board*, & *Event/PR*.
- **Lisensi:** Dirilis di bawah lisensi **MIT**.
