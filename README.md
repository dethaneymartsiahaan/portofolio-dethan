# Portofolio - Dethan Eymart Siahaan

Website portofolio personal milik **Dethan Eymart Siahaan**, mahasiswa S1 Sistem Informasi di Universitas Sriwijaya (UNSRI) dan Full-Stack Web Developer. Dirancang dengan tampilan editorial modern yang interaktif, responsif, mendukung pergantian bahasa (ID/EN), serta tema gelap dan terang.

**Live Demo:** [portofolio-dethan.vercel.app](https://portofolio-dethan.vercel.app)\
**Repository:** [github.com/dethaneymartsiahaan/portofolio-dethan](https://github.com/dethaneymartsiahaan/portofolio-dethan)

---

## Ringkasan Proyek

Portofolio ini dibuat sebagai etalase digital untuk menampilkan profil akademik, keahlian teknis, perjalanan organisasi, dan 6 proyek pengembangan perangkat lunak pilihan. Seluruh kode telah melewati audit **Clean Code** (ESLint & Prettier tanpa error), pemeriksaan tipe TypeScript, pengujian unit dengan Vitest, serta perbaikan aksesibilitas dan HTML semantik.

---

## Fitur Utama

* **Navigasi Single-Page & Smooth Scroll:** Perpindahan antarbagian (*Home*, *About*, *Projects*, *Contact*) yang halus menggunakan Lenis Smooth Scroll dan animasi berbasis GSAP.
* **Dukungan Bilingual (ID / EN):** Pengalihan bahasa secara dinamis antara Bahasa Indonesia dan Bahasa Inggris untuk seluruh teks antarmuka yang dikelola melalui file JSON terstruktur (`content.json` dan `languages.json`).
* **Tema Gelap & Terang (Dark / Light Mode):** Sistem tema konsisten menggunakan token variabel CSS di seluruh komponen.
* **Interactive Identity Lanyard & Motion:** Kartu identitas interaktif berbasis fisika yang merespons interaksi pengguna, animasi potret dinamis (*MorphPortrait*), serta tanda tangan animasi pada bagian footer.
* **Etalase Proyek Terpilih (*Selected Projects*):** Menampilkan 6 kartu proyek interaktif lengkap dengan modal detail (deskripsi proyek, peran, teknologi utama, serta tautan langsung menuju aplikasi live dan repository).
* **Unduh CV (PDF) Terintegrasi:** Tautan unduhan langsung dokumen `CV_Dethan_Eymart_Siahaan.pdf` (versi terbaru 2 halaman) tersedia di bilah navigasi (desktop & mobile) serta bagian footer.
* **Aksesibilitas & HTML Semantik:** Menggunakan elemen semantik (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`), atribut `type="button"` pada tombol non-submit, `aria-modal="true"` dan `aria-labelledby` pada modal proyek, serta `aria-hidden="true"` pada SVG dekoratif.
* **Clean Code & Modularitas:** Utilitas `cn` terpusat pada satu sumber (`src/lib/utils.ts`), pemisahan komponen UI dan logika konten yang jelas, serta bebas dari kredensial ter-hardcode maupun file sementara.

---

## Proyek yang Ditampilkan

| Proyek | Deskripsi Lengkap | Teknologi Utama | Tautan Live |
| :--- | :--- | :--- | :--- |
| **Tuntas** | Aplikasi manajemen tugas full-stack untuk mengelola pekerjaan harian secara terstruktur dengan fitur fokus *"Satu Hal Utama"*, Quick Add berbasis token (`#kuliah`, `!tinggi`, `besok`), filter dan pengurutan tugas, autentikasi multi-akun berbasis Supabase dengan Row Level Security (RLS), mode terang/gelap, serta chatbot **Tuntas Asisten** bertenaga Gemini API dengan rotasi multi-API key. | React, Vite, Tailwind CSS, Express.js, Supabase, Gemini API | [tuntas-list.vercel.app](https://tuntas-list.vercel.app/) |
| **TerraPin** | Peta pelaporan masalah lingkungan berbasis *crowdsourcing* untuk kawasan kampus Universitas Sriwijaya Indralaya & Timbangan (banjir, sampah, jalur gelap, fasilitas rusak), lengkap dengan unggah bukti foto dan sistem poin kontributor. | React, TypeScript, Tailwind CSS, Leaflet, Supabase | [terrapin-env.vercel.app](https://terrapin-env.vercel.app/) |
| **Sebingkai** | Platform *virtual photobooth* berbasis web (*"Beda kota, tetap sebingkai"*) dengan sesi Solo, Duo, dan Squad real-time, pemrosesan HTML5 Canvas, kustomisasi strip foto, serta mini-game ekspresi wajah interaktif. | React, TypeScript, WebRTC, Supabase, HTML5 Canvas | [sebingkai-booth.vercel.app](https://sebingkai-booth.vercel.app/) |
| **Pisang Klik** | Platform web kewirausahaan digital untuk produk *crispy banana nuggets* dengan pratinjau produk 3D, fitur kustomisasi topping (*Studio Racik*), checkout langsung ke WhatsApp, dan chatbot berbasis Gemini API. | React, Vite, Tailwind CSS, Three.js, Gemini API | [pisangklik.netlify.app](https://pisangklik.netlify.app/) |
| **EthWash Laundry** | Situs pemesanan layanan laundry digital dengan filter kecepatan cuci (*Reguler*, *One Day*, *Express*), kalkulator estimasi biaya real-time, pilihan pembayaran QRIS/COD, dan integrasi pemesanan langsung ke WhatsApp. | HTML5, CSS3, JavaScript | [ethwash-laundry.vercel.app](https://ethwash-laundry.vercel.app/) |
| **LokaNika** | Platform web *wedding organizer* untuk pemesanan paket pernikahan yang mencakup katalog vendor terintegrasi, sistem autentikasi pengguna, booking online, dan pelacakan progres acara. | HTML5, CSS3, JavaScript | [loka-nikah.vercel.app](https://loka-nikah.vercel.app/) |

---

## Struktur Direktori

```text
Portofolio-Dethan/
├── public/
│   ├── CV_Dethan_Eymart_Siahaan.pdf   # File CV resmi terbaru siap unduh (2 halaman)
│   ├── favicon.ico
│   ├── apple-touch-icon.png
│   ├── robots.txt
│   └── images/                        # Aset foto profil & screenshot proyek
│       ├── portrait.png
│       ├── project-tuntas.png
│       ├── project-terrapin.png
│       ├── project-sebingkai.png
│       ├── project-pisangklik.png
│       ├── project-ethwash.png
│       ├── project-lokanikah.png
│       └── stars.svg
├── src/
│   ├── components/ui/                 # Komponen UI modular (Radix UI & Tailwind)
│   ├── hooks/                         # Custom React hooks
│   ├── lib/                           # Utilitas error handling & helper cn terpusat
│   ├── portfolio/
│   │   ├── components/                # Header, Footer, InteractiveLanyard, Journey, Modal, Motion, dll.
│   │   ├── lib/                       # Konfigurasi lokalisasi (i18n)
│   │   ├── pages/                     # Halaman utama Portfolio
│   │   ├── shared/                    # Data konten terstruktur (content.json & languages.json)
│   │   ├── types.ts                   # Definisi tipe TypeScript
│   │   └── utils/                     # Re-export helper cn
│   ├── routes/                        # Konfigurasi routing TanStack Router
│   └── test/                          # Pengujian unit & validasi konten (Vitest)
├── components.json
├── eslint.config.js
├── package.json
├── tsconfig.json
├── vite.config.ts
└── vitest.config.ts
```

---

## Tech Stack

* **Core Framework:** React 19, TypeScript, TanStack Start, TanStack Router
* **Styling & UI:** Tailwind CSS v4, Radix UI, Lucide React
* **Animasi & Interaksi:** GSAP, Lenis Smooth Scroll
* **Build, Linting & Testing:** Vite, Nitro, Vitest, ESLint, Prettier
* **Hosting & Deployment:** Vercel

---

## Instalasi & Pengembangan Lokal

1. **Clone repository:**

   ```bash
   git clone https://github.com/dethaneymartsiahaan/portofolio-dethan.git
   cd portofolio-dethan
   ```

2. **Instal seluruh dependensi:**

   ```bash
   npm install
   ```

3. **Jalankan server pengembangan lokal:**

   ```bash
   npm run dev
   ```

4. **Jalankan verifikasi kualitas kode dan build produksi:**

   ```bash
   npm run lint
   npx tsc --noEmit
   npm test
   npm run build
   ```

---

## Deployment ke Vercel

1. Pastikan seluruh perubahan telah di-commit dan di-push ke branch `main` pada repository GitHub `dethaneymartsiahaan/portofolio-dethan`.
2. Vercel secara otomatis menjalankan proses build (`npm run build`) dan memublikasikan versi terbaru ke domain produksi `portofolio-dethan.vercel.app`.
3. Proyek ini tidak memerlukan file environment variable (`.env`) khusus untuk proses build maupun runtime.

---

## Kontak & Profil

* **Nama:** Dethan Eymart Siahaan
* **Program Studi:** S1 Sistem Informasi - Universitas Sriwijaya (IPK 3,93 / 4,00)
* **GitHub:** [@dethaneymartsiahaan](https://github.com/dethaneymartsiahaan)
* **LinkedIn:** [Dethan Eymart Siahaan](https://www.linkedin.com/in/dethan-eymart-siahaan-38492a357)
* **Email:** 09031282530108@student.unsri.ac.id / siahaanthan@gmail.com