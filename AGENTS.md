<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

---

## Portfolio Redesign Rules (`brilian-porto` v2)

### 1. Source of Truth
- Selalu baca `desaign.md` sebelum membuat atau memodifikasi komponen UI, token CSS, tipografi, maupun animasi.
- Pertahankan integrasi data yang sudah ada (seperti klien `@supabase/supabase-js` atau data proyek di `src/`) kecuali diminta secara eksplisit untuk diubah.

### 2. Tech Stack & Dependency Discipline
- **Framework:** Next.js 16 (App Router) + React 19 + TypeScript strict mode.
- **Styling:** Tailwind CSS v4 (`@import "tailwindcss";` dan `@theme` di `src/app/globals.css`). Dilarang membuat `tailwind.config.js` gaya v3.
- **Animation:** Gunakan **hanya** `motion/react` (dari paket `motion`) dan `lenis`. Jangan mengimpor dari `framer-motion` (redundant) dan jangan menginstal `gsap` kecuali diminta secara eksplisit.
- **Icons:** Gunakan `lucide-react` dengan `strokeWidth={1.5}` untuk konsistensi garis tipis.
- **3D / WebGL:** Jangan merender scene `three` di halaman utama agar First Contentful Paint dan frame rate 60fps tetap terjaga. Gunakan CSS radial gradient berbasis `--color-mineral-tint`.

### 3. Visual & Identity Guardrails
- Dilarang menggunakan palet ungu/lilac, krem hangat (`#ece9e2`), *custom cursor* bulat besar, atau emoji di dalam copy UI.
- Gunakan token semantik dari `@theme` (`bg-obsidian-950`, `text-alabaster-100`, `text-mineral-500`, `border-line`)—hindari hardcoded hex sembarangan di JSX.
- Pastikan seluruh komponen interaktif mengikuti arsitektur *hairline* `1px` dan sudut presisi `rounded-[8px]`.

### 4. Performance, React 19 & Accessibility
- Pisahkan Server Component (layout, data fetching, metadata) dan Client Component (`"use client"` khusus untuk Lenis wrapper, header scroll state, `RevealWords`, dan *pointer-sheen* kartu).
- Seluruh animasi scroll dan hover hanya boleh memodifikasi properti GPU-composited (`transform`, `opacity`, atau CSS variable ringan). Hindari menganimasikan `width`, `height`, `top`, atau `margin`.
- Wajib membersihkan instance Lenis (`lenis.destroy()`), `requestAnimationFrame`, dan `IntersectionObserver` di dalam cleanup `useEffect`.
- Wajib mematikan smooth scroll Lenis dan efek gerak non-esensial saat `window.matchMedia("(prefers-reduced-motion: reduce)").matches` bernilai `true`.