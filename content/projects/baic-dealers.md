---
# Facts come from the local copy of the Baic dealer site in C:\laragon\www\baictomdealers (no git
# history, .php files dated 19 Jul 2025 to 13 Apr 2026) and its SQL dump of 31 Oct 2025, read on
# 2026-12-09, and the owner's answers (2026-12-09). An internal TOM Dealers Group project that was
# never released, so there is no live link. The owner built it alone. It runs on the same codebase
# as the Ford site (ford-dealers.md). The test-drive and contact rows are test data and are not
# shown; the company allows its logos, product photos and dealer addresses in the portfolio. The
# period follows the file dates.
# Screenshots were taken on 2026-12-09 from the local copy served by Laragon, public pages only:
# the home page, the BJ40 Plus page (Forest Green picked, a frame of the model video, the Engine &
# Drivetrain specifications) and the test-drive form, empty. No admin page, test-drive or contact
# data is shown.
# A second set was taken the same day for the grouped gallery: the home page section by section,
# one model page, News & Event, one article, the gallery and one album, dealers, contact and the
# TOM Dealers Group page.

# ===== Identity =====
slug: baic-dealers
title:
  en: "Baic dealer website with a test-drive CRM"
  id: "Website dealer Baic dengan CRM test drive"
short_title: Baic Tom Dealers
kind:
  en: Dealer website + test-drive CRM
  id: Website dealer + CRM test drive
summary:
  en: The Baic website for a dealer group, with model videos, photos that change by colour, specification tables, brochures, and a CRM where test-drive bookings and inquiries arrive for the sales team. Built as an internal project and not yet released to the public.
  id: Website Baic untuk sebuah grup dealer, dengan video model, foto yang berganti sesuai warna, tabel spesifikasi, brosur, dan CRM tempat booking test drive dan inquiry masuk untuk tim sales. Dibangun sebagai proyek internal dan belum dirilis publik.
role:
  en: "Sole developer: design, front end, back end and database"
  id: "Developer tunggal: desain, front end, back end, dan database"
period:
  en: "Jul 2025 to Apr 2026"
  id: "Jul 2025 sampai Apr 2026"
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
stack_main:
  - PHP
  - MySQL
  - JavaScript
  - Swiper
card_images:
  - /uploads/projects/baic-dealers/home-hero.webp
  - /uploads/projects/baic-dealers/video.webp
cover: /uploads/projects/baic-dealers/home-models.webp
cover_caption:
  en: "Explore your Baic on the home page, with the BJ40 Plus tab open. Local copy, December 2026."
  id: "Explore your Baic di beranda, dengan tab BJ40 Plus terbuka. Salinan lokal, Desember 2026."

# ===== Display =====
hidden: false
featured: false
case_study: true
order: 9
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
  en: "TOM Dealers Group also sells Baic from two dealer locations. Its website had to introduce three model lines, the BJ40, BJ30 and X55, with video, photos in every colour, full specifications and brochures, and let a visitor ask for a test drive at a chosen dealer. Staff who are not developers had to keep the content up to date themselves."
  id: "TOM Dealers Group juga menjual Baic dari dua lokasi dealer. Websitenya harus memperkenalkan tiga lini model, BJ40, BJ30, dan X55, lengkap dengan video, foto dalam setiap warna, spesifikasi lengkap, dan brosur, serta memungkinkan pengunjung meminta test drive di dealer pilihan. Staf yang bukan developer harus bisa memperbarui kontennya sendiri."
features:
  - title:
      en: Model videos
      id: Video model
    text:
      en: A model page plays a muted, looping video of that model. The file is found by the model's name, so adding a video needs no code change, and the section stays hidden when there is none.
      id: Halaman model memutar video model itu tanpa suara dan berulang. Filenya dicari dari nama model, sehingga menambah video tidak perlu mengubah kode, dan bagiannya tersembunyi kalau videonya tidak ada.
  - title:
      en: Photos by colour
      id: Foto per warna
    text:
      en: Picking a colour swaps the model's photos, loaded from the database for that colour and position.
      id: Memilih warna mengganti foto model, yang diambil dari database sesuai warna dan posisinya.
  - title:
      en: Specifications from the database
      id: Spesifikasi dari database
    text:
      en: 159 specification rows in 10 categories for 5 variants, edited in the admin panel, with a brochure to download for each model line.
      id: 159 baris spesifikasi dalam 10 kategori untuk 5 varian, diubah di panel admin, dengan brosur yang bisa diunduh untuk setiap lini model.
  - title:
      en: Test-drive CRM
      id: CRM test drive
    text:
      en: A visitor picks a model, a dealer and a date; the booking lands in the CRM with the latest ones on the dashboard, next to contact inquiries.
      id: Pengunjung memilih model, dealer, dan tanggal; booking masuk ke CRM dengan yang terbaru tampil di dashboard, bersama inquiry dari form kontak.
architecture:
  steps:
    - label: Visitor
      note: browser
    - label: Baic site
      note: PHP pages
    - label: Admin panel
      note: PHP + CKEditor
    - label: Database
      note: MySQL, 19 tables
  image: ""
decisions:
  - title:
      en: The Ford codebase, Baic content
      id: Basis kode Ford, konten Baic
    reason:
      en: The site runs on the same pages, admin and table layout as the Ford site, with its own database, assets and branding, so the second brand needed new content and design rather than a new build.
      id: Situs ini berjalan di halaman, admin, dan struktur tabel yang sama dengan situs Ford, dengan database, aset, dan identitas mereknya sendiri, sehingga merek kedua cukup butuh konten dan desain baru, bukan dibangun ulang.
challenges:
  - challenge:
      en: "[PERLU KONFIRMASI]"
      id: "[PERLU KONFIRMASI]"
    solution:
      en: "[PERLU KONFIRMASI]"
      id: "[PERLU KONFIRMASI]"
results:
  - value: "159"
    text:
      en: specification rows, all edited from the admin panel
      id: baris spesifikasi, semuanya diubah dari panel admin
  - value: "89"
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
  - image: /uploads/projects/baic-dealers/home-hero.webp
    group:
      en: "Home page"
      id: "Beranda"
    caption:
      en: "The top of the home page: a full-width banner slider, with shortcuts to WhatsApp, dealer locations, test drive and service on every page."
      id: "Bagian atas beranda: slider banner selebar layar, dengan pintasan ke WhatsApp, lokasi dealer, test drive, dan servis di setiap halaman."
  - image: /uploads/projects/baic-dealers/home-news.webp
    group:
      en: "Home page"
      id: "Beranda"
    caption:
      en: "Latest news and events, with the newest story in a slider and the next ones below it."
      id: "Berita dan event terbaru, dengan berita terbaru di slider dan berita berikutnya di bawahnya."
  - image: /uploads/projects/baic-dealers/home-testdrive.webp
    group:
      en: "Home page"
      id: "Beranda"
    caption:
      en: "The test-drive form on the home page, so a visitor can book without leaving it."
      id: "Form test drive di beranda, supaya pengunjung bisa memesan tanpa pindah halaman."
  - image: /uploads/projects/baic-dealers/home-footer.webp
    group:
      en: "Home page"
      id: "Beranda"
    caption:
      en: "Dealer locations with Google Maps embeds, then the footer with the head office contact and site links."
      id: "Lokasi dealer dengan peta Google Maps, lalu footer berisi kontak kantor pusat dan tautan halaman."
  - image: /uploads/projects/baic-dealers/product.webp
    group:
      en: "Model pages"
      id: "Halaman model"
    caption:
      en: "The BJ40 Plus page, with Forest Green picked and the photos for that colour below."
      id: "Halaman BJ40 Plus, dengan warna Forest Green dipilih dan foto untuk warna itu di bawahnya."
  - image: /uploads/projects/baic-dealers/video.webp
    group:
      en: "Model pages"
      id: "Halaman model"
    caption:
      en: "A frame of the BJ40 Plus video, which plays muted and on a loop on the model page."
      id: "Cuplikan video BJ40 Plus, yang diputar tanpa suara dan berulang di halaman model."
  - image: /uploads/projects/baic-dealers/specs.webp
    group:
      en: "Model pages"
      id: "Halaman model"
    caption:
      en: "BJ40 Plus specifications, grouped by category and loaded from the database when a group opens."
      id: "Spesifikasi BJ40 Plus, dikelompokkan per kategori dan diambil dari database saat grupnya dibuka."
  - image: /uploads/projects/baic-dealers/page-model.webp
    group:
      en: "Model pages"
      id: "Halaman model"
    caption:
      en: "The BJ30 page: a tab per variant (4x2 and 4x4) above a slider of product banners."
      id: "Halaman BJ30: tab untuk setiap varian (4x2 dan 4x4) di atas slider banner produk."
  - image: /uploads/projects/baic-dealers/test-drive.webp
    group:
      en: "Other pages"
      id: "Halaman lain"
    caption:
      en: "The test-drive page, where a visitor picks a model, a dealer and a date."
      id: "Halaman test drive, tempat pengunjung memilih model, dealer, dan tanggal."
  - image: /uploads/projects/baic-dealers/page-news.webp
    group:
      en: "Other pages"
      id: "Halaman lain"
    caption:
      en: "News & Event, filtered by category: Community, Event, Industry and Product."
      id: "News & Event, bisa difilter per kategori: Community, Event, Industry, dan Product."
  - image: /uploads/projects/baic-dealers/page-article.webp
    group:
      en: "Other pages"
      id: "Halaman lain"
    caption:
      en: "A news article, with its photos in a slider under the title."
      id: "Halaman berita, dengan foto-fotonya dalam slider di bawah judul."
  - image: /uploads/projects/baic-dealers/page-gallery.webp
    group:
      en: "Other pages"
      id: "Halaman lain"
    caption:
      en: "The gallery, one album per model and colour, plus wallpapers."
      id: "Halaman galeri, satu album untuk setiap model dan warna, ditambah wallpaper."
  - image: /uploads/projects/baic-dealers/page-album.webp
    group:
      en: "Other pages"
      id: "Halaman lain"
    caption:
      en: "One album: the BJ40 Plus in red, with a description and a photo credit line."
      id: "Satu album: BJ40 Plus warna merah, dengan deskripsi dan keterangan pemilik foto."
  - image: /uploads/projects/baic-dealers/page-dealers.webp
    group:
      en: "Other pages"
      id: "Halaman lain"
    caption:
      en: "Dealer locations, filtered by branch, with the map and the address of each one."
      id: "Lokasi dealer, bisa difilter per cabang, dengan peta dan alamat masing-masing."
  - image: /uploads/projects/baic-dealers/page-contact.webp
    group:
      en: "Other pages"
      id: "Halaman lain"
    caption:
      en: "The contact page: head office and branch contacts, and a message form."
      id: "Halaman kontak: kontak kantor pusat dan cabang, serta form pesan."
  - image: /uploads/projects/baic-dealers/page-group.webp
    group:
      en: "Other pages"
      id: "Halaman lain"
    caption:
      en: "About TOM Dealers Group, the company that runs both the Ford and the Baic dealers."
      id: "Tentang TOM Dealers Group, perusahaan yang menaungi dealer Ford dan Baic."
---
