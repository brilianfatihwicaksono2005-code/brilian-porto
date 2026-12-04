# Product Requirements Document (PRD) — Portofolio Brilian Fatih Wicaksono (v3)

## 1. Visi & Tujuan
Membangun website portofolio profesional bergaya **Full-Color 3D Editorial Hybrid** untuk menampilkan identitas Brilian Fatih Wicaksono sebagai Software Engineering Technology student (UGM) sekaligus Full-Stack, Mobile, IoT, dan UI/UX Developer. Portofolio menggabungkan imersi kanvas 3D interaktif penuh warna (transisi kamera & cahaya per bab saat di-scroll) dengan kepadatan informasi editorial (tipografi raksasa, marquee peran, galeri foto berwarna interaktif, showcase video proyek, dan linimasa CV lengkap).

## 2. Tech Stack
- **Framework:** Next.js 16 (App Router), React 19, TypeScript (strict)
- **Styling:** Tailwind CSS v4 (`@theme` di `globals.css`)
- **3D & WebGL:** Three.js, React Three Fiber (`@react-three/fiber`), Drei (`@react-three/drei`)
- **Motion & Smooth Scroll:** `motion/react` (Motion) + `lenis`
- **Icons:** `lucide-react`
- **Data / Backend Opsional:** `@supabase/supabase-js` (guestbook dengan fallback offline)
- **Deployment:** Vercel

## 3. Struktur Halaman & Cakupan Konten (6 Chapters)

1. **Preloader & Navigasi Global:**
   - Preloader cepat (`000`–`100`), Top Navigation Bar dengan tombol `[MOTION: ON/OFF]`, serta Bottom Chapter Rail (`01 Intro` → `06 Contact`) yang tersinkronisasi dengan scroll.
2. **Chapter .01 — Intro / Hero:**
   - Giant full-width kinetic name (`BRILIAN` / `FATIH WICAKSONO`), status `OPEN FOR WORK — 2026`, jam WIB, bio singkat, tombol CTA (`Explore Works`, `See My Resume`), kartu info cepat (UGM D-IV TRPL, GPA 3.70/4.00, Demak/Yogyakarta), dan infinite role marquee ribbon di atas kanvas 3D penuh warna.
3. **Chapter .02 — About Me:**
   - **Interactive Stacked Photo Deck** menampilkan foto profil **100% Full Color** beserta kartu highlight akademik & keahlian, berdampingan dengan narasi `RevealWords` dan tautan Resume.
4. **Chapter .03 — Tech Stack & Capabilities:**
   - Pengelompokan keahlian sesuai CV: Languages (Java, Dart, PHP, JavaScript/TypeScript, SQL, Python, HTML/CSS), Web (Next.js, REST API), Mobile (Flutter, Native Android Java), Desktop (Java Swing), Database & Architecture (MySQL, ACID, HikariCP, DAO, Singleton), UI/UX (Figma), IoT, DevOps (Git, GitHub Actions, Docker), Game Art (Unreal Engine 5, Fab), dan Computer Vision (CVAT, SAM, OpenCV).
5. **Chapter .04 — Selected Works & Project Detail Modal:**
   Semua kartu dapat diklik untuk membuka `ProjectDetailModal` lengkap (dengan tombol navigasi *Next Project* di bagian bawah modal):
   - **Smartfarm Broiler IoT & Web Dashboard (PMLD — Semester 5):** Software Developer & UI/UX Designer. Next.js real-time monitoring, REST API IoT data ingestion, multi-coop switcher suhu & amonia, live hardware-software integration testing. Dilengkapi video demo `/videos/smartfarm-broiler.mp4` (preview di kartu + pemutar ber-audio di modal).
   - **SHADOW CLASH: ARENA OF FATE (Unreal Engine 5 — Semester 5):** Game Artist (Arena Environment). Game 1v1 PvP melee lokal offline, penataan aset Fab & komposisi level map arena.
   - **Borneo Alat Berat Mobile App (Semester 4):** Front-End Mobile Developer. Aplikasi lintas platform Flutter dengan state management & UI responsif skala industri.
   - **Enterprise Java Swing Online Shop (Semester 4):** Software Engineer. Aplikasi desktop Java Swing + MySQL, pola DAO & Singleton, transaksi ACID, connection pooling HikariCP, dan audit trail admin.
   - **Thesis Defense (Pendadaran) Scheduling System – DTEDI (Semester 3):** UI/UX Designer. Prototipe interaktif Figma, pemetaan user flow & hierarki informasi.
   - **Android Online Shop App (Semester 2):** Mobile Developer. E-commerce native Android (Java), alur transaksi dasar, katalog produk, dan Android Application Lifecycle.
   - **B'OLSHOP – E-Commerce Platform (Semester 2):** Fullstack Developer. HTML, CSS, native PHP, manajemen katalog, keranjang belanja, dan CRUD data.
6. **Chapter .05 — Experience, Education & Project Timeline:**
   Menampilkan linimasa terstruktur dengan filter kategori (`All`, `Projects`, `Education & Org / Work`):
   - **Computer Vision Data Annotator (Sep–Nov 2025, 3-Month Contract):** Wind Turbine Blade Defect Detection Project (CVAT), segmentasi poligonal 14 kelas cacat (target 25 frame/jam), verifikasi multi-sudut (SS, PS, LE, TE), SAM anchors & OpenCV.
   - **Universitas Gadjah Mada (2024–Present):** D-IV Teknologi Rekayasa Perangkat Lunak (GPA 3.70/4.00).
   - **Imagamade (2024–Present):** Head of Talents & Interests Division.
   - **SMA Negeri 1 Demak (2021–2024):** Natural Sciences Track (MIPA) & **OSIS PDD (2021–2023)** dokumentasi dan video editing.
   - Seluruh proyek Semester 2–5 beserta rincian pengerjaannya.
7. **Chapter .06 — Contact & Footer:**
   - Ajakan kolaborasi, kontak (Email `brilianfatih7i@gmail.com`, LinkedIn, GitHub), guestbook opsional aman offline, dan giant wordmark footer.

## 4. Requirement Non-Fungsional
- **Performa & WebGL:** Kanvas 3D dimuat client-only (`ssr: false`) dengan `dpr` dibatasi (`[1, 1.5]`), animasi DOM khusus GPU-composited (`transform`, `opacity`, `clip-path`), video dioptimalkan (`+faststart`, `< 10MB`), dan fallback statis penuh warna saat perangkat tidak mendukung WebGL.
- **Responsivitas:** Nol horizontal overflow pada desktop (`1440px`), tablet, dan mobile (`390px`).
- **Aksesibilitas:** Kontras teks minimal WCAG AA di atas seluruh warna bab, dukungan keyboard (`ESC`, Tab, `:focus-visible`), serta kepatuhan penuh pada `prefers-reduced-motion: reduce` dan tombol `[MOTION: ON/OFF]`.
- **SEO & Metadata:** Metadata OpenGraph, Twitter Card, `robots.ts`, dan `sitemap.ts` lengkap.