**Project Name:** NexusKit **Type:** Minimalist Link Directory for Creatives & Developers  
**Tech Stack:** Astro, Tailwind CSS
**Tech Stack:** Astro, Tailwind CSS
**Database:** Static JSON (No Backend)

## 1. PROJECT OVERVIEW

NexusKit adalah sebuah web landing page kurasi link satu halaman (single-page) yang sangat cepat dan minimalis. Tujuannya adalah membantu developer, desainer, dan pekerja kreatif menemukan aset proyek (seperti download gambar bebas royalti, font, icon, tools, dll) secara instan tanpa delay atau iklan.

## 2. CORE FEATURES (FITUR UTAMA)

1. **Header Section:** Menampilkan nama platform "NexusKit" dan tagline penjelas yang kuat dan minimalis.
2. **Search & Live Filter:** Kolom pencarian teks dan tombol kategori (badge) untuk menyaring daftar link secara real-time tanpa page reload.
3. **Vertical Link Directory:** Daftar link yang disusun menurun (vertikal).
4. **Footer & Open Source Contribution:** Bagian bawah berisi teks kredit dan tombol Call-to-Action (CTA) menuju GitHub Repository untuk kontribusi link baru.

## 3. TECHNICAL ARCHITECTURE & STACK SPECIFICATION

- **Framework:** Astro (untuk performa maksimal dan HTML statis yang kencang).
- **Styling:** Tailwind CSS (utility-first styling).
- **UI Components:** (memerlukan @astrojs/react untuk komponen interaktif seperti Input, Card, dan Badge).
- **Data Management:** Seluruh data link disimpan secara lokal dalam file `src/data/links.json`. Tidak menggunakan database eksternal.

---

## 4. COMPONENT & LAYOUT DETAILS

### A. Global Layout

**palatte warna:** #9ae0b9, #4dba85, #108f5d, #006636, #003a1c

- **Theme:** Mono: Single hue, varied lightness, aksen minimalis.
- **Max-Width:** Konten dibatasi maksimal `max-w-2xl` atau `max-w-3xl` agar tetap terpusat dan nyaman dibaca secara vertikal.

### B. Header Section

- `<h1>`: **NexusKit** (Font bold, bersih, ukuran besar).
- `<p>` (Tagline): "Curated workspace toolkit for developers, designers, and digital creators. Fast, clean, and open-source."

### C. Search & Filter Section

- Di bawah kolom pencarian, tampilkan barisan tombol kategori (`Badge`) seperti: `All`, `Images`, `Icons`, `UI Components`, `Fonts`.
- Ketika badge diklik, daftar link otomatis tersaring berdasarkan kategori tersebut.

### D. Main Content (The Link List)

- **Layout Per Baris Card:**
  - Judul website/resource (contoh: Unsplash, Lucide Icons).
  - Deskripsi singkat (1 kalimat).
  - Tag kecil/Badge kategori (contoh: `#Images`, `#Free`).
  - Tombol atau ikon panah keluar (`ExternalLink` dari lucide-react) di sebelah kanan.
- **Sifat Link:** Harus membuka tab baru (`target="_blank" rel="noopener noreferrer"`).

### E. Footer Section

- Tombol kontribusi: `Want to add a link? Contribute on GitHub ↗` (mengarahkan ke link repo).

---

## 5. DATA STRUCTURE (`src/data/links.json`)

Gunakan struktur data JSON berikut sebagai fondasi konten:
