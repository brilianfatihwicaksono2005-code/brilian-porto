# Design System & Architecture — Brilian Portfolio (v3: Full-Color 3D Editorial Journey)

## 1. Arah Visual & Konsep Hybrid
- **Konsep Utama:** Menggabungkan sinematika **Full-Color Scroll-Driven 3D Worlds** (terinspirasi mekanisme transisi dunia/cahaya kamera 3D ala *cosmicenterprises.co*) dengan **Kepadatan Editorial Berbasis Chapter, Tipografi Raksasa, Marquee Kinetik, dan Interactive Photo Deck** (terinspirasi struktur konten padat ala *adityazulkarnaen.xyz*).
- **Karakter:** Penuh warna (*vibrant full-color*), energik, padat isi (tidak ada ruang kosong mati di Hero/About), namun tetap terstruktur rapi untuk rekruter dan klien teknologi.
- **Elemen yang Dihapus Permanen:**
  - Tema hitam-abu monoton (Obsidian v2).
  - Background grid kotak-kotak (`AmbientPrecisionGrid`).
  - Latar gelembung/lingkaran blur (`ScrollOrbitalRings` dan CSS blur blobs).
  - Efek hitam-putih (`grayscale`) pada foto profil.

## 2. Full-Color Chromatic System (Tailwind v4 Tokens)
Setiap bab (*chapter*) memiliki atmosfer warna hidup yang tersinkronisasi antara pencahayaan scene 3D WebGL, gradasi latar, dan aksen UI:

- **Base Luminous Canvas & Surfaces:**
  - `canvas-base`: `#0B1026` — Dasar atmosfer kosmik biru-indigo dalam (bukan hitam-abu mati) yang langsung diwarnai oleh pencahayaan 3D full-color per bab.
  - `surface-glass`: `rgb(255 255 255 / 0.10)` — Panel kaca transparan cerah (`backdrop-blur-xl`) di atas kanvas 3D.
  - `surface-card-light`: `#F8F7F4` — Kartu konten editorial cerah (dipakai pada Photo Deck, kartu highlight tertentu, dan modal/panel baca agar teks terasa segar dan kontras).
  - `ink-light`: `#FFFFFF` & `ink-soft`: `#E2E8F0` — Teks utama di atas atmosfer 3D.
  - `ink-dark`: `#0F172A` & `ink-muted-dark`: `#475569` — Teks tajam di atas kartu/ribbon cerah.
  - `border-luminous`: `rgb(255 255 255 / 0.20)` — Garis tepi tegas yang memantulkan warna bab.
- **Chapter Color Worlds (Sinkron WebGL + UI):**
  - **Chapter .01 — Intro / Origin:** Warm Vermilion Orange (`#FF5A2C`) + Electric Cobalt (`#2563EB`) + Solar Gold (`#FFB020`).
  - **Chapter .02 — About Me:** Emerald (`#10B981`) + Bright Cyan (`#06B6D4`) + Warm Ivory card accents (`#FFF7ED`).
  - **Chapter .03 — Tech Stack:** Royal Blue (`#3B82F6`) + Electric Violet (`#7C3AED`).
  - **Chapter .04 — Selected Works:** Vivid Indigo (`#4F46E5`) + Coral Pink (`#EC4899`) + Cyan highlight.
  - **Chapter .05 — Experience & CV Timeline:** Amber Gold (`#F59E0B`) + Sunset Orange (`#EA580C`).
  - **Chapter .06 — Contact:** Radiant Sunset Coral (`#FF5A2C`) + Cobalt (`#2563EB`).

## 3. Tipografi
Menggunakan `next/font/google`:
- **Display & Body (`--font-sans`):** `Mona Sans` (variable font, `wght 200–900`, `wdth 75–125`).
  - **Giant Hero Display:** `clamp(3.25rem, 11vw, 9.5rem)`, `font-bold`, `tracking-[-0.04em]`, `leading-[0.92]`, memenuhi lebar layar (`BRILIAN` / `FATIH WICAKSONO`).
  - **Section H2:** `clamp(2rem, 4.2vw, 3.75rem)`, `font-semibold`, `tracking-[-0.03em]`, `leading-[1.08]`.
  - **Body Copy:** `1rem`–`1.125rem`, `leading-[1.65]`, kontras tinggi.
- **Chapter & Telemetry Metadata (`--font-mono`):** `JetBrains Mono` (utilitas `.meta-label`).
  - Format bab: `CHAPTER .01 · INTRO` disertai penunjuk waktu live WIB (`HH:MM WIB`), indeks kartu (`IMG 01/03`), dan tag stack.

## 4. Arsitektur 3D WebGL (`CosmicScene3D.tsx`)
Kanvas `fixed inset-0 -z-10 pointer-events-none` menggunakan `@react-three/fiber` + `@react-three/drei`:
- **Sculptural 3D Centerpiece:** Bola/planet prosedural bertekstur *iridescent / distorted gradient* (`MeshDistortMaterial` atau custom GLSL shader halus) dengan cincin orbit metalik tipis dan lapisan partikel cahaya 3D (`Sparkles` / `Points`) yang melayang di kedalaman ruang.
- **Scroll-Driven Camera & World Transitions:**
  - Membaca progres scroll global (`0` → `1`) dan melakukan `THREE.MathUtils.lerp` halus di dalam `useFrame`.
  - Kamera bergeser, berotasi, dan melakukan zoom kontekstual di tiap bab:
    - **01 Intro:** Objek 3D utama berada di tengah-kanan dengan pencahayaan Oranye-Cobalt yang kuat.
    - **02 About:** Kamera menggeser objek 3D ke tepi belakang kanan dengan cahaya Emerald-Cyan agar area kiri (Foto Deck) dan teks kanan tetap lapang dan jelas.
    - **03 Stack & 04 Works:** Kamera sedikit mundur (*pull back*) dengan warna Indigo-Magenta/Coral, memberi panggung bagi kartu proyek dan video demo.
    - **05 Experience:** Orbit menyamping hangat (Amber-Orange) mengikuti ritme linimasa.
    - **06 Contact:** Objek 3D kembali ke tengah dengan pendar cahaya penuh warna sebagai penutup.
- **Mouse Parallax 3D:** Gerakan pointer desktop memiringkan sudut kamera/objek secara halus.
- **Performance Guardrails:** `dpr={[1, 1.5]}`, `gl={{ antialias: true, powerPreference: "high-performance" }}`, pause otomatis saat `[MOTION: OFF]` atau tab tidak aktif, serta CSS multi-color mesh fallback untuk perangkat tanpa WebGL.

## 5. Spesifikasi Struktur & Komponen per Chapter

1. **Cinematic Preloader (Ringan & Cepat):**
   - Counter persentase `000` → `100` dengan label `INITIALISING // BRILIAN` (±0.8 detik, otomatis selesai dan tidak menghambat SEO/SSR), membuka tirai ke kanvas 3D Hero.
2. **Top Header & Bottom Chapter Navigation Rail:**
   - **Top Header:** Monogram/Nama `BRILIAN F.` di kiri, tautan cepat bab di tengah, serta toggle `[MOTION: ON/OFF]` + CTA `Let's Talk` di kanan.
   - **Bottom Chapter Rail (ala Cosmic):** Bar navigasi mengambang tipis di tepi bawah desktop (`01 Intro · 02 About · 03 Stack · 04 Works · 05 Experience · 06 Contact`) dengan indikator progres aktif berwarna dinamis mengikuti bab dan bisa diklik untuk *smooth scroll*.
3. **Chapter .01 — Hero Section (Padat, Penuh Warna, Kinetik):**
   - **Baris Meta Atas:** `CHAPTER .01 // INTRO`, jam live `WIB`, dan pil status Emerald berdenyut `OPEN FOR WORK — 2026`.
   - **Giant Full-Width Typography:** Dua baris nama raksasa (`BRILIAN` dan `FATIH WICAKSONO`) dengan animasi *staggered line-mask reveal* saat masuk, lalu bergerak sedikit berlawanan arah secara horizontal saat user scroll ke bawah (*scroll horizontal split*).
   - **Baris Bawah Hero (Grid Seimbang, Anti Kosong):**
     - Kiri: Narasi singkat yang kuat + 2 CTA berwarna mencolok (`Explore Selected Works` warna Vermilion/Cobalt dengan hover lift + `See My Resume`).
     - Kanan: Kartu *Quick Profile Telemetry* bergaya glass cerah (Kampus `UGM · D-IV TRPL`, GPA `3.70 / 4.00`, Base `Demak / Yogyakarta, ID`, Fokus `Full-Stack & UI/UX`).
   - **Penutup Hero — Infinite Kinetic Marquee Ribbon:** Pita penuh selebar layar berlatar warna tegas (`#FF5A2C` atau `#2563EB` dengan teks putih tajam) yang menjalankan peran: `FULLSTACK DEVELOPER ✦ UI/UX DESIGNER ✦ MOBILE ENGINEER ✦ IOT SYSTEMS ✦ GAME ENVIRONMENT`.
4. **Chapter .02 — About Me & Interactive Full-Color Photo Deck:**
   - Layout 2 kolom seimbang (`lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.25fr)]`).
   - **Kiri — Interactive Stacked Photo Deck (`IMG 01/03 · NEXT >`):**
     - **Foto profil Brilian 100% FULL COLOR** (tanpa `grayscale`) dalam kartu bingkai cerah bergaya editorial yang bisa diklik langsung atau lewat tombol `NEXT >` untuk menukar tumpukan kartu dengan *spring shuffle*:
       - Kartu 01: Foto profil berwarna Brilian + badge lokasi & status.
       - Kartu 02: Kartu sorotan akademik berwarna Cobalt (`Universitas Gadjah Mada — D-IV TRPL · GPA 3.70/4.00` & `Imagamade`).
       - Kartu 03: Kartu sorotan keahlian berwarna Vermilion/Emerald (`Web · Mobile · IoT · Desktop · Computer Vision`).
   - **Kanan — Editorial Narrative:**
     - `RevealWords` (scroll-linked reveal dari transparan lembut ke putih/tinta tajam, dengan kata kunci penting seperti `Universitas Gadjah Mada`, `Software Engineering`, `UI/UX`, dan `3.70` diberi warna aksen cerah) + tombol `See My Resume >`.
5. **Chapter .03 — Tech Stack (`MANY TOOLS // ONE PIPELINE`):**
   - Grid/strip interaktif penuh warna menampilkan kategori keahlian dari CV (Web, Mobile, Desktop, Database, UI/UX, IoT, DevOps, Game Art, Computer Vision) dengan *hover lift* dan warna aksen per kategori.
6. **Chapter .04 — Selected Works & Project Detail Modal:**
   - Grid asimetris berirama dengan kartu proyek penuh warna dan frame preview `aspect-[16/10]`.
   - Proyek **Smartfarm Broiler IoT & Web Dashboard** menampilkan `<video>` preview `/videos/smartfarm-broiler.mp4` (`muted`, `loop`, `playsInline`, `preload="metadata"`, badge `VIDEO DEMO`) yang bergerak halus dengan *subtle scroll parallax*.
   - Klik kartu mana pun membuka **`ProjectDetailModal`** (wajib `data-lenis-prevent`, body scroll lock, ESC/backdrop close) berisi pemutar video penuh ber-audio (untuk Smartfarm Broiler), deskripsi lengkap, highlights, tech stack, tautan live/Figma, dan **Interactive Next-Project Footer Strip** berwarna cerah di bagian bawah untuk berpindah proyek tanpa menutup modal.
7. **Chapter .05 — Experience & Project Timeline (CV Lengkap):**
   - Menyajikan seluruh riwayat CV secara kronologis dengan filter interaktif (`All`, `Projects Sem 2–5`, `Education & Org / Work`), memuat periode, peran/proyek, rincian pekerjaan, dan status (`CURRENT` / `PAST`).
   - Mendukung *scroll-linked transitions* halus (dan fallback responsif nyaman di mobile).
8. **Chapter .06 — Contact & Giant Wordmark Footer:**
   - Headline ajakan kolaborasi besar, form/guestbook (aman secara offline), tautan sosial (GitHub, LinkedIn, Email) dengan animasi garis bawah, serta *oversized kinetic wordmark* (`BRILIAN`) di bagian bawah.

## 6. Sistem Motion & Aksesibilitas
- **Smooth Scroll:** Lenis (`lerp: 0.085`, `smoothWheel: true`) di `SmoothScrollProvider`, disinkronkan dengan `CosmicScene3D` dan `motion/react`.
- **Kurva Easing:** `--ease-out-expo: cubic-bezier(0.16, 1, 0.3, 1)` dan spring physics presisi untuk Photo Deck & tab indikator (`layoutId`).
- **Aksesibilitas:** Kontras teks WCAG AA di seluruh bab (gunakan scrim/glass backdrop di belakang teks jika melintasi objek 3D terang), navigasi keyboard lengkap (`:focus-visible`), dan kepatuhan penuh pada `prefers-reduced-motion: reduce` serta tombol `[MOTION: ON/OFF]`.