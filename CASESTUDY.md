# CASESTUDY.md: Template halaman studi kasus proyek

Spesifikasi untuk menambahkan **halaman detail proyek** (`/work/<slug>`) ke portofolio bagasee.github.io. Satu format isian dan satu desain halaman dipakai ulang untuk setiap proyek. Proyek pertama (pilot): **Togean Ticket**.

Dipakai bersama `DESIGN.md` v2 ("Futuristic glass") dan antislop. Semua aturan warna, font, kaca, dan motion mengikuti `DESIGN.md`.

Acuan visual: `_bahan/reference-casestudy.dc.html` (mockup yang sudah disetujui pemilik). Sintaks `{{...}}`, `<sc-for>`, dan `<x-dc>` di file itu adalah format prototipe, bukan kode untuk ditiru. Kotak bergaris putus-putus oranye di mockup adalah penanda field yang belum diisi dan **tidak boleh tampil di situs**.

---

## 1. Struktur URL

```
/work                 Daftar semua proyek (unggulan + lainnya)
/work/<slug>          Halaman studi kasus (hanya untuk proyek dengan case_study: true)
```

- Setiap halaman di-generate sebagai **HTML statis saat build** (prerender/SSG), sehingga URL bisa dibuka langsung, dibagikan, dan terbaca mesin pencari di GitHub Pages. Routing hanya di sisi browser tidak cukup.
- Setiap halaman punya `<title>`, meta description, dan Open Graph sendiri (dari `title`, `summary`, `cover`).
- `/work/<slug>` yang tidak ada mengarah ke halaman 404 yang sudah ada.
- Beranda: kartu proyek dengan `case_study: true` menampilkan link "Read case study" / "Baca studi kasus" ke halamannya. Proyek lain tidak punya link tersebut.

---

## 2. Penyimpanan konten

- Satu file per proyek: `content/projects/<slug>.md` (YAML frontmatter, tanpa body; semua isi ada di frontmatter agar terstruktur). Acuan format: `content/projects/togean-ticket.md`, `togean-cruises.md`, dan `sulawesi-travel.md`.
- Gambar dan video disimpan di `public/uploads/projects/<slug>/`, dalam format WebP untuk gambar. Nama file menyebut isinya, misalnya `home.webp`, `trip.webp`, `route.webp`, bukan `cover.webp`. Sampul 16:9 (1600x900).
- Semua teks yang tampil di halaman memakai objek dua bahasa `{ en, id }`, dan keduanya diisi lengkap.

### Blok komentar sumber fakta

Setiap file dibuka dengan blok komentar YAML (`#`) sebelum field pertama. Isinya:
- sumber fakta beserta tanggalnya (repo, riwayat git sampai tanggal tertentu, dump database, situs live yang dibaca pada tanggal tertentu, jawaban pemilik);
- bagian mana yang dikerjakan pemilik dan mana yang bukan (rekan kerja disebut menurut perannya, tidak pernah dengan nama);
- asal screenshot (situs live, salinan lokal, atau build lokal, beserta tanggalnya) dan apa yang sengaja tidak ditampilkan.

Komentar tidak tampil di situs. Contoh:

```yaml
---
# Facts come from the <repo> repository (git history up to <date>) and the owner's answers
# (<date>). Only the owner's part is described: <what he did>. <What was not his> was not his.
# Screenshots were taken from <source> in <month year>.
```

### Gaya tulisan

- Konkret dan bisa dibuktikan: nama fitur, angka, dan alur yang benar-benar ada di kode atau di situs.
- Orang pertama ("I", "saya") di bagian yang menceritakan pekerjaan pemilik.
- EN dan ID diisi lengkap; ID bukan terjemahan kata per kata.
- Tanpa em dash. Pakai koma, titik, titik dua, atau tanda kurung.
- Hanya menceritakan bagian yang dikerjakan pemilik.

### Placeholder dan [PERLU KONFIRMASI]

- Nilai kosong (`""`, `[]`, atau objek dengan `en` dan `id` kosong) tidak dirender, termasuk judul section-nya.
- Nilai yang seluruhnya berupa `[...]` dianggap kosong.
- Teks apa pun yang mengandung `[PERLU KONFIRMASI]` dianggap kosong dan tidak pernah tampil. Pakai tanda ini untuk fakta yang belum dipastikan pemilik.

---

## 3. Skema frontmatter

Urutan blok dan field mengikuti file acuan.

```yaml
---
# Blok komentar sumber fakta (lihat bagian 2)

# ===== Identity =====
slug: togean-ticket
title: { en: "", id: "" }
short_title: ""                      # nama pendek di daftar proyek dan breadcrumb; kosong = pakai title
summary: { en: "", id: "" }          # 1 kalimat
role: { en: "", id: "" }             # contoh: "Full-stack developer: public site, API and staff CMS"
period: { en: "", id: "" }           # contoh: "Oct to Nov 2026"
team: { en: "", id: "" }             # contoh: "Solo" / "2 people, with a DevOps engineer on CI and deploy"
context: { en: "", id: "" }          # perusahaan, klien, kuliah, atau pribadi
stack: []                            # daftar teknologi, ditulis satu kali (tidak diterjemahkan)
cover: ""                            # /uploads/projects/<slug>/<isi>.webp (1600x900)
cover_caption: { en: "", id: "" }    # asal dan waktu screenshot

# ===== Display =====
hidden: false                        # true = tidak tampil di beranda, /work, halaman studi kasus, dan sitemap
featured: true                       # tampil besar di beranda
case_study: true                     # punya halaman /work/<slug>
order: 1                             # 1 sampai 3 dipakai Togean Ticket, Togean Cruises, Sulawesi Travel
status: ""                           # opsional: live / demo / internal, tampil di strip info
links:
  live: ""                           # opsional: situs publik, tombol utama "Visit site"
  demo: ""                           # opsional: salinan yang bisa dicoba, tombol "Open demo"
  repo: ""                           # opsional, kosongkan kalau repo privat
  download: ""                       # opsional: file unduhan (APK, zip), tombol "Download"
demo_note: { en: "", id: "" }        # opsional: satu baris di bawah tombol, misalnya batasan demo
video: ""                            # opsional: /uploads/projects/<slug>/<isi>.mp4 atau .webm

# ===== Case study =====
context_problem: { en: "", id: "" }  # 01: kondisi sebelum, siapa pengguna, masalah utama
features:                            # 02: 2 sampai 6 item
  - title: { en: "", id: "" }
    text:  { en: "", id: "" }
architecture:                        # 03: diagram alur sederhana
  steps:                             # kotak berurutan, dihubungkan panah
    - label: ""                      # contoh: "Visitor"
      note: ""                       # contoh: "Next.js"
  image: ""                          # opsional: diagram gambar sebagai pengganti steps
decisions:                           # 03: 2 sampai 4 keputusan teknis
  - title: { en: "", id: "" }
    reason: { en: "", id: "" }
challenges:                          # 04: pasangan tantangan dan solusi
  - challenge: { en: "", id: "" }
    solution:  { en: "", id: "" }
results:                             # 05: hanya hasil nyata
  - value: "10"                      # dengan angka
    text: { en: "", id: "" }
  - value: ""                        # tanpa angka: hasil berupa kalimat
    text: { en: "Live since October 2026", id: "Live sejak Oktober 2026" }
improvements: { en: "", id: "" }     # 06: opsional
gallery:                             # 07: opsional
  - image: ""
    caption: { en: "", id: "" }
---
```

Aturan:
- Field kosong tidak dirender, termasuk judul section-nya. Daftar isi (TOC) hanya menampilkan section yang ada isinya, dan penomoran section menyesuaikan. Hal yang sama berlaku untuk `status`, `links.*`, `demo_note`, dan `video`.
- `results` hanya berisi fakta yang bisa dibuktikan. Tidak boleh ada angka perkiraan. `value` boleh kosong untuk hasil yang berupa kalimat.
- Proyek yang belum punya isi dan gambar lengkap tetap `hidden: true`.
- Field lama `status` berbentuk teks dua bahasa dan `panel` dengan `steps` tidak dipakai lagi. `status` sekarang salah satu dari `live`, `demo`, `internal`. `panel` hanya dipakai untuk pratinjau beranda (diagram `db-merge-engine`), bukan untuk halaman studi kasus.

---

## 4. Desain halaman `/work/<slug>`

Mengikuti mockup `reference-casestudy.dc.html` dan token `DESIGN.md` v2:

1. **Navbar kaca** sama dengan beranda; item "Work" aktif.
2. **Breadcrumb** mono: `Work / <judul pendek>`.
3. **Label** `Case study 0N` (amber, mono), **H1** Archivo 125% (72px desktop, 40px mobile), **summary** 19px `text-2`.
4. **Strip info kaca** sampai 6 kolom: Role, Period, Team, Context, Status, Stack (stack dalam mono). Kolom yang kosong tidak tampil. Mobile: 2 kolom lalu 1 kolom.
5. **Tombol link**: `live` = tombol utama amber "Visit site ↗"; `demo` = "Open demo", tombol utama kalau tidak ada `live`, tombol kaca kalau ada; `repo` = tombol kaca "Source ↗"; `download` = tombol kaca "Download". Tidak ada link kosong. `demo_note` tampil satu baris di bawah tombol.
6. **Sampul**: bingkai browser kaca (bilah domain dengan titik amber + domain dari `links.live`, atau `links.demo` kalau tidak ada live), gambar 16:9, bayangan amber lembut. `fetchpriority="high"`.
6a. **Video** (kalau ada `video`): di bawah sampul, bingkai kaca 16:9, kontrol bawaan browser, poster = sampul, hanya diputar saat diminta.
7. **Isi dua kolom**: kiri TOC sticky 220px (item aktif = teks terang + garis amber 16px, mengikuti posisi scroll lewat IntersectionObserver); kanan artikel maks. 760px dengan section:
   - 01 Context & problem: paragraf.
   - 02 What I built: grid kartu kaca 2 kolom (nomor, judul, 1 kalimat).
   - 03 Technical decisions: diagram alur kotak + panah amber (kotak terakhir diberi tepi amber), lalu daftar keputusan (judul + alasan).
   - 04 Challenges: panel kaca berisi baris dua kolom "Challenge" | "Solution".
   - 05 Results: kartu kaca dengan angka amber besar (kalau ada `value`) + teks.
   - 06 Next time: paragraf.
   - 07 Gallery: grid 3 kolom gambar 4:3; klik membuka lightbox (dialog yang bisa ditutup dengan Escape, fokus kembali ke gambar).
8. **Kartu "Next case study"** ke proyek `case_study: true` berikutnya menurut `order` (berputar ke awal).
9. Footer sama dengan beranda.

Motion: sama dengan `DESIGN.md` bagian 8 (judul muncul dari blur saat dimuat, section reveal terikat scroll, hover kartu). Mobile (< 860px): TOC disembunyikan, semua grid menjadi satu kolom, diagram alur menjadi vertikal.

---

## 5. Pages CMS

- Tambahkan collection **Projects** di `.pages.yml`: `type: collection`, `path: content/projects`, format YAML frontmatter, nama file dari `slug`.
- Field sesuai skema di bagian 3, dengan label yang jelas (contoh: "Context & problem (EN)"). Objek dua bahasa = `type: object` dengan sub-field `en` dan `id`. Daftar = `list: true`. Gambar = `type: image`, media folder `public/uploads/projects`.
- `featured` dan `case_study` = boolean, `order` = number.
- Verifikasi sintaks ke dokumentasi resmi Pages CMS (https://pagescms.org/docs/configuration/), jangan menebak.
- Tambah proyek baru = klik "Add new" di Pages CMS, isi formulir, simpan. Tidak perlu menyentuh kode.

---

## 6. Kriteria selesai

- `/work/togean-ticket` bisa dibuka langsung (status 200) setelah deploy, termasuk saat di-refresh.
- Halaman tampil benar di tema gelap/terang, EN/ID, lebar 375/768/1024/1440, keyboard, dan reduced motion.
- Section kosong tidak tampil dan TOC menyesuaikan.
- Formulir Projects di Pages CMS bisa membuat proyek baru, dan proyek baru itu langsung mendapat halaman dengan format yang sama setelah deploy.
- Laporan Delivery Gate antislop lengkap.
