# Portofolio — Dethan Eymart Siahaan

Website portofolio personal milik **Dethan Eymart Siahaan**, mahasiswa S1 Sistem Informasi di Universitas Sriwijaya (UNSRI) dan Full-Stack Web Developer. Dirancang dengan tampilan editorial modern yang interaktif, responsif, serta mendukung pergantian bahasa dan tema gelap/terang.

**Live Demo:** [portofolio-dethan.vercel.app](https://portofolio-dethan.vercel.app)

---

## Fitur Utama

- **Navigasi Single-Page & Smooth Scroll:** Perpindahan antarbagian (_Home_, _About_, _Projects_, _Contact_) dengan animasi scroll halus berbasis Lenis dan GSAP.
- **Dukungan Bilingual (ID / EN):** Pengalihan bahasa antara Bahasa Indonesia dan Bahasa Inggris untuk seluruh teks antarmuka.
- **Tema Gelap & Terang (Dark / Light Mode):** Pengaturan tema dengan variabel token warna yang konsisten di seluruh komponen.
- **Interactive Identity Lanyard & Motion:** Kartu identitas interaktif yang merespons interaksi pengguna, animasi potret dinamis (_MorphPortrait_), dan tanda tangan animasi pada bagian footer.
- **Etalase Proyek Terpilih (_Selected Projects_):** Tampilan kartu proyek lengkap dengan modal detail deskripsi, peran, daftar teknologi, serta tautan langsung menuju aplikasi live.
- **Unduh CV (PDF) Terintegrasi:** Tautan unduhan langsung dokumen `CV_Dethan_Eymart_Siahaan.pdf` tersedia di bilah navigasi (desktop & mobile) serta di bagian bawah halaman (_footer_).

---

## Proyek yang Ditampilkan

| Proyek              | Deskripsi Singkat                                                                                                                                  | Teknologi Utama                                    | Tautan Live                                                       |
| :------------------ | :------------------------------------------------------------------------------------------------------------------------------------------------- | :------------------------------------------------- | :---------------------------------------------------------------- |
| **TerraPin**        | Peta pelaporan masalah lingkungan berbasis _crowdsourcing_ untuk kawasan kampus Universitas Sriwijaya Indralaya & Timbangan.                       | React, TypeScript, Tailwind CSS, Leaflet, Supabase | [terrapin-env.vercel.app](https://terrapin-env.vercel.app/)       |
| **Sebingkai**       | Platform _virtual photobooth_ berbasis web (_"Beda kota, tetap sebingkai"_) dengan sesi Solo, Duo, dan Squad real-time serta mini-game interaktif. | React, TypeScript, WebRTC, Supabase, HTML5 Canvas  | [sebingkai-booth.vercel.app](https://sebingkai-booth.vercel.app/) |
| **Pisang Klik**     | Platform web kewirausahaan digital untuk produk _crispy banana nuggets_ dengan pratinjau 3D, kustomisasi topping, dan pemesanan WhatsApp.          | React, Vite, Tailwind CSS, Three.js, Gemini API    | [pisangklik.netlify.app](https://pisangklik.netlify.app/)         |
| **Ethwash Laundry** | Sistem informasi dan halaman layanan manajemen operasional laundry digital.                                                                        | HTML5, CSS3, JavaScript                            | —                                                                 |
| **LokaNikah**       | Website layanan _wedding organizer_ untuk katalog paket pernikahan dan pemesanan jadwal konsultasi.                                                | HTML5, CSS3, JavaScript                            | —                                                                 |

---

## Struktur Direktori

```text
Portofolio-Dethan/
├── public/
│   ├── CV_Dethan_Eymart_Siahaan.pdf   # File CV resmi siap unduh
│   ├── favicon.ico
│   ├── robots.txt
│   └── images/                        # Aset foto profil & screenshot proyek
│       ├── portrait.png
│       ├── project-terrapin.png
│       ├── project-sebingkai.png
│       ├── project-pisangklik.png
│       ├── project-ethwash.png
│       ├── project-lokanikah.png
│       └── stars.svg
├── src/
│   ├── components/ui/                 # Komponen UI modular (Radix UI & Tailwind)
│   ├── hooks/                         # Custom React hooks
│   ├── lib/                           # Utilitas error handling & helper
│   ├── portfolio/
│   │   ├── components/                # Header, Footer, InteractiveLanyard, Modal, Motion, dll.
│   │   ├── lib/                       # Konfigurasi lokalisasi (i18n)
│   │   ├── pages/                     # Halaman utama Portfolio
│   │   └── shared/                    # Data konten terstruktur (content.json & languages.json)
│   ├── routes/                        # Konfigurasi routing TanStack Router
│   └── test/                          # Pengujian unit & validasi aset (Vitest)
├── package.json
├── tsconfig.json
├── vite.config.ts
└── vitest.config.ts
```

---

## Tech Stack

- **Core Framework:** React 19, TypeScript, TanStack Start, TanStack Router
- **Styling & UI:** Tailwind CSS v4, Radix UI, Lucide React
- **Animasi & Interaksi:** GSAP, Lenis Smooth Scroll
- **Build, Linting & Testing:** Vite, Nitro, Vitest, ESLint, Prettier
- **Hosting & Deployment:** Vercel

---

## Instalasi & Pengembangan Lokal

1. **Instal seluruh dependensi:**

   ```bash
   npm install
   ```

2. **Jalankan server pengembangan lokal:**

   ```bash
   npm run dev
   ```

3. **Jalankan pengujian unit dan build produksi:**
   ```bash
   npm test
   npm run build
   ```

---

## Deployment ke Vercel

1. Pastikan seluruh perubahan telah di-commit dan di-push ke repository GitHub `dethaneymartsiahaan/portofolio-dethan`.
2. Vercel akan otomatis menjalankan proses build (`npm run build`) dan memublikasikan versi terbaru ke domain produksi `portofolio-dethan.vercel.app`.

---

## Kontak & Profil

- **Nama:** Dethan Eymart Siahaan
- **Program Studi:** S1 Sistem Informasi — Universitas Sriwijaya
- **GitHub:** [@dethaneymartsiahaan](https://github.com/dethaneymartsiahaan)
- **LinkedIn:** [Dethan Eymart Siahaan](https://www.linkedin.com/in/dethan-eymart-siahaan)
- **Email:** siahaanthan@gmail.com
