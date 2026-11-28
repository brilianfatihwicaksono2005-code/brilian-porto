# Design System & Architecture — Brilian Portfolio (v2: Obsidian Technical-Editorial)

## 1. Arah Visual & Identitas
- **Konsep:** Technical-Editorial Minimalism. Presisi seperti antarmuka instrumen rekayasa, namun tetap punya ritme baca editorial.
- **Mode:** Dark-First Only (tanpa warna neon, tanpa dekorasi emoji, tanpa drop-shadow berat).
- **Prinsip Utama:** Hierarki dibangun lewat skala tipografi fluid, garis batas tipis `1px` (*hairline architecture*), ruang kosong yang disiplin, dan gerak fisika yang halus.

## 2. Color System (Tailwind v4 Tokens)
Palet berbasis cool-obsidian untuk kontras tinggi yang nyaman di mata, dipadukan satu aksen *muted* mineral teal:

- **Surface / Canvas:**
  - `obsidian-950`: `#08090B` — Latar utama halaman.
  - `obsidian-900`: `#0F1115` — Surface kartu, panel, dan nav dock.
  - `obsidian-800`: `#171A21` — Kontainer ikon tech stack, badge, dan frame preview.
- **Foreground / Text:**
  - `alabaster-100`: `#E8ECF1` — Heading & teks utama.
  - `alabaster-300`: `#A5AEBC` — Paragraf & deskripsi proyek.
  - `alabaster-500`: `#667080` — Label teknis, teks non-aktif, metadata.
- **Accent (Single Muted Identity):**
  - `mineral-500`: `#5EB8A6` — Aksen utama (indikator aktif, progress bar, garis hover, status dot).
  - `mineral-300`: `#8FD4C6` — State hover untuk judul kartu & tautan penting.
  - `mineral-tint`: `rgb(94 184 166 / 0.10)` — Radial ambient gradient latar & fill pill aktif.
- **Hairline Borders:**
  - `line`: `rgb(232 236 241 / 0.09)` — Pemisah section, grid cell, dan inset ring kartu.
  - `line-strong`: `rgb(232 236 241 / 0.20)` — Border saat elemen di-hover atau fokus.

## 3. Tipografi
Menggunakan `next/font/google` dengan dua peran tegas:
- **Display & Body (`--font-sans`):** `Mona Sans` (variable font, mendukung *weight* `200–900` dan *width* `75–125`).
  - Hero H1: `clamp(2.5rem, 6vw, 5.25rem)`, `font-light` hingga `font-normal`, `tracking-[-0.03em]`, `leading-[1.08]`, `max-w-[16ch]`.
  - Section H2: `clamp(1.75rem, 3.2vw, 2.75rem)`, `font-light`, `tracking-[-0.02em]`, `leading-[1.2]`.
  - Body Copy: `1rem`–`1.0625rem`, `leading-[1.65]`, `max-w-[58ch]`.
- **Technical Metadata (`--font-mono`):** `JetBrains Mono` (utilitas `.meta-label`).
  - Ukuran `0.75rem`, `uppercase`, `tracking-[0.14em]`, `tabular-nums`.
  - Dipakai untuk penomoran section (`01 // WORK`), tahun pengalaman, kategori proyek, dan stack tag.

## 4. Sistem Grid & Spacing
- **Container:** `max-w-[min(88vw,1400px)] mx-auto` dengan horizontal gutter dinamis `--spacing-gutter: clamp(1.25rem, 4vw, 3.5rem)`.
- **Vertical Rhythm:** Padding section memakai `py-[clamp(4.5rem,9vw,9rem)]`, setiap section dipisah garis atas `border-t border-line`.
- **Pola Grid Asimetris:**
  - **12-Kolom Utama:** `grid-cols-1 md:grid-cols-12 md:gap-x-[3.5vw]`.
  - **Selected Work:** Proyek unggulan pertama tampil penuh dalam split asimetris `lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]`, proyek berikutnya dalam grid 2 kolom berbatas hairline.
  - **About / Narrative:** `md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]` (kiri: label `.meta-label` + potret/info ringkas; kanan: teks narasi `RevealWords`).
  - **Experience / Timeline:** Baris tabular `md:grid-cols-[6rem_minmax(0,1.4fr)_minmax(0,1fr)_8rem]` dipisah `border-b border-line`.
  - **Capabilities / Tech Stack:** Grid sel terstruktur dengan batas `border-t border-l border-line` (tanpa chip bulat generik).

## 5. Spesifikasi Komponen Kunci
1. **Scroll Progress Hairline:** Garis `h-[2px] bg-mineral-500` di tepi paling atas viewport, digerakkan via `transform: scaleX(...)` (origin-left) tanpa layout reflow.
2. **Architectural Navigation Rail:**
   - Fixed top bar dengan backdrop scrim halus (`from-obsidian-950/85 via-obsidian-950/40 to-transparent`).
   - Kiri: Monogram/Nama + indikator status minimalis (`size-1.5 rounded-full bg-mineral-500`).
   - Kanan: Panel segmented `rounded-[8px] border border-line bg-obsidian-900/75 backdrop-blur-md` berisi tautan bernomor (`01`, `02`, `03`, `04`) dengan indikator aktif bergeser halus (`layoutId` dari Motion).
   - Saat scroll melewati `55%` tinggi viewport, label nama di sisi kiri memudar ringan dan panel kanan merapat ke mode kompak; kembali penuh saat hover/fokus atau scroll naik.
3. **Project Cards (Selected Work):**
   - Container `rounded-[8px] bg-obsidian-900/50 border border-line` dengan *inset hairline* pada frame media `aspect-[16/10]`.
   - Header kartu menampilkan indeks & kategori dalam `.meta-label` (mis. `01 / WEB APP`) di kiri dan tahun di kanan.
   - Hover: Border berubah ke `border-line-strong`, judul bergeser ke `text-mineral-300`, muncul efek radial *sheen* sangat halus mengikuti kursor (`--mx`, `--my`), dan ikon panah diagonal bergeser `translate-x-0.5 -translate-y-0.5`.
   - Preview karya memakai frame mockup browser `rounded-[6px] bg-obsidian-950 border border-line` atau frame perangkat sesuai rasio proyek.
4. **Capabilities Grid:**
   - Sel grid berbatas hairline `border-line`, berisi kotak ikon `size-11 rounded-[8px] bg-obsidian-800 border border-line` yang terangkat `-translate-y-0.5` saat hover disertai pergantian border ke `mineral-500/40`.
5. **Footer (Elsewhere):**
   - Dipisah `border-t border-line`, berisi CTA kolaborasi, tautan eksternal (GitHub, LinkedIn, Email) dengan animasi garis bawah `scale-x-0 -> scale-x-100` dari kiri, serta penanda lokasi/zona waktu.

## 6. Sistem Motion & Interaksi (Lenis + Motion)
- **Smooth Scroll:** Lenis (`lerp: 0.085`, `smoothWheel: true`, `wheelMultiplier: 0.9`) disinkronkan di client wrapper `SmoothScrollProvider`.
- **Kurva Easing Standar:**
  - `--ease-fluid`: `cubic-bezier(0.22, 1, 0.36, 1)` (transisi UI, navigasi, panel).
  - `--ease-out-expo`: `cubic-bezier(0.16, 1, 0.3, 1)` (entrance elemen & hover presisi).
- **Scrubbed Narrative Reveal (`RevealWords`):** Di section About, paragraf dipecah per kata dan opacity-nya diikat ke progres scroll (`useScroll` + `useTransform` dari `motion/react`: `0.16 -> 1`) agar terasa responsif terhadap kecepatan scroll.
- **Kinetic Hover (Desktop Pointer Only):** Efek magnetik halus (maksimal geser `4px–6px`) hanya untuk CTA utama dan hanya aktif pada `@media (pointer: fine) and (hover: hover)`. Tidak menggunakan *custom cursor* besar yang menutupi kursor OS.
- **Aksesibilitas:** Wajib hormati `prefers-reduced-motion: reduce` (matikan Lenis smooth scroll, matikan *scrubbed animation*, tampilkan elemen langsung pada `opacity: 1`).