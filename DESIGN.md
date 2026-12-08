# DESIGN.md: Portofolio Bagas Setya Nugraha

Arah desain untuk https://bagasee.github.io. File ini berisi **arah visual** (identitas, warna, tipografi, komposisi, motion, dan suara tulisan). Konten faktual tetap bersumber dari `content/*.json` (berasal dari CV, lihat PRD bagian 7). File ini menggantikan PRD bagian 5 dan 6 untuk urusan tampilan. Fitur fungsional di PRD bagian 4 (dua bahasa, dua tema, Pages CMS, deploy) tetap berlaku.

Dipakai bersama antislop sebagai filter.

```
Dial: ENERGY 2 / RHYTHM 3 / MOTION 2
```

---

## 1. Design Read

> Reading this as: personal portfolio of a full-stack web developer for tech recruiters and engineering leads in Indonesia, in a warm, quiet, editorial "workbench at night" language, dial ENERGY 2 / RHYTHM 3 / MOTION 2.

| Dial | Nilai | Artinya di halaman ini |
|---|---|---|
| ENERGY | 2 | Percaya diri tapi tenang. Satu momen kuat di hero dan satu di kontak, sisanya membiarkan isi yang bicara. |
| RHYTHM | 3 | Setiap section punya komposisi berbeda: asimetris, daftar, baris lebar, dua kolom. Tidak ada dua section berurutan dengan pola yang sama. |
| MOTION | 2 | Reveal ringan saat scroll, transisi state, satu indikator progres di timeline. Tidak ada animasi yang berulang terus-menerus. |

Pertanyaan uji: kalau nama "Bagas" diganti nama lain, halaman ini harus tetap terasa milik orang yang **membangun sistem untuk bisnis nyata** (dealer mobil, data internal Telkom group), bukan template developer generik.

---

## 2. Kepribadian

- **Hangat, tekun, membumi.** Seperti meja kerja yang diterangi satu lampu: fokus, tidak berisik.
- **Bukti di atas klaim.** Screenshot nyata, diagram nyata, angka dari CV. Tidak ada dekorasi yang menggantikan bukti.
- **Editorial, bukan dashboard.** Lebih mirip majalah teknik yang rapi daripada aplikasi SaaS.

Yang **bukan** kepribadian halaman ini: neon, futuristik, "AI-powered", efek kaca di mana-mana, kartu bertumpuk-tumpuk, deretan logo bergerak.

---

## 3. Motif identitas

Halaman ini punya **dua motif** yang diulang secara konsisten. Keduanya kecil dan spesifik.

### 3.1 Lampu kerja (satu sumber cahaya)
Satu cahaya amber hangat yang datang dari bawah hero, seperti lampu meja yang menyinari judul. Bentuknya: elips lebar di bawah hero dengan tepi atas tipis bercahaya dan pendar lembut ke atas.
- **Hanya muncul di hero** (dan versi yang jauh lebih lemah di panel kontak, sebagai penutup cerita).
- **Statis.** Tidak bergerak, tidak berdenyut.
- **Alasan:** memberi satu titik fokus pada headline dan menjadi tanda tangan visual. Satu cahaya terasa disengaja; banyak cahaya terasa seperti template.

### 3.2 Tanda ukur (amber tick)
Garis pendek horizontal **16×2px berwarna aksen**, seperti tanda pada penggaris kerja. Dipakai untuk:
- Penanda di depan label section (`01  Selected work`).
- Penanda menu navigasi yang sedang aktif (di bawah teks).
- Penanda posisi saat ini di timeline pengalaman.
- Garis bawah link teks saat hover (memanjang dari 16px ke lebar penuh).

**Alasan:** satu gestur kecil yang berulang menjadikan halaman "milik" pemiliknya, menggantikan badge, pill, dan glow yang sebelumnya dipakai sebagai penanda.

---

## 4. Warna

### 4.1 Struktur palet
- **Netral hangat** (espresso di tema gelap, kertas di tema terang): tidak dihitung sebagai warna inti.
- **1 aksen: Amber** (`--accent`). Dipakai di momen kunci saja.
- **1 warna pendukung: Ember** (`--ember`). **Hanya** sebagai ujung gradasi di dua tempat (lihat 4.4).
- **1 warna fungsional: hijau status.** Hanya untuk penanda "open to work" karena menandai keadaan nyata.

Warna aksen per proyek (sky, mint, coral, tangerine) di versi live **dihapus**. Proyek dibedakan oleh screenshot, nomor urut, dan komposisi, bukan oleh warna.

### 4.2 Token tema gelap (default)

| Token | Hex | Fungsi | Kontras terukur |
|---|---|---|---|
| `--bg` | `#12100E` | latar halaman | |
| `--surface` | `#1A1715` | bingkai media, panel | |
| `--surface-2` | `#23201D` | area di dalam panel, hover baris | |
| `--line` | `#34302B` | hairline pemisah (dekoratif) | |
| `--line-strong` | `#766C62` | border kontrol (tombol outline, input) | 3.70:1 vs bg |
| `--text` | `#F2ECE6` | teks utama | 16.20:1 vs bg |
| `--text-2` | `#BDB3A9` | teks sekunder, paragraf panjang | 9.21:1 vs bg, 8.65:1 vs surface |
| `--text-3` | `#968B80` | meta: tanggal, stack, label kecil | 5.70:1 vs bg, 4.86:1 vs surface-2 |
| `--accent` | `#FFA54A` | link, tanda ukur, tombol utama, fokus | 9.70:1 vs bg |
| `--accent-ink` | `#2B1600` | teks di atas `--accent` | 8.82:1 |
| `--ember` | `#E8742E` | ujung gradasi saja | ink di atasnya 5.72:1 |
| `--ok` | `#7EC89A` | titik status "open to work" | 9.60:1 vs bg |

### 4.3 Token tema terang

| Token | Hex | Fungsi | Kontras terukur |
|---|---|---|---|
| `--bg` | `#F7F3EE` | latar halaman (kertas hangat) | |
| `--surface` | `#FFFFFF` | bingkai media, panel | |
| `--surface-2` | `#EFE8E0` | area di dalam panel, hover baris | |
| `--line` | `#DDD3C8` | hairline pemisah (dekoratif) | |
| `--line-strong` | `#8E8072` | border kontrol | 3.47:1 vs bg |
| `--text` | `#1D1915` | teks utama | 15.81:1 vs bg |
| `--text-2` | `#564C43` | teks sekunder | 7.57:1 vs bg |
| `--text-3` | `#6B6056` | meta | 5.54:1 vs bg, 5.04:1 vs surface-2 |
| `--accent` | `#9A4409` | link, tanda ukur, fokus (amber gelap agar terbaca) | 5.93:1 vs bg, 5.39:1 vs surface-2 |
| `--accent-fill` | `#FFA54A` | isi tombol utama (sama dengan tema gelap) | |
| `--accent-ink` | `#2B1600` | teks di atas `--accent-fill` | 8.82:1 |
| `--ember` | `#E8742E` | ujung gradasi saja | |
| `--ok` | `#1F7A45` | titik status | 4.84:1 vs bg |

Di tema gelap, `--accent-fill` sama dengan `--accent`.

Semua angka di atas dihitung dengan rumus WCAG 2.x, bukan perkiraan. Pasangan baru di luar tabel wajib dihitung ulang.

### 4.4 Aturan pemakaian
- **Aksen muncul di:** tombol utama (satu per layar), tanda ukur, link teks, focus ring, angka metrik di hero, posisi saat ini di timeline. **Tidak** di ikon, latar section, border kartu, atau bayangan.
- **Gradasi hanya di dua tempat**, keduanya amber ke ember:
  1. Cahaya "lampu kerja" di hero (alasan: titik fokus headline).
  2. Latar panel kontak (alasan: momen ajakan terakhir, satu-satunya blok warna penuh di halaman).
- **Teks gradasi: tidak dipakai.** Penekanan di headline cukup dengan warna aksen solid.
- **Glow: maksimal 1 elemen**, yaitu tepi cahaya di hero.

---

## 5. Tipografi

| Peran | Font | Alasan |
|---|---|---|
| Display (H1, H2, judul proyek) | **Bricolage Grotesque** (variable, `opsz` + `wght`) | Grotesk dengan karakter sedikit "buatan tangan" di ukuran besar. Terasa hangat dan personal, cocok dengan konsep meja kerja, dan tidak termasuk daftar font default AI. |
| Body & UI | **Instrument Sans** | Sangat terbaca di 15 sampai 18px, bentuknya tenang sehingga tidak bersaing dengan display. |
| Data (tanggal, stack, nomor, angka) | **IBM Plex Mono** | Asal-usulnya font engineering, lebih hangat dari Space Mono. Dipakai kecil dan hemat, hanya untuk data, dengan `tabular-nums`. |

Semua di-self-host lewat `@fontsource`. Space Grotesk dan Space Mono dari versi live **tidak dipakai lagi**.

### 5.1 Skala (fluid)

| Token | Font | Ukuran | Line height | Tracking | Berat |
|---|---|---|---|---|---|
| `display` | Bricolage | `clamp(40px, 6vw, 76px)` | 1.04 | -0.03em | 600, opsz maks |
| `h2` | Bricolage | `clamp(28px, 3.4vw, 44px)` | 1.1 | -0.02em | 600 |
| `h3` | Bricolage | `clamp(22px, 2.2vw, 30px)` | 1.2 | -0.01em | 600 |
| `statement` | Bricolage | `clamp(22px, 2.4vw, 32px)` | 1.35 | -0.01em | 400 |
| `body-lg` | Instrument | 19px (mobile 17px) | 1.6 | 0 | 400 |
| `body` | Instrument | 16px | 1.65 | 0 | 400 |
| `ui` | Instrument | 15px | 1.4 | 0 | 500 |
| `meta` | Plex Mono | 13px | 1.5 | 0 | 400 |

### 5.2 Aturan
- **Sentence case** untuk semua judul dan label. Tidak ada label UPPERCASE dengan letter-spacing lebar.
- Label section: nomor mono + tanda ukur + judul pendek dalam sentence case, contoh: `01  ▬  Selected work` (▬ = tanda ukur 16×2px, bukan karakter).
- Mono hanya untuk data, tidak untuk judul atau kalimat.
- Panjang baris paragraf maksimal ~68 karakter (`max-width: 34em`).

---

## 6. Layout & spacing

- Container: `max-width: 1200px`, padding samping `clamp(20px, 4vw, 40px)`.
- Grid desktop 12 kolom, gap 24px. Komposisi section memakai span yang berbeda-beda (lihat bagian 9).
- **Breakpoint berdasarkan konten, tiga state:**
  - `< 640px`: satu kolom.
  - `640px sampai 1023px`: dua kolom di tempat yang muat (daftar proyek, kontak), sisanya satu kolom.
  - `≥ 1024px`: komposisi penuh.
- **Skala spacing:** 4, 8, 12, 16, 24, 32, 48, 64, 96, 144 px.
- **Jarak antar section sengaja bervariasi** (RHYTHM 3): hero ke "about" 96px, about ke "work" 144px (jeda besar sebelum bagian utama), antar proyek 96px, work ke "other projects" 64px (masih satu cerita), dan seterusnya. Mobile: kira-kira setengahnya.
- Tidak ada `100vh` untuk section. Hero mengikuti tinggi isinya.

---

## 7. Bentuk, garis, kedalaman

- **Radius:** 6px (tombol, input, toggle), 12px (bingkai media), 20px (panel kontak). Tidak ada elemen berbentuk pill.
- **Garis:** hairline 1px `--line` untuk memisahkan baris dan section. Border kontrol memakai `--line-strong`.
- **Bayangan:** hanya di dua elemen, yaitu bingkai screenshot proyek unggulan (alasan: screenshot "diangkat" sebagai bukti utama) dan navbar saat discroll (alasan: memisahkan nav dari konten di bawahnya). Elemen lain datar.
- **Efek kaca (blur):** hanya navbar (alasan: teks tetap terbaca saat konten lewat di belakangnya).
- **Tekstur grain:** tidak dipakai. **Background grid:** tidak dipakai.

---

## 8. Komponen

### 8.1 Navbar
- Tinggi 60px. Kiri: monogram teks "B." (Bricolage 600, warna `--text`, titik berwarna aksen) + nama "Bagas Setya Nugraha" (tersembunyi di < 640px).
- Tengah atau kanan: Work, Experience, Toolkit, Contact. Item aktif ditandai tanda ukur di bawah teks.
- Kanan: switch bahasa `EN / ID` (teks biasa, yang aktif `--text` + tanda ukur, yang tidak aktif `--text-3`), toggle tema (ikon matahari/bulan dengan `aria-label`), tombol **Resume** (outline, `--line-strong`).
- Mobile: tombol bertuliskan "Menu" (bukan ikon saja) membuka sheet dengan daftar link, bisa ditutup dengan Escape, fokus kembali ke tombol.

### 8.2 Tombol
- **Primary:** isi `--accent-fill`, teks `--accent-ink`, radius 6px, padding 12×20px, tinggi minimal 44px. Satu primary per layar.
- **Secondary:** transparan, border 1px `--line-strong`, teks `--text`.
- **Link teks:** warna `--accent`, garis bawah tanda ukur yang memanjang saat hover.
- Hover: warna sedikit lebih terang/gelap + transisi 150ms. Active: turun 1px. Disabled: opacity 0.5 + `cursor: not-allowed`.
- **Panah:** hanya `↗` pada link yang membuka situs lain (alasan: memberi tahu bahwa link keluar dari halaman). Tombol internal tanpa panah.

### 8.3 Bingkai media (bukti proyek)
- **Bingkai browser:** panel `--surface`, radius 12px, bilah atas 32px berisi domain situs dalam Plex Mono `--text-3` (contoh `ford-tomdealers.co.id`). Tanpa titik merah-kuning-hijau.
- **Bingkai HP:** untuk Moment, rasio 9:19.5, radius 28px, border 1px `--line-strong`.
- **Placeholder jujur** (selama screenshot belum ada): area `--surface-2` polos dengan teks tengah `Screenshot: <nama proyek>` dalam `meta`. Tidak ada blok skeleton abu-abu yang pura-pura menjadi UI.
- Semua gambar punya `width`/`height` atau `aspect-ratio`, `alt` yang deskriptif, dan `loading="lazy"` kecuali yang terlihat di layar pertama.

### 8.4 Diagram (Database merge engine)
Diagram SVG sederhana yang menggambarkan arsitektur nyata: dua kotak "Server A" dan "Server B" → kotak "Merge engine" → kotak "TiDB". Garis 1.5px `--line-strong`, kotak `--surface-2`, teks `meta`. Kotak tujuan diberi tanda ukur. Ini menggantikan panel dekoratif sebelumnya.

### 8.5 Data stack (bukan pill)
Teknologi ditulis sebagai teks mono `--text-3` dipisah titik tengah: `PHP · JavaScript · MySQL`. Tidak ada kapsul, border, atau latar.

### 8.6 Status "open to work"
Titik 8px `--ok` **statis** + teks `Open to full-stack roles`. Tidak berdenyut, tidak bercahaya. Alasan: menandai keadaan nyata.

### 8.7 Fokus
`:focus-visible` = outline 2px `--accent`, offset 3px, di semua elemen interaktif, di kedua tema. `cursor: pointer` diset sekali di base layer.

### 8.8 Ikon
Hanya di tempat yang membutuhkan: toggle tema, `↗` link keluar, ikon GitHub dan LinkedIn di kontak. Ikon dibuat sebagai SVG inline dengan stroke 1.75px yang konsisten. Tidak ada ikon dekoratif di judul atau kategori.

---

## 9. Komposisi per section

Urutan section tetap seperti versi live (kecuali marquee dihapus). Komposisinya yang berubah.

### 9.1 Hero: asimetris, satu titik fokus
- Grid 12 kolom. Kolom 1 sampai 8: baris identitas kecil (foto bulat 64px, nama, lokasi, status), lalu **H1** (`display`), paragraf intro (`body-lg`, `--text-2`), lalu tombol primary "See selected work" + secondary "Email me".
- Kolom 10 sampai 12 (sejajar bagian bawah H1): **tiga fakta** tersusun vertikal, dipisah hairline. Angka di `h3` warna `--accent` (font Bricolage), keterangan di `meta`. Bukan kartu.
- Di bawah semuanya: cahaya **lampu kerja** (motif 3.1).
- Mobile: fakta pindah ke bawah tombol sebagai tiga baris.
- Foto: lingkaran 64px. Selama foto belum ada, tampil inisial "BS" di lingkaran `--surface-2` (bukan teks "FOTO").

### 9.2 About: dua kolom editorial
- Kiri (kolom 1 sampai 7): satu paragraf **statement** besar (`statement`), diikuti dua paragraf `body` biasa.
- Kanan (kolom 9 sampai 12): daftar definisi (`<dl>`) tanpa kotak: Now, Based in, Education, Languages. Label `meta`, nilai `ui`. Dipisah hairline.
- Tidak ada bento grid.

### 9.3 Selected work: baris lebar bergantian, bobot berbeda
Proyek tidak ditampilkan dengan ukuran yang sama, karena bobotnya memang berbeda:
1. **Ford & Baic + CRM (flagship):** lebar penuh. Bingkai browser besar (kolom 1 sampai 12) di atas, lalu di bawahnya dua kolom: kiri judul + ringkasan, kanan daftar fakta (Role, Stack, Status) + link.
2. **Database merge engine:** teks kiri (kolom 1 sampai 5), diagram kanan (kolom 6 sampai 12).
3. **Love MUA** dan **Moment:** dua kolom berdampingan, masing-masing bingkai media + judul + satu kalimat + stack. Moment memakai bingkai HP.
- Setiap proyek diawali nomor mono `01`, `02`, dan seterusnya.
- **Tanpa sticky stacking.** Bobot visual sudah datang dari ukuran dan komposisi.
- Link "Read case study" **tidak ditampilkan** sampai halaman detail benar-benar ada.

### 9.4 Other projects: daftar seperti buku catatan
Tabel/daftar satu baris per proyek: nomor · nama · satu kalimat · stack. Hover baris: latar `--surface-2` + tanda ukur muncul di kiri. Di mobile: nama dan kalimat bertumpuk, stack di baris kedua. Bukan grid kartu.

### 9.5 Experience: kolom tanggal + garis progres
- Kiri (kolom 1 sampai 3): tanggal dalam `meta`. Kanan (kolom 4 sampai 12): jabatan (`h3`), perusahaan (`ui`, `--text-2`), poin pencapaian (`body`).
- Garis vertikal tipis `--line` di antara kolom. Bagian garis yang sudah dilewati scroll berubah menjadi `--accent` (indikator progres baca). Posisi saat ini (TOM Dealers Group) ditandai tanda ukur.

### 9.6 Toolkit: daftar definisi dua kolom
- Kiri: kategori (Frontend, Backend, Database, Infrastructure, Mobile & CMS, Design) dalam `ui` 600. Kanan: isi dalam `body`.
- "Beyond code" ditulis sebagai satu paragraf kalimat biasa, bukan deretan chip.
- Tanpa ikon kategori.

### 9.7 Education
Tiga baris sederhana di bawah Toolkit: tahun (`meta`) · institusi (`ui` 600) · keterangan (`body`, `--text-2`).

### 9.8 Contact: satu blok warna penuh
- Panel radius 20px dengan gradasi amber ke ember (satu-satunya blok warna di halaman). Teks `--accent-ink`.
- Kiri: H2 + satu kalimat. Kanan: alamat email besar (`h3`) yang bisa diklik (`mailto:`) + tombol kecil "Copy" + link GitHub, LinkedIn, Resume.
- Tanpa lingkaran dekoratif dan tanpa grain.

### 9.9 Footer
Satu baris: `© 2026 Bagas Setya Nugraha` kiri, `Back to top` kanan. Sumber kode di GitHub sebagai link teks (opsional).

---

## 10. Motion

| Elemen | Gerakan | Tujuan |
|---|---|---|
| Hero saat pertama dimuat | Identitas, H1, intro, tombol muncul berurutan (opacity 0→1, translateY 12px→0), 500ms, jeda 60ms, easing `cubic-bezier(.2,0,0,1)` | Mengarahkan mata ke headline lebih dulu |
| Section saat masuk layar | Opacity + translateY 8px, 400ms, sekali saja | Memberi tanda section baru tanpa mengganggu |
| Bingkai screenshot unggulan | Saat masuk layar: scale 0.98→1 + opacity, 600ms | Menonjolkan bukti utama |
| Garis progres timeline | Mengikuti progres scroll section Experience | Menunjukkan posisi baca |
| Tanda ukur pada link | Lebar 16px → 100% saat hover, 200ms | Umpan balik hover |
| Hover baris & tombol | Warna/latar, 150ms | Umpan balik |

**Tidak ada:** marquee, aurora bergerak, cahaya berdenyut, titik status berdenyut, count-up angka, kartu sticky, parallax. Tidak ada gerakan yang berjalan lebih dari 5 detik.

Saat `prefers-reduced-motion: reduce`: semua gerakan di atas dimatikan, elemen langsung tampil.

---

## 11. Suara tulisan

### 11.1 Prinsip
- Kalimat pendek, konkret, orang pertama ("I build", "Saya membangun").
- Sebut hal nyata: nama perusahaan, jenis sistem, siapa yang memakainya.
- **Tidak ada em dash.** Pakai titik, koma, titik dua, atau kurung.
- Tidak ada kata kosong: unlock, elevate, seamless, cutting-edge, passionate, robust, journey, next-level, dan sejenisnya.
- Tidak ada aforisme ("X by degree, Y by necessity") dan kalimat penutup dramatis.
- Rentang tanggal ditulis `Nov 2024 to now` / `Nov 2024 sampai sekarang`.

### 11.2 Usulan copy (bisa diedit pemilik di Pages CMS)

| Bagian | EN | ID |
|---|---|---|
| H1 | I build the web systems a car dealer group runs on every day. | Saya membangun sistem web yang dipakai sehari-hari oleh grup dealer mobil. |
| Intro | Full-stack developer in South Tangerang. I run IT and digital for TOM Dealers Group (Ford and Baic): three company websites, a test-drive booking CRM and the sales reports management works from. | Full-stack developer di Tangerang Selatan. Saya memegang IT dan digital di TOM Dealers Group (Ford dan Baic): tiga website perusahaan, CRM booking test drive, dan laporan penjualan yang dipakai manajemen. |
| Tombol hero | See selected work · Email me | Lihat karya pilihan · Kirim email |
| Fakta 1 | **3** company websites in production | **3** website perusahaan yang sudah live |
| Fakta 2 | **2 → 1** database servers merged by a tool I built at Infomedia | **2 → 1** server database digabung oleh tool buatan saya di Infomedia |
| Fakta 3 | **22.3K** organic followers across the dealer group's accounts | **22,3K** pengikut organik di akun grup dealer |
| About statement | Most of my work runs inside real businesses: a dealer group selling cars, a Telkom subsidiary moving data between servers. I like the part where software meets the people who use it every day. | Sebagian besar pekerjaan saya berjalan di dalam bisnis nyata: grup dealer yang menjual mobil, anak perusahaan Telkom yang memindahkan data antar server. Saya suka bagian ketika software bertemu orang yang memakainya setiap hari. |
| Judul Work | Selected work | Karya pilihan |
| Judul Experience | Experience | Pengalaman |
| Judul Toolkit | What I work with | Yang saya pakai |
| Judul Contact | Hiring a full-stack developer? | Sedang mencari full-stack developer? |
| Teks Contact | Email is the fastest way to reach me. I reply within two working days. | Email adalah cara tercepat menghubungi saya. Saya membalas dalam dua hari kerja. |

Catatan: kalimat "I reply within two working days" adalah janji. Pakai hanya kalau pemilik setuju; kalau tidak, hapus.

---

## 12. Aturan tampil konten

- Field kosong atau masih placeholder (`[...]`) **tidak ditampilkan** di situs live. Baris "Role" untuk Love MUA dan Moment disembunyikan sampai diisi.
- Link hanya muncul kalau URL-nya nyata.
- Angka hanya yang ada di CV.
- Foto profil: inisial "BS" sampai foto asli diunggah.

---

## 13. Perubahan dari versi live

Dihapus: aurora bergerak, sorot cahaya conic, grain, background grid, marquee, bento grid, kartu sticky stacking, teks gradasi, warna aksen per proyek (sky, mint, coral, tangerine), titik status berdenyut, count-up angka, ikon Lucide di Toolkit, pill tag, label UPPERCASE mono, em dash di semua copy, link "Read case study" ke `#work`, font Space Grotesk dan Space Mono.

Dipertahankan: palet espresso + amber, dua tema, dua bahasa, cahaya horizon (disederhanakan menjadi "lampu kerja" statis), panel kontak berwarna penuh, angka metrik dari CV, urutan section.

Ditambah: motif tanda ukur, bingkai browser/HP untuk screenshot, diagram arsitektur merge engine, daftar "buku catatan" untuk proyek lain, garis progres timeline, komposisi berbeda per section.

---

## 14. Catatan keputusan (alasan satu baris)

| Keputusan | Alasan |
|---|---|
| Tema gelap sebagai default | Identitas "meja kerja di malam hari" bertumpu pada satu cahaya hangat di ruang gelap; tema terang tetap lengkap untuk yang membutuhkan. |
| Satu aksen amber | Amber adalah warna lampu kerja; satu aksen membuat momen pentingnya terlihat. |
| Bricolage Grotesque | Grotesk berkarakter yang terasa dibuat tangan, sesuai kepribadian hangat dan tekun. |
| IBM Plex Mono hanya untuk data | Data (tanggal, stack, nomor) perlu lebar karakter seragam; kalimat tidak. |
| Komposisi berbeda per section | Isi tiap section berbeda bentuknya (cerita, daftar, bukti visual, kronologi). |
| Proyek dengan bobot berbeda | Flagship dipakai bisnis setiap hari, proyek kuliah tidak; ukuran tampilan mengikuti bobot itu. |
| Daftar, bukan kartu, untuk proyek lain | Delapan proyek kecil lebih mudah dipindai sebagai daftar daripada grid kartu yang seragam. |
| Tanpa sticky stacking | Gerakan pin tidak sesuai dial MOTION 2, dan bobot proyek sudah ditunjukkan oleh komposisi. |
| Gradasi hanya di hero dan kontak | Dua momen kunci: pembuka dan ajakan terakhir. |
| Blur hanya di navbar | Menjaga keterbacaan nav saat konten lewat di belakangnya. |
| Tanpa ikon dekoratif | Label teks sudah cukup jelas; ikon generik tidak menambah informasi. |
| `↗` hanya pada link keluar | Memberi tahu pengunjung bahwa link membuka situs lain. |
