# DESIGN.md: Portofolio Bagas Setya Nugraha (v2, "Futuristic glass")

Arah desain untuk https://bagasee.github.io. File ini **menggantikan DESIGN.md versi sebelumnya** secara keseluruhan.

- Acuan visual yang sudah disetujui pemilik: board **"D1 · Amber"** di kanvas desain (file `ArahD.dc.html`). Kalau tersedia, salinannya ada di `_bahan/reference-arahD.dc.html`. Sintaks `{{...}}`, `<sc-for>`, `<sc-if>`, dan `<x-dc>` di file itu adalah format prototipe, bukan kode untuk ditiru.
- Konten faktual tetap bersumber dari `content/*.json` (dari CV). Fitur fungsional di PRD bagian 4 (dua bahasa EN/ID, tema gelap/terang, Pages CMS, deploy) tetap berlaku.
- Dipakai bersama antislop sebagai filter. Pengecualian yang disetujui pemilik dicatat di bagian 14.

```
Dial: ENERGY 2 / RHYTHM 2 / MOTION 3
```

---

## 1. Design Read

> Reading this as: personal portfolio of a software engineer for tech recruiters and engineering leads, in a modern, futuristic but restrained "glass instrument panel" language with one warm amber signal color, dial ENERGY 2 / RHYTHM 2 / MOTION 3.

| Dial | Nilai | Artinya |
|---|---|---|
| ENERGY | 2 | Percaya diri dan hidup, tapi tidak berisik. Tidak ada neon, tidak ada warna kedua yang bersaing. |
| RHYTHM | 2 | Struktur konsisten (label bernomor, kontainer 1200px) dengan komposisi yang berbeda per section. |
| MOTION | 3 | Animasi yang dikoreografi: headline muncul kata per kata, reveal terikat scroll, garis timeline yang terisi. Semua halus, satu kurva easing, tanpa loop berbasis waktu. |

Kepribadian: **presisi, tenang, modern**. Seperti panel instrumen kaca yang menyala di ruang gelap, dengan satu lampu amber sebagai sinyal.

Bukan kepribadian halaman ini: cyberpunk, neon, gradasi ungu-biru, efek glitch, teks berkedip, partikel.

---

## 2. Motif identitas

1. **Panel kaca (glass instrument)**: permukaan semi-transparan dengan blur, tepi tipis terang di atas, dan bayangan dalam. Dipakai untuk elemen yang "mengapung" di atas latar: navbar, kartu angka, preview proyek, kartu pengalaman, panel kontak.
2. **Sinyal amber**: satu warna aksen yang menandai hal penting. Muncul sebagai nomor section, garis penanda 16 sampai 28px, tombol utama, angka metrik, dan garis timeline.
3. **Garis panduan**: empat garis vertikal sangat samar mengikuti grid kontainer di seluruh halaman, seperti garis ukur pada blueprint. Memberi struktur "engineered" tanpa menjadi pola dekoratif.

---

## 3. Warna

### 3.1 Tema gelap (default, palet H6 sejak 2026-12-15)

| Token | Nilai | Fungsi | Kontras terukur vs bg |
|---|---|---|---|
| `--bg` | `#0E0907` | latar halaman | |
| `--surface-1` / `--surface-2` | `#24140E` / `#1A0F0B` | latar bingkai preview, lightbox | |
| `--on` | `#F2E9E3` | teks utama | 16.53:1 |
| `--text-2` | `#C9B8AE` | paragraf, deskripsi | 10.32:1 |
| `--text-3` | `#9A8A80` | meta | 5.96:1 |
| `--accent` | `#FF7A1F` | sinyal oranye, fokus | 7.59:1 |
| `--accent-3` / `--accent-2` | `#FFB25C` / `#D9520F` | ujung terang / gelap gradasi | |
| `--accent-ink` | `#1A0A04` | teks di atas oranye, jangan putih | 7.40:1 vs aksen, 4.74:1 vs ujung gelap |

### 3.2 Tema terang

| Token | Nilai | Kontras terukur vs bg |
|---|---|---|
| `--bg` | `#FBF6F1` | |
| `--surface-1` / `--surface-2` | `#F4EBE3` / `#FFFFFF` | |
| `--on` | `#1A0F0B` | 17.50:1 |
| `--text-2` | `#4A3B33` | 9.95:1 |
| `--text-3` | `#6E5E55` | 5.76:1 |
| `--accent` (link, garis, angka) | `#A33A0C` | 6.17:1 |
| `--accent-fill` (isi tombol) | `#FF7A1F` | teks `--accent-ink` |

Tema terang memakai gradasi krem → peach → oranye, bukan warna gelap. Semua warna per komponen (panggung, bingkai browser, folder, tab, hero) adalah token di `:root`, dengan nilai terangnya di `:root.light`; jangan menulis warna langsung di komponen. Teks putih kecil hanya di atas `#C2410C` atau lebih gelap. Screenshot proyek tidak diberi filter warna.

### 3.2b Studio (`.studio`)
Dipakai hero, navbar selama di atas hero, dan panel kontak, gelap: gradasi `#1E0705` → `#A8260C` → `#F26A16`, teks putih. Terang: `#FBF3EC` → `#FFC498` → `#F26A16`, teks `#1A0F0B`, tombol bulat hitam. Class ini menimpa token di dalamnya, jadi komponen tetap memakai token yang sama. Nilai lengkap: `src/styles/index.css`. Penyebutan "amber" di bagian lain dokumen ini sekarang berarti oranye aksen.

### 3.3 Aturan pemakaian
- Palet aktif: netral + **amber** (dengan dua turunannya untuk gradasi) + hijau status. Tidak ada warna aksen lain.
- **Gradasi amber** (`--accent-3` → `--accent` → `--accent-2`) hanya di: tombol utama, frasa kunci headline hero, garis timeline, dan cahaya latar.
- **Cahaya latar**: dua lingkaran radial amber yang sangat blur (satu di kiri atas hero, satu di kanan tengah halaman). Posisinya bergeser pelan mengikuti scroll (lihat bagian 8), tidak bergerak sendiri.
- Tidak ada glow pada teks, ikon, atau border.

---

## 4. Tipografi

| Peran | Font | Pengaturan |
|---|---|---|
| Display & judul | **Archivo** (variable, sumbu `wdth` 62 sampai 125 dan `wght`) | Judul memakai `font-stretch: 125%` (expanded), berat 800 |
| Body & UI | **Archivo** | `font-stretch: 100%`, berat 400 sampai 600 |
| Judul kecil (proyek, jabatan) | **Archivo** | `font-stretch: 112%`, berat 700 |
| Data (nomor, tanggal, stack, label, jam) | **IBM Plex Mono** | 11 sampai 13px, berat 400 sampai 500, `tabular-nums` |

Alasan: Archivo Expanded memberi kesan teknis dan modern tanpa terasa seperti font default; satu keluarga untuk display dan body membuat halaman terasa satu sistem. Plex Mono hanya untuk data agar angka dan tanggal sejajar.

Self-host lewat `@fontsource-variable/archivo` (pastikan sumbu `wdth` ikut) dan `@fontsource/ibm-plex-mono`. Bricolage Grotesque dan Instrument Sans dari versi sebelumnya **dihapus**.

### 4.1 Skala

| Token | Ukuran desktop | Mobile | Line height | Tracking |
|---|---|---|---|---|
| `display` (H1) | 84px | 44px | 0.98 | -3px (mobile -1.5px) |
| `h2` | 60px | 38px | 1.0 | -2.5px |
| `contact-h2` | 64px | 40px | 1.0 | -2.5px |
| `metric` | 52px | 40px | 1.0 | -2px |
| `h3` | 21 sampai 26px | 20px | 1.2 | 0 |
| `body-lg` | 18px | 17px | 1.65 | 0 |
| `body` | 15 sampai 16px | 15px | 1.65 | 0 |
| `meta` | 11 sampai 13px | 11 sampai 12px | 1.5 | 0 |

Gunakan `clamp()` agar ukuran bergerak mulus di antara mobile dan desktop.

### 4.2 Aturan
- Sentence case untuk semua judul. Tidak ada label UPPERCASE dengan tracking lebar (kecuali logo teks `BAGAS/SN`).
- Label section: `01 / Selected work` dalam Plex Mono warna aksen, di atas H2.

---

## 5. Kaca (glass): resep dan dosis

```css
.glass {
  background: linear-gradient(160deg, rgba(255,255,255,.075), rgba(255,255,255,.02));
  backdrop-filter: blur(18px) saturate(140%);
  border: 1px solid rgba(255,255,255,.09);
  box-shadow: inset 0 1px 0 rgba(255,255,255,.08), 0 30px 80px -40px rgba(0,0,0,.8);
}
```

Dipakai di: navbar (mengambang, sticky), 3 kartu metrik, bingkai preview proyek, kartu pengalaman, kotak aksi di panel kontak, tombol sekunder.
**Tidak** dipakai di: daftar proyek, grid toolkit, footer, teks panjang.

Radius: 10 sampai 12px (tombol), 16px (navbar), 18px (kartu kecil), 20 sampai 24px (kartu besar, preview), 28px (panel kontak).

Fallback: kalau `backdrop-filter` tidak didukung, pakai latar solid `rgba(28,24,21,.92)` (gelap) atau `rgba(255,255,255,.92)` (terang).

---

## 6. Layout

- Kontainer `max-width: 1200px`, padding samping 20px di mobile.
- Empat garis panduan vertikal mengikuti kontainer, di belakang seluruh konten (`--guide`).
- Navbar kaca mengambang 16px dari atas, radius 16px, sticky. Logo `BAGAS/SN` membuka beranda; Work, Experience, Toolkit, dan Contact membuka halamannya sendiri (`/work`, `/experience`, `/toolkit`, `/contact`), dan item halaman yang sedang dibuka diberi garis amber. Di beranda tidak ada item yang aktif.
- Setiap posisi punya halaman detail `/experience/<slug>` (link "Lihat detail" di kartu timeline): breadcrumb, judul posisi, strip fakta (perusahaan, periode, status), lalu section bernomor yang hanya tampil bila ada isinya: Gambaran, Yang saya kerjakan, Sorotan, Alat & proyek, Bukti kerja (galeri + lightbox yang sama dengan studi kasus). Semua diisi dari CMS (koleksi Experience, field "Detail ·").
- Halaman `/experience` dan `/toolkit` memakai kepala halaman yang sama dengan `/work` (label mono amber, judul `.t-case`, satu kalimat pengantar), lalu isi yang sama dengan section di beranda. `/contact` berisi panel kontak saja, dengan judulnya sebagai H1.
- Jarak antar section: 160 sampai 180px di desktop, 96px di mobile.
- Breakpoint: `< 860px` semua grid menjadi satu kolom, menu teks disembunyikan dan diganti tombol "Menu".

---

## 7. Komposisi per section

### 7.1 Hero "H6" (2026-12-15, menggantikan hero dengan kartu foto)
- Latar: `public/uploads/hero/hero-bg-desktop.webp` (cover, center top) dan `hero-bg-mobile.webp` (di bawah 860px, center bottom). Foto menyatu di gambar. Tema terang memakai file berakhiran `-light`; `index.html` hanya preload gambar untuk tema dan ukuran layar yang aktif.
- Tema terang: teks gelap, tulisan raksasa tetap putih, dan bagian bawah memudar dari oranye ke `--bg` di atas panel Stack. Di lebar 860 sampai 1199px kolom teks diberi alas krem (`.hero-plate`) karena menimpa jas yang gelap.
- Desktop, tinggi 900px: kiri status, H1 nama, pill peran, kalimat, tombol; kanan data diri (pendidikan, pengalaman, stack utama); baris lokasi + jam WIB dan "FULL STACK | FRONTEND"; tulisan raksasa di bawah.
- Mobile, tinggi minimal 1080px (bertambah di layar lebih lebar agar kepala tidak menabrak fakta): info di atas, foto di bawah.
- Tulisan raksasa memakai `cqw` agar selebar kontainer: 13.46cqw (PORTFOLIO), 11.9cqw (PORTOFOLIO). Kalau katanya diganti, `WORD_SIZE` di `Hero.tsx` harus ikut diukur ulang.
- Navbar di puncak hero tanpa panel; setelah scroll hanya panel kaca dan bordernya yang muncul, isi navbar tidak bergeser atau mengecil. Di mobile, bahasa dan tema ada di dalam menu.

### 7.2 Stack rail (menggantikan strip metrik, 2026-12-08)
- Panel kaca radius 22px, padding vertikal 22px, langsung di bawah hero. Header: "Stack" (Archivo 125%, 800, 20px) + keterangan mono `20 tools I ship with` / `20 tools yang saya pakai`; angkanya dihitung dari jumlah item. Tanpa tombol.
- Dua baris kapsul (`<ul>`/`<li>`): logo Simple Icons 22px (SVG inline, `aria-hidden`) + nama sebagai teks; radius 12px, border `--line`, latar `--tint`, jarak 12px. Item tanpa logo memakai simbol mono `{ }`. Tepi kiri dan kanan memudar dengan mask gradient (8% / 92%).
- Default monokrom: logo `text-2`, nama `on`. Hover (hanya perangkat dengan pointer): logo, border 45%, dan latar 8% memakai warna merek, naik 2px, transisi 300ms.
- Tema terang: warna merek diturunkan terangnya ke maksimal OKLCH L 0.52 (fallback: `color-mix` 50% dengan hitam) agar logo saat hover tetap ≥ 3:1 terhadap kapsul. Campuran hitam 30% tidak cukup untuk logo kuning dan hampir putih (JavaScript 2.19, Java 1.96, Linux 2.43).
- Data: `content/skills.json` → `rail` (`icon`, `label`, `color`, `row`), bisa diedit di Pages CMS. Slug → path SVG di `src/lib/icons.ts`; slug yang tidak dikenal tampil sebagai `{ }`.
- Metrik lama (3, 2→1, 22.3K) tetap disimpan di `profile.json` tetapi tidak ditampilkan (keputusan pemilik: v2 tidak punya section About).

### 7.3 Selected projects (2026-12-15, menggantikan daftar + preview sticky)
- Judul dua warna ("Selected" `--strong`, "Projects" aksen), 64px, tanpa label nomor. Kanan: link ke /work.
- Tab proyek dalam satu bar kaca radius 16px; di ponsel digeser ke samping. Keyboard: panah kiri/kanan, Home, End.
- Panel studio radius 32px berisi bingkai browser 16:9 yang melayang pelan (loop kedua yang disetujui pemilik selain Stack rail; diam pada reduced motion). Panah dan titik mengganti screenshot proyek itu: cover lalu galeri. Nama halaman dari `cover_name` dan `gallery[].name`. Saat ganti proyek atau gambar, bingkainya tetap dan gambar baru memudar 600ms di atas gambar lama setelah selesai dimuat (`Crossfade.tsx`), jadi bingkai tidak pernah kosong.
- Desktop: lebar bingkai mengikuti tinggi layar (`--frame`), sehingga judul, tab, dan seluruh preview muat dalam satu layar; info di bawahnya.
- Info dua kolom: judul + ringkasan; nomor, garis posisi, Peran, Stack (`stack_main` atau lima pertama dari `stack`), Situs, tombol studi kasus dan situs.
- Ponsel: panah pindah ke baris indikator di bawah bingkai, info menumpuk.

### 7.4 More projects (2026-12-15, menggantikan daftar baris)
- Grid folder kaca oranye untuk proyek yang tidak featured dan tidak hidden: 3 kolom, 2 kolom sampai 980px, 1 kolom sampai 640px.
- Folder: tab di kiri atas, dua screenshot menyembul (`card_images`, atau gambar galeri pertama + cover), bagian depan kaca berisi nomor, status singkat, nama, `kind`, dan panah. Di bawahnya ringkasan maksimal tiga baris + stack.
- Hover dan fokus: glow oranye, bagian depan miring ke depan, screenshot naik dan melebar, panah berputar. Reduced motion: hanya glow dan warna.
- Tema terang: kacanya lebih pekat supaya teks putih tetap terbaca.

### 7.4b Halaman /work dan studi kasus (2026-12-15)
- /work: judul dua warna, lalu semua proyek sebagai folder yang sama (`ProjectFolder`, varian `compact`), maksimal empat per baris (3 di bawah 1100px, 2 di bawah 860px, 1 sampai 640px). Proyek yang punya situs live berlabel "Live".
- Studi kasus: cover dalam panel studio + bingkai browser seperti di beranda, tombol pil (`PillLink`), judul `--strong`, dan panel studi kasus berikutnya bergradasi studio dengan panah bulat putih.

### 7.4c Halaman pengalaman dan toolkit (2026-12-15)
Bagian ini mengganti detail 7.5 dan 7.6 yang berbeda; berlaku juga untuk section yang sama di beranda.
- Judul dua warna (`TwoTone`, teks `title` + `titleAccent`).
- Experience: timeline selebar kontainer, kartu radius 22px. Header posisi yang terbuka memakai `.studio-deep` (oranye gelap, teks putih) dengan tombol bulat putih. Isi dua kolom di desktop: pencapaian di kiri; stack, proyek, dan tombol pil di kanan.
- Membuka atau menutup posisi: header yang diklik tetap di tempatnya di layar (`useHoldInView`), dan tidak pernah di balik navbar. Scroll manual langsung menghentikannya.
- Detail pengalaman: fakta satu baris, judul `--strong`, dan panel posisi berikutnya sama dengan studi kasus (`NextCard`).
- Toolkit: setiap kategori berbentuk folder oranye tanpa efek hover karena bukan tautan. Isinya chip yang dipisah dari teks CMS pada tanda koma; logo diambil dari item Stack rail atau stack posisi kerja dengan nama yang sama, lalu dari `lib/icons.ts`. Kategori terakhir yang sendirian di barisnya melebar penuh.
- Pendidikan di panel kaca, "Beyond code" di panel `.studio-deep`.

### 7.4d Kontak (2026-12-15)
- /contact: `PageHeader` dengan judul dua warna, lalu panel studio radius 32px. Kiri: status ketersediaan, kota, dan jam WIB. Kanan: kotak kaca dengan email dan tombol pil.
- Beranda: panel yang sama dengan judul di dalamnya; kata aksen memakai `--accent-3` karena aksen studio putih.

### 7.4e Halaman 404 (2026-12-15)
- Navbar lengkap dan `PageHeader` dua warna seperti halaman lain, lalu `StudioPanel` (dipakai juga oleh Kontak): angka 404 besar di kiri, kotak kaca berisi tombol beranda, karya, dan kontak di kanan.

### 7.5 Experience
- Label `02 / Experience`, H2 "Where I've shipped".
- **Timeline accordion**: garis vertikal 2px (`--line`) dengan garis amber bergradasi di atasnya yang **terisi mengikuti scroll** (ikut menyesuaikan saat kartu dibuka atau ditutup). Titik 16px per posisi, sejajar baris jabatan: posisi terbaru terisi amber, lainnya berbingkai amber.
- Setiap posisi adalah kartu kaca radius 18px. Header kartu adalah satu `<button>` penuh lebar di dalam `h3`: kiri jabatan (Archivo 112%, 700, 20px) + "perusahaan · keterangan" (14px, `--text-2`); kanan periode (mono amber) + ikon plus dalam kotak 28px yang berputar 45° saat terbuka.
- Isi saat terbuka, dipisah garis tipis: `summary` satu kalimat (15px, `--on`), poin pencapaian (14px, `--text-2`), kapsul logo stack (logo 14px + nama, bentuk sama dengan chip Stack rail, ikon dari `lib/icons.ts`), lalu baris "Projects".
- Baris Projects: proyek dengan `case_study: true` yang tidak `hidden` menjadi tautan amber ke `/work/<slug>` + "→". Proyek lain hanya nama dalam kapsul netral, tanpa tautan. Daftar kosong: baris tidak tampil.
- Perilaku: satu kartu terbuka dalam satu waktu, posisi pertama terbuka saat dimuat, klik kartu yang terbuka menutupnya. Hover header: latar `--tint`; kartu tidak naik saat hover agar tidak bertabrakan dengan klik.
- Aksesibilitas: `aria-expanded` dan `aria-controls` pada tombol; panel `role="region"` + `aria-labelledby`; panel tertutup `inert` sehingga Tab melewatinya; tinggi header minimal 44px; focus ring amber di dalam kartu.
- Ponsel (< 860px): periode pindah ke bawah nama perusahaan, kapsul membungkus, kolom timeline 32px.

### 7.6 Toolkit + Education
- Label `03 / Toolkit`, H2 "What I work with".
- Grid 3×2 dengan garis pemisah 1px (gap 1px di atas latar `--line`), sel berlatar `--bg`: kategori (Archivo 112%) + isi.
- Di bawahnya, Education & certifications sebagai tiga baris sederhana: tahun (mono) · institusi · keterangan.
- "Beyond code" sebagai satu paragraf.

### 7.7 Contact
- Panel radius 28px berlatar `--surface-2` dengan dua cahaya radial amber (kanan atas dan kiri bawah).
- Kiri: label `04 / Contact`, H2 "Hiring a software engineer?", satu kalimat.
- Kanan: kotak kaca berisi tombol email terang (klik untuk menyalin, label berubah "Copied ✓" selama 1.8 detik) dan tiga tombol: GitHub ↗, LinkedIn ↗, Resume.

### 7.8 Footer
Satu baris: © tahun + nama, "Back to top".

---

## 8. Motion

Satu kurva untuk semua: `cubic-bezier(.16, 1, .3, 1)` (ease-out halus).

| Elemen | Gerakan | Durasi | Tujuan |
|---|---|---|---|
| Hero saat dimuat | Setiap kata/kelompok kata H1 muncul: opacity 0→1, translateY .45em→0, blur 10px→0. Jeda 50ms per kata. Status, paragraf, baris stack, tombol, dan potret menyusul. | 900ms | Mengarahkan mata ke headline |
| Section saat di-scroll | Opacity 0→1, translateY 48px→0, blur 6px→0, **terikat posisi scroll** (`animation-timeline: view()`, `animation-range: entry 0% cover 28%`) | mengikuti scroll | Memberi rasa kedalaman saat membaca |
| Garis timeline | `scaleY` 0→1 terikat scroll section Experience | mengikuti scroll | Indikator progres baca |
| Accordion Experience | Tinggi isi `grid-template-rows` 0fr→1fr, isi fade + naik 6px, ikon plus berputar 45°; reduced motion: langsung tanpa animasi | 400ms | Membuka detail tanpa melompat |
| Cahaya latar | Bergeser horizontal ±30% mengikuti progres scroll halaman | mengikuti scroll | Latar terasa hidup tanpa loop |
| Daftar proyek | Hover: latar + geser 12px; garis aktif melebar 0→28px | 300 sampai 400ms | Umpan balik pilihan |
| Preview proyek | Crossfade saat berganti | 300ms | Kontinuitas |
| Kartu kaca | Hover: naik 4px, border amber | 350ms | Umpan balik |
| Tombol | Hover: naik 2px; tombol utama memancarkan bayangan amber | 250ms | Umpan balik |
| Stack rail | Baris 1 `translateX` 0→-50% (60 detik), baris 2 sebaliknya (70 detik), linear, tanpa henti. Berhenti hanya selama kursor di atas kapsul (atau kapsul ditekan dan ditahan di layar sentuh), lalu lanjut dari posisi yang sama | 60 dan 70 detik | Elemen hidup di hero (pengecualian, lihat bagian 14) |

Implementasi:
- Reveal terikat scroll memakai CSS scroll-driven animations di dalam `@supports (animation-timeline: view())`. Fallback untuk browser lain: `IntersectionObserver` yang menambahkan class sekali saja.
- **Tidak ada** animasi berbasis waktu yang berulang (tanpa pulse, tanpa drift otomatis), dengan satu pengecualian yang disetujui pemilik: Stack rail (bagian 7.2 dan 14). Selain itu, satu-satunya pembaruan berkala adalah teks jam (bukan gerakan).
- Loop Stack rail tanpa celah: isi tiap baris diulang sampai satu salinan lebih lebar dari panel, lalu digandakan (salinan kedua `aria-hidden`) dan digeser tepat -50%. Hanya `transform`, tanpa JavaScript per frame.
- `prefers-reduced-motion: reduce`: semua animasi dan transisi dimatikan, elemen langsung tampil.
- Hanya `transform`, `opacity`, dan `filter` yang dianimasikan.

### 8.1 Preloader dan tirai antar halaman (2026-12-15)
- Kode di `src/intro/` (CSS, JS, markup), disisipkan langsung ke setiap HTML oleh `vite.config.ts` supaya sudah menutup sejak paint pertama. Huruf logo berupa path SVG, jadi tidak menunggu font.
- **Preloader**: sekali per sesi (`sessionStorage` kunci `intro`), sekitar 2,7 detik. Baru dimulai saat tab terlihat, jadi tidak habis di tab latar belakang. Halaman dirender di bawahnya, lalu tampil lewat lingkaran yang membesar. Hanya preloader yang memakai `mask`.
- **Tirai**: tiap halaman adalah dokumen sendiri. Halaman lama menaikkan tirai (0,48 detik), halaman baru dimuat dalam keadaan tertutup, lalu mengangkatnya (0,55 detik). Klik selama tirai berjalan diabaikan.
- **Kehalusan**: tirai baru terangkat setelah 5 frame berturut-turut lancar (maksimal 0,7 detik). Animasi masuk mulai dari opacity 0.002, bukan 0, supaya halaman sudah digambar selagi tertutup. `html` selalu punya scrollbar supaya logo tidak bergeser saat dokumen berganti.
- **Back/forward**: naiknya tirai memakai View Transition antar dokumen milik browser. Browser yang belum mendukung hanya menampilkan bagian terangkat.
- Selama `data-hold` ada di `<html>`, animasi masuk dijeda di frame pertama. Animasi masuk baru yang berbasis waktu harus ditambahkan ke daftar selector `data-hold` di `intro.css`.
- Reduced motion: tanpa preloader, pindah halaman hanya fade 0,15 detik.
- Garis miring logo: `--logo-slash`, `#FFCF4A` (gelap) dan `#E0A800` (terang).

---

## 9. Komponen kecil

- **Tombol utama**: gradasi amber (`--accent-3` → `--accent` → `--accent-2`), teks `--accent-ink` 700, radius 12px, padding 15×24px.
- **Tombol sekunder**: kaca, teks `--on` 600.
- **Tombol Resume di navbar**: latar `--on`, teks `--bg`.
- **Switch bahasa**: `EN / ID` mono, yang aktif `--on` + garis amber di bawah.
- **Toggle tema**: ikon matahari/bulan inline SVG (stroke 1.75px), `aria-label`.
- **Focus**: outline 2px `--accent`, offset 3px, di semua elemen interaktif.
- **Link keluar**: diberi `↗`. Link internal tanpa panah.

---

## 10. Suara tulisan
Sama seperti sebelumnya: kalimat pendek, konkret, orang pertama, tanpa em dash, tanpa kata kosong (seamless, cutting-edge, elevate, passionate), tanpa aforisme. Copy hero, metrik, dan judul section mengikuti board D1 dan `content/*.json` yang sudah ada. Judul section:

| Section | EN | ID |
|---|---|---|
| Work | Systems in real use | Sistem yang benar-benar dipakai |
| Experience | Where I've shipped | Tempat saya berkarya |
| Toolkit | What I work with | Yang saya pakai |
| Contact | Hiring a software engineer? | Sedang mencari software engineer? |

---

## 11. Aturan tampil konten
- Field kosong atau placeholder `[...]` tidak tampil.
- Link hanya muncul kalau URL nyata.
- Angka hanya dari CV.
- Foto: pakai foto asli resolusi tinggi; kalau belum ada, inisial "BS" di bingkai kaca.

---

## 12. Aksesibilitas & performa
- Semua kontras di bagian 3 sudah terukur; teks di atas kaca dicek di titik latar paling terang.
- Kontrol 44px minimal, keyboard penuh, menu mobile bisa ditutup dengan Escape.
- `backdrop-filter` maksimal pada elemen yang tercantum di bagian 5 (performa).
- Gambar punya `width`/`height`, foto hero `fetchpriority="high"`.

---

## 13. Perubahan dari versi live
**Diganti**: font (Bricolage + Instrument Sans → Archivo + Plex Mono), tampilan hero (kartu ID kaca), Selected work (daftar interaktif + preview sticky), Experience (kartu kaca + garis progres), panel kontak (gelap dengan cahaya amber + kotak kaca).
**Ditambah**: panel kaca, garis panduan vertikal, cahaya latar terikat scroll, animasi kata per kata, reveal terikat scroll, tilt kartu ID, jam WIB.
**Dipertahankan**: palet espresso + amber, dua tema, dua bahasa, konten dan angka, daftar Other projects.

---

## 14. Catatan keputusan dan pengecualian yang disetujui pemilik

| Keputusan | Alasan |
|---|---|
| Kaca di 6 jenis elemen (melebihi dosis default antislop 1 sampai 2) | Diminta pemilik sebagai inti gaya "futuristic glass"; dibatasi pada elemen yang mengapung di atas latar, tidak pada teks panjang atau daftar. |
| Gradasi pada frasa kunci headline | Satu titik fokus di hero; hanya di satu tempat. |
| Garis panduan vertikal di latar | Mempertegas struktur grid "engineered"; sangat samar sehingga tidak bersaing dengan konten. |
| Tema gelap sebagai default | Gaya panel instrumen yang menyala bertumpu pada ruang gelap; tema terang tetap lengkap. |
| MOTION 3 | Diminta pemilik agar halaman terasa hidup; semua gerakan punya tujuan dan tidak ada loop berbasis waktu, kecuali Stack rail di bawah. |
| Stack rail bergerak terus tanpa tombol Pause/Play (2026-12-08) | Pemilik memilih rail bergerak terus sebagai elemen hidup di hero; dihentikan dengan hover pada skill, dan diam total untuk prefers-reduced-motion. |
| Logo merek di Stack rail | Logo dikenali lebih cepat daripada nama saja; tampil monokrom dan baru berwarna saat hover, sehingga tidak menjadi pelangi di hero. |
| Archivo Expanded | Dipilih pemilik dari tiga opsi; terasa teknis dan modern. |
| Jam WIB di bawah potret hero | Data nyata yang memberi kesan "live" sekaligus memberi tahu zona waktu pemilik. |
| Experience sebagai timeline accordion (2026-12-08) | Pemilik memilih Opsi 1 dari tiga opsi: ringkas saat tertutup, detail (pencapaian, stack, proyek) hanya untuk posisi yang dibuka. |
