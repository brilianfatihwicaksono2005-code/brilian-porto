<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

---

## Portfolio Redesign Rules (`brilian-porto` v3 — Full-Color 3D Editorial Hybrid)

### 1. Source of Truth
- Selalu baca `desaign.md` dan `prd.md` sebelum membuat atau memodifikasi komponen UI, scene 3D, token CSS, tipografi, maupun animasi.
- Pertahankan aset dan integrasi data yang sudah ada: video demo `/videos/smartfarm-broiler.mp4`, seluruh data CV/proyek (Semester 2–5, CV Data Annotator, UGM, Imagamade, SMA N 1 Demak), serta klien `@supabase/supabase-js` (dengan fallback aman jika offline) kecuali diminta secara eksplisit untuk diubah.

### 2. Tech Stack & Dependency Discipline
- **Framework:** Next.js 16 (App Router) + React 19 + TypeScript strict mode.
- **Styling:** Tailwind CSS v4 (`@import "tailwindcss";` dan `@theme` di `src/app/globals.css`). Dilarang membuat `tailwind.config.js` gaya v3.
- **2D Motion & Scroll:** Gunakan `motion/react` (dari paket `motion`) dan `lenis`. Jangan mengimpor dari `framer-motion` (redundant) dan jangan menginstal `gsap` kecuali diminta secara eksplisit.
- **3D / WebGL:** Gunakan `three`, `@react-three/fiber`, dan `@react-three/drei` khusus untuk background interaktif `CosmicScene3D`.
  - Wajib di-load via `next/dynamic(..., { ssr: false })` agar aman pada SSR/hydration Next.js App Router.
  - Wajib membatasi pixel ratio (`dpr={[1, 1.5]}`), menggunakan geometri/shader prosedural ringan (tanpa file model `.glb` berat), dan menyediakan fallback CSS gradient full-color jika WebGL tidak tersedia atau saat motion dimatikan.
- **Icons:** Gunakan `lucide-react` dengan `strokeWidth={1.75}` untuk keterbacaan tajam di atas permukaan berwarna.

### 3. Visual & Identity Guardrails (Anti Monoton / Anti Dark-Gray)
- **DILARANG** memakai tema gelap hitam-abu monoton (`#08090B` obsidian kosong), latar grid kotak-kotak (`AmbientPrecisionGrid`), lingkaran/gelembung blur CSS (`ScrollOrbitalRings` / blur orbs), filter `grayscale` pada foto profil, atau emoji di dalam copy UI.
- Foto profil di section About wajib tampil **100% Full Color**, cerah, dan tajam di dalam *Interactive Stacked Card Deck*.
- Gunakan token warna semantik dari `@theme` di `globals.css` (palet *Chromatic Full-Color* per bab: Vermilion Orange, Electric Cobalt, Emerald Teal, Vivid Indigo/Magenta, Amber Gold) dengan kontras teks minimal WCAG AA.

### 4. Performance, React 19 & Accessibility
- Pisahkan Server Component (layout, metadata SEO/OpenGraph, data statis) dan Client Component (`"use client"` khusus untuk `CosmicScene3D`, `SmoothScrollProvider`, `Preloader`, `InteractivePhotoDeck`, `RevealWords`, `ProjectDetailModal`, dan navigasi bab).
- Seluruh animasi DOM/2D hanya boleh menganimasikan properti GPU-composited (`transform`, `opacity`, `clip-path`). Hindari menganimasikan `width`, `height`, `top`, `margin`, atau `filter: blur(...)` secara dinamis.
- Wajib membersihkan instance Lenis (`lenis.destroy()`), `requestAnimationFrame`, `IntersectionObserver`, dan resource WebGL saat komponen unmount.
- Wajib menghormati tombol `[MOTION: ON/OFF]` di header serta `window.matchMedia("(prefers-reduced-motion: reduce)").matches`: saat motion OFF, matikan Lenis smooth scroll, hentikan rotasi/kamera 3D (render frame statis), matikan marquee berjalan, dan tampilkan elemen langsung pada `opacity: 1`.