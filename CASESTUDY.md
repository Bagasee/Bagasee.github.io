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

- Satu file per proyek: `content/projects/<slug>.md` (YAML frontmatter, tanpa body; semua isi ada di frontmatter agar terstruktur).
- Proyek lama di `content/projects.json` dipindahkan ke format ini (isinya tidak berubah), atau dibaca berdampingan selama masa transisi. Pilih salah satu dan jelaskan di laporan.
- Gambar disimpan di `public/uploads/projects/<slug>/`.
- Semua teks yang tampil di halaman memakai objek dua bahasa `{ en, id }`.

---

## 3. Skema frontmatter

```yaml
# ===== Identitas (wajib) =====
slug: togean-ticket
title: { en: "", id: "" }
summary: { en: "", id: "" }          # 1 kalimat
role: { en: "", id: "" }             # contoh: "Full-stack developer, solo"
period: { en: "", id: "" }           # contoh: "Jan 2025 to now"
team: { en: "", id: "" }             # contoh: "Solo" / "2 people"
context: { en: "", id: "" }          # perusahaan, klien, kuliah, atau pribadi
stack: []                            # daftar teknologi, ditulis satu kali (tidak diterjemahkan)
cover: ""                            # /uploads/projects/<slug>/cover.webp (1600x900)
cover_caption: { en: "", id: "" }    # opsional

# ===== Pengaturan tampil =====
featured: true                       # tampil besar di beranda
case_study: true                     # punya halaman /work/<slug>
order: 1
links:
  live: ""                           # opsional
  repo: ""                           # opsional, kosongkan kalau repo privat

# ===== Isi studi kasus (bagian kosong otomatis disembunyikan) =====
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
  - value: ""                        # opsional, contoh "10"
    text: { en: "", id: "" }
improvements: { en: "", id: "" }     # 06: opsional
gallery:                             # 07: opsional
  - image: ""
    caption: { en: "", id: "" }
```

Aturan:
- Field kosong (`""`, `[]`, atau objek dengan `en` dan `id` kosong) **tidak dirender**, termasuk judul section-nya. Daftar isi (TOC) hanya menampilkan section yang ada isinya, dan penomoran section menyesuaikan.
- Teks dengan placeholder `[...]` dianggap kosong.
- `results` hanya berisi fakta yang bisa dibuktikan. Tidak boleh ada angka perkiraan.

---

## 4. Desain halaman `/work/<slug>`

Mengikuti mockup `reference-casestudy.dc.html` dan token `DESIGN.md` v2:

1. **Navbar kaca** sama dengan beranda; item "Work" aktif.
2. **Breadcrumb** mono: `Work / <judul pendek>`.
3. **Label** `Case study 0N` (amber, mono), **H1** Archivo 125% (72px desktop, 40px mobile), **summary** 19px `text-2`.
4. **Strip info kaca** 5 kolom: Role, Period, Team, Context, Stack (stack dalam mono). Mobile: 2 kolom lalu 1 kolom.
5. **Tombol link**: `live` = tombol utama amber "Visit site ↗"; `repo` = tombol kaca "Source ↗". Tidak ada link kosong.
6. **Sampul**: bingkai browser kaca (bilah domain dengan titik amber + domain dari `links.live`), gambar 16:9, bayangan amber lembut. `fetchpriority="high"`.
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
