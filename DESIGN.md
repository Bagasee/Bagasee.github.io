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

### 3.1 Tema gelap (default)

| Token | Nilai | Fungsi | Kontras terukur |
|---|---|---|---|
| `--bg` | `#0D0B0A` | latar halaman | |
| `--surface-1` | `#2A1D14` | latar dalam bingkai foto/preview (atas) | |
| `--surface-2` | `#141110` | latar dalam bingkai (bawah), panel kontak | |
| `--on` | `#F2ECE6` | teks utama | 16.75:1 |
| `--text-2` | `#BDB3A9` | paragraf, deskripsi | 9.52:1 |
| `--text-3` | `#968B80` | meta: nomor, stack, label | 5.89:1 vs bg, 5.25:1 di atas kaca |
| `--accent` | `#FFA54A` | sinyal amber | 10.04:1 |
| `--accent-2` | `#E8742E` | ujung gradasi, cahaya latar | |
| `--accent-3` | `#FFD08A` | ujung terang gradasi, hover link | |
| `--accent-ink` | `#2B1600` | teks di atas tombol amber | 8.82:1 |
| `--accent-deep` | `#9A4409` | teks aksen di atas permukaan terang (label "Copy") | 5.59:1 vs `#F2ECE6` |
| `--ok` | `#7EC89A` | titik status "open to work" | 9.93:1 |
| `--line` | `rgba(255,255,255,.08)` | garis pemisah, border kaca | |
| `--guide` | `rgba(255,255,255,.035)` | garis panduan vertikal | |

### 3.2 Tema terang

| Token | Nilai | Kontras terukur |
|---|---|---|
| `--bg` | `#F5F1EC` | |
| `--surface-1` / `--surface-2` | `#EADFD3` / `#F0E9E1` | |
| `--on` | `#1D1915` | 15.54:1 |
| `--text-2` | `#564C43` | 7.44:1 |
| `--text-3` | `#6B6056` | 5.44:1 vs bg, 4.94:1 di atas kaca |
| `--accent` (teks, garis, angka) | `#9A4409` | 5.83:1 |
| `--accent-fill` (isi tombol) | `#FFA54A` | teks `--accent-ink` 8.82:1 |
| `--ok` | `#1F7A45` | 4.75:1 |
| `--line` | `rgba(29,25,21,.10)` | |
| `--guide` | `rgba(29,25,21,.05)` | |

Kaca di tema terang: `background: linear-gradient(160deg, rgba(255,255,255,.75), rgba(255,255,255,.45))`, border `rgba(29,25,21,.08)`, highlight atas `rgba(255,255,255,.9)`, bayangan `0 30px 80px -40px rgba(80,50,20,.25)`. Cahaya latar memakai amber dengan opacity setengah dari tema gelap.

Semua angka kontras dihitung dengan rumus WCAG 2.x. Pasangan baru di luar tabel wajib dihitung ulang.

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

### 7.1 Hero (direvisi 2026-12-08 atas permintaan pemilik: lebih umum, lebih sederhana, satu layar)
- **Satu layar penuh**: tinggi minimal `100svh - 72px` (navbar mengambang), konten di tengah secara vertikal. Ukuran H1 (`.t-hero`) mengikuti lebar **dan** tinggi layar: `clamp(30px, min(4.8vw, 8.2svh), 68px)`, cukup kecil agar "Software engineer." muat satu baris di desktop dan ponsel 375px, sehingga tombol tetap terlihat di layar 1280×720 sampai 1920×1080 dan ponsel 375×812.
- Grid dua kolom: kiri konten, kanan potret lebar 240 sampai 300px, sejajar tengah.
- Kiri: status (titik hijau statis), H1 umum berbasis peran ("Software engineer. I build, ship and maintain.") dengan frasa kunci bergradasi amber, paragraf intro (siapa, latar belakang, cara kerja), satu baris stack (Plex Mono, `Works with PHP / TypeScript / ...`, dari `profile.stack`), tombol utama + tombol sekunder.
- Panjang headline EN dan ID sengaja dibuat hampir sama agar jumlah barisnya sama di kedua bahasa.
- Kanan: **potret sederhana**: foto 4:5 dalam bingkai radius 24px dengan border tipis, tanpa kaca dan tanpa tilt. Di bawahnya: garis amber 24px, nama (Archivo 112%), peran, lalu `Kota · HH:MM WIB` (jam real-time, zona `Asia/Jakarta`).
- Mobile (< 860px): potret besar disembunyikan; identitas tampil sebagai satu baris ringkas di atas (foto 56px + nama + kota/jam).
- Foto wajib resolusi minimal 760px tinggi (2x) agar tajam.

### 7.2 Stack rail (menggantikan strip metrik, 2026-12-08)
- Panel kaca radius 22px, padding vertikal 22px, langsung di bawah hero. Header: "Stack" (Archivo 125%, 800, 20px) + keterangan mono `14 tools I ship with` / `14 tools yang saya pakai`; angkanya dihitung dari jumlah item. Tanpa tombol.
- Dua baris kapsul (`<ul>`/`<li>`): logo Simple Icons 22px (SVG inline, `aria-hidden`) + nama sebagai teks; radius 12px, border `--line`, latar `--tint`, jarak 12px. Item tanpa logo memakai simbol mono `{ }`. Tepi kiri dan kanan memudar dengan mask gradient (8% / 92%).
- Default monokrom: logo `text-2`, nama `on`. Hover (hanya perangkat dengan pointer): logo, border 45%, dan latar 8% memakai warna merek, naik 2px, transisi 300ms.
- Tema terang: warna merek diturunkan terangnya ke maksimal OKLCH L 0.52 (fallback: `color-mix` 50% dengan hitam) agar logo saat hover tetap ≥ 3:1 terhadap kapsul. Campuran hitam 30% tidak cukup untuk logo kuning dan hampir putih (JavaScript 2.19, Java 1.96, Linux 2.43).
- Data: `content/skills.json` → `rail` (`icon`, `label`, `color`, `row`), bisa diedit di Pages CMS. Slug → path SVG di `src/lib/icons.ts`; slug yang tidak dikenal tampil sebagai `{ }`.
- Metrik lama (3, 2→1, 22.3K) tetap disimpan di `profile.json` tetapi tidak ditampilkan (keputusan pemilik: v2 tidak punya section About).

### 7.3 Selected work (interaktif)
- Header: label `01 / Selected work`, H2 "Systems in real use", petunjuk kecil "Select a project to preview".
- Grid 5:7. Kiri: daftar proyek unggulan (nomor, judul, stack mono). Item aktif: nomor dan judul terang, garis amber 28px di kanan. Hover: latar tipis + bergeser 12px ke kanan.
- Kanan (sticky 110px dari atas): bingkai kaca berisi bilah domain (titik amber + domain dalam mono) dan **screenshot asli**; di bawahnya judul, deskripsi, dan peran (amber).
- Pergantian proyek: preview melakukan crossfade 300ms (opacity + translateY 8px).
- Mobile: daftar menjadi kartu bertumpuk, masing-masing dengan screenshot sendiri (tanpa sticky).
- Selama screenshot belum ada: area preview diisi gradasi gelap dengan cahaya amber di sudut dan teks `Screenshot: <nama proyek>` dalam mono. Tidak boleh ada blok skeleton palsu.

### 7.4 Other projects
Daftar baris (bukan kartu) di bawah Selected work: nomor · nama · satu kalimat · stack. Hover sama dengan daftar proyek unggulan.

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
