---
# Facts come from the local copies of the Ford and Baic dealer sites in C:\laragon\www
# (fordtomdealers, baictomdealers; no git history, file dates Jul 2025 to Apr 2026) and their
# SQL dumps up to 31 Oct 2025, read on 2026-12-09, and the owner's answers (2026-12-09). Both
# sites are internal TOM Dealers Group projects that were never released, so there is no live
# link. The owner built both alone. The TOM company profile site is a separate project and is not
# described here. The test-drive and contact rows are test data; the company allows its logos,
# product photos and dealer addresses in the portfolio.
# Screenshots were taken on 2026-12-09 from the local copies served by Laragon, public pages only:
# the Ford home page, the Next-Gen Ranger Wildtrak page (colour picker, then the Engine
# specifications), and the Baic home page. No admin page, test-drive or contact data is shown.

# ===== Identity =====
slug: ford-baic-crm
title:
  en: "Ford and Baic dealer websites with a test-drive CRM"
  id: "Website dealer Ford dan Baic dengan CRM test drive"
short_title: Ford & Baic + CRM
summary:
  en: Two brand websites for a Ford and Baic dealer group, built on one codebase, with model pages that change photos by colour, full specification tables, and a CRM where test-drive bookings and inquiries arrive for the sales team. Built as an internal project and not yet released to the public.
  id: Dua website merek untuk grup dealer Ford dan Baic, dibangun dari satu basis kode, dengan halaman model yang mengganti foto sesuai warna, tabel spesifikasi lengkap, dan CRM tempat booking test drive dan inquiry masuk untuk tim sales. Dibangun sebagai proyek internal dan belum dirilis publik.
role:
  en: "Sole developer: design, front end, back end and database"
  id: "Developer tunggal: desain, front end, back end, dan database"
period:
  en: "Jul to Dec 2025"
  id: "Jul sampai Des 2025"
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
  - Swiper
cover: /uploads/projects/ford-baic-crm/product.webp
cover_caption:
  en: "The Ranger Wildtrak page on the Ford site, with Luxe Yellow picked in the colour choices. Local copy, December 2026."
  id: "Halaman Ranger Wildtrak di situs Ford, dengan warna Luxe Yellow dipilih. Salinan lokal, Desember 2026."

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
  en: "TOM Dealers Group sells Ford and Baic cars from several dealer locations. Each brand needed its own website where a visitor can study a model, see it in every colour, read the full specifications, download the brochure and ask for a test drive at a chosen dealer. Staff who are not developers had to keep models, news, galleries and dealer details up to date themselves."
  id: "TOM Dealers Group menjual mobil Ford dan Baic dari beberapa lokasi dealer. Setiap merek butuh website sendiri tempat pengunjung mempelajari sebuah model, melihatnya dalam setiap warna, membaca spesifikasi lengkap, mengunduh brosur, dan meminta test drive di dealer pilihan. Staf yang bukan developer harus bisa memperbarui model, berita, galeri, dan data dealer sendiri."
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
      en: Specifications grouped by category for every model, 487 rows on the Ford site, edited in the admin panel instead of in images.
      id: Spesifikasi dikelompokkan per kategori untuk setiap model, 487 baris di situs Ford, diubah di panel admin, bukan di gambar.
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
    - label: Brand site
      note: PHP pages
    - label: Admin panel
      note: PHP + CKEditor
    - label: Database
      note: MySQL, one per brand
  image: ""
decisions:
  - title:
      en: One codebase, two brands
      id: Satu basis kode, dua merek
    reason:
      en: The Ford and Baic sites share the same pages, admin and table layout, each with its own database and assets, so a fix made for one brand carries over to the other.
      id: Situs Ford dan Baic memakai halaman, admin, dan struktur tabel yang sama, masing-masing dengan database dan aset sendiri, sehingga perbaikan untuk satu merek bisa dibawa ke merek lain.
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
  - value: "2"
    text:
      en: brand websites from one codebase, Ford and Baic
      id: website merek dari satu basis kode, Ford dan Baic
  - value: "487"
    text:
      en: specification rows on the Ford site, all edited from the admin panel
      id: baris spesifikasi di situs Ford, semuanya diubah dari panel admin
  - value: ""
    text:
      en: Built as an internal project and not yet released to the public
      id: Dibangun sebagai proyek internal dan belum dirilis publik
improvements:
  en: ""
  id: ""
gallery:
  - image: /uploads/projects/ford-baic-crm/home.webp
    caption:
      en: The Ford site's home page, with a banner slider and shortcuts to WhatsApp, dealer locations, test drive and service.
      id: Beranda situs Ford, dengan slider banner dan pintasan ke WhatsApp, lokasi dealer, test drive, dan servis.
  - image: /uploads/projects/ford-baic-crm/specs.webp
    caption:
      en: Ranger Wildtrak specifications, grouped by category and loaded from the database when a group opens.
      id: Spesifikasi Ranger Wildtrak, dikelompokkan per kategori dan diambil dari database saat grupnya dibuka.
  - image: /uploads/projects/ford-baic-crm/baic-home.webp
    caption:
      en: The Baic site's home page, built from the same codebase with its own database and branding.
      id: Beranda situs Baic, dibangun dari basis kode yang sama dengan database dan identitas mereknya sendiri.
---
