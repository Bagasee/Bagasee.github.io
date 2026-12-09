---
# Facts come from the local copy of the Ford dealer site in C:\laragon\www\fordtomdealers (no git
# history, .php files dated 5 Aug to 22 Dec 2025) and its SQL dump of 31 Oct 2025, read on
# 2026-12-09, and the owner's answers (2026-12-09). An internal TOM Dealers Group project that was
# never released, so there is no live link. The owner built it alone. The Baic site shares the
# codebase and has its own case study (baic-dealers.md); the TOM company profile site is a separate
# project. The test-drive and contact rows are test data and are not shown; the company allows its
# logos, product photos and dealer addresses in the portfolio. The period follows the file dates.
# Screenshots were taken on 2026-12-09 from the local copy served by Laragon, public pages only:
# the home page, the Ranger Raptor 2.0 page (Code Orange picked, then the highlight categories)
# and the test-drive form, empty. The owner chose the Raptor; it has no specification rows in the
# local database, so the highlights stand in for the specification table. No admin page,
# test-drive or contact data is shown.

# ===== Identity =====
slug: ford-dealers
title:
  en: "Ford dealer website with a test-drive CRM"
  id: "Website dealer Ford dengan CRM test drive"
short_title: Ford Tom Dealers
summary:
  en: The Ford website for a dealer group, with model pages that change photos by colour, full specification tables, brochures, and a CRM where test-drive bookings and inquiries arrive for the sales team. Built as an internal project and not yet released to the public.
  id: Website Ford untuk sebuah grup dealer, dengan halaman model yang mengganti foto sesuai warna, tabel spesifikasi lengkap, brosur, dan CRM tempat booking test drive dan inquiry masuk untuk tim sales. Dibangun sebagai proyek internal dan belum dirilis publik.
role:
  en: "Sole developer: design, front end, back end and database"
  id: "Developer tunggal: desain, front end, back end, dan database"
period:
  en: "Aug to Dec 2025"
  id: "Agu sampai Des 2025"
team:
  en: "Solo"
  id: "Sendiri"
context:
  en: "Company project, TOM Dealers Group, internal and not yet released"
  id: "Proyek perusahaan, TOM Dealers Group, internal dan belum dirilis publik"
stack:
  - PHP
  - MySQL
  - JavaScript
  - CSS
  - CKEditor
cover: /uploads/projects/ford-dealers/product.webp
cover_caption:
  en: "The Ranger Raptor 2.0 page, with Code Orange picked in the colour choices. Local copy, December 2026."
  id: "Halaman Ranger Raptor 2.0, dengan warna Code Orange dipilih. Salinan lokal, Desember 2026."

# ===== Display =====
hidden: false
featured: true
case_study: true
order: 4
status: internal
links:
  live: ""
  demo: ""
  repo: ""
  download: ""
demo_note:
  en: ""
  id: ""
video: ""

# ===== Case study =====
context_problem:
  en: "TOM Dealers Group sells Ford cars from three dealer locations. The brand needed a website where a visitor can study a model, see it in every colour, read the full specifications, download the brochure and ask for a test drive at a chosen dealer. Staff who are not developers had to keep models, news, galleries and dealer details up to date themselves."
  id: "TOM Dealers Group menjual mobil Ford dari tiga lokasi dealer. Mereknya butuh website tempat pengunjung mempelajari sebuah model, melihatnya dalam setiap warna, membaca spesifikasi lengkap, mengunduh brosur, dan meminta test drive di dealer pilihan. Staf yang bukan developer harus bisa memperbarui model, berita, galeri, dan data dealer sendiri."
features:
  - title:
      en: Model pages by colour
      id: Halaman model per warna
    text:
      en: Picking a colour swaps the model's photos, loaded from the database for that colour and position.
      id: Memilih warna mengganti foto model, yang diambil dari database sesuai warna dan posisinya.
  - title:
      en: Specifications from the database
      id: Spesifikasi dari database
    text:
      en: Specifications are grouped by category and edited in the admin panel instead of in images, 487 rows in the local data so far.
      id: Spesifikasi dikelompokkan per kategori dan diubah di panel admin, bukan di gambar, sejauh ini 487 baris di data lokal.
  - title:
      en: Test-drive CRM
      id: CRM test drive
    text:
      en: A visitor picks a model, a dealer and a date; the booking lands in the CRM with the latest ones on the dashboard, next to contact inquiries.
      id: Pengunjung memilih model, dealer, dan tanggal; booking masuk ke CRM dengan yang terbaru tampil di dashboard, bersama inquiry dari form kontak.
  - title:
      en: An admin panel for every page
      id: Panel admin untuk setiap halaman
    text:
      en: Staff manage models, colours, highlights, sliders, brochures, news with a rich-text editor, galleries and dealer locations.
      id: Staf mengatur model, warna, highlight, slider, brosur, berita dengan editor teks, galeri, dan lokasi dealer.
architecture:
  steps:
    - label: Visitor
      note: browser
    - label: Ford site
      note: PHP pages
    - label: Admin panel
      note: PHP + CKEditor
    - label: Database
      note: MySQL, 19 tables
  image: ""
decisions:
  - title:
      en: A codebase the Baic site can reuse
      id: Basis kode yang bisa dipakai ulang situs Baic
    reason:
      en: Pages, admin and table layout carry no brand-specific logic, so the Baic site runs on the same code with its own database and assets, and a fix made on one site carries over to the other.
      id: Halaman, admin, dan struktur tabel tidak memuat logika khusus merek, sehingga situs Baic berjalan di kode yang sama dengan database dan asetnya sendiri, dan perbaikan di satu situs bisa dibawa ke situs lainnya.
  - title:
      en: "[PERLU KONFIRMASI] Plain PHP without a framework"
      id: "[PERLU KONFIRMASI] PHP biasa tanpa framework"
    reason:
      en: "[PERLU KONFIRMASI] Why PHP Native was chosen, for example the company's hosting or the team's skills."
      id: "[PERLU KONFIRMASI] Alasan memilih PHP Native, misalnya hosting perusahaan atau kemampuan tim."
challenges:
  - challenge:
      en: "[PERLU KONFIRMASI] A real challenge from the build, for example keeping photos in step with colours across many models."
      id: "[PERLU KONFIRMASI] Tantangan nyata dari pembuatannya, misalnya menjaga foto tetap sesuai warna di banyak model."
    solution:
      en: "[PERLU KONFIRMASI]"
      id: "[PERLU KONFIRMASI]"
results:
  - value: "487"
    text:
      en: specification rows, all edited from the admin panel
      id: baris spesifikasi, semuanya diubah dari panel admin
  - value: "108"
    text:
      en: model photos, each tied to a colour and position
      id: foto model, masing-masing terhubung ke warna dan posisinya
  - value: ""
    text:
      en: Built as an internal project and not yet released to the public
      id: Dibangun sebagai proyek internal dan belum dirilis publik
improvements:
  en: ""
  id: ""
gallery:
  - image: /uploads/projects/ford-dealers/home.webp
    caption:
      en: The home page, with a banner slider and shortcuts to WhatsApp, dealer locations, test drive and service.
      id: Beranda, dengan slider banner dan pintasan ke WhatsApp, lokasi dealer, test drive, dan servis.
  - image: /uploads/projects/ford-dealers/highlights.webp
    caption:
      en: Ranger Raptor highlights, grouped into Design, Interior, Performance and Technology, all managed in the admin panel.
      id: Highlight Ranger Raptor, dikelompokkan ke Design, Interior, Performance, dan Technology, semuanya diatur di panel admin.
  - image: /uploads/projects/ford-dealers/test-drive.webp
    caption:
      en: The test-drive form, where a visitor picks a model, a dealer and a date.
      id: Form test drive, tempat pengunjung memilih model, dealer, dan tanggal.
---
