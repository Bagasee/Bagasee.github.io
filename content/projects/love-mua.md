---
# Facts come from the local copy in C:\laragon\www\lovemua (no git history, files dated 1 to 7 Dec
# 2025, index.php changed on 31 Mar 2026) and the table counts of lovemua-3.sql (28 Feb 2026),
# read on 2026-12-09, and the owner's answers (2026-12-09): a freelance project for a client.
# The owner built it alone, and the client allows a public demo and
# being named; the portfolio does not name the client.
# Screenshots were taken on 2026-12-09 from the local copy served by Laragon. With the owner's
# permission, a temporary file set a session (user id 0, name "Demo") so the pages behind the
# sign-in could load; no account was created and nothing was written to the database. The file was
# deleted afterwards and every project file was checked unchanged against its hash. Shown: the
# home page banner, the package list (first row only) and the top of the "Soft Corporate Glam"
# package. Left out: the artist section (photos of people), the artist contact block, reviews,
# the package with the Philomena image, and the real-MUA and WhatsApp images in uploads/.

# ===== Identity =====
slug: love-mua
title:
  en: "Love MUA: makeup artist booking"
  id: "Love MUA: booking makeup artist"
short_title: Love MUA
summary:
  en: A booking site where clients browse makeup artists and their packages, pick a time that does not clash with the artist's other bookings, pay in a simulated checkout and get an invoice, with an admin panel for artists, packages and payments.
  id: Situs booking tempat klien menelusuri makeup artist beserta paketnya, memilih waktu yang tidak bentrok dengan booking lain milik artist itu, membayar lewat checkout simulasi, dan mendapat invoice, dengan panel admin untuk artist, paket, dan pembayaran.
role:
  en: "Sole developer: front end, back end, database and admin panel"
  id: "Developer tunggal: front end, back end, database, dan panel admin"
period:
  en: "[PERLU KONFIRMASI] Dec 2025"
  id: "[PERLU KONFIRMASI] Des 2025"
team:
  en: "Solo"
  id: "Sendiri"
context:
  en: "Freelance project for a client"
  id: "Proyek freelance untuk klien"
stack:
  - PHP
  - MySQL
  - JavaScript
  - CSS
  - Chart.js
cover: /uploads/projects/love-mua/packages.webp
cover_caption:
  en: "The package list with category, artist and price filters. Local copy, December 2026."
  id: "Daftar paket dengan filter kategori, artist, dan harga. Salinan lokal, Desember 2026."

# ===== Display =====
hidden: false
featured: false
case_study: true
order: 7
status: coming-soon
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
  en: "[PERLU KONFIRMASI] Why this was built and for whom."
  id: "[PERLU KONFIRMASI] Alasan proyek ini dibuat dan untuk siapa."
features:
  - title:
      en: Artists and packages
      id: Artist dan paket
    text:
      en: Clients browse artists and packages by category, such as wedding or graduation, with photos and prices.
      id: Klien menelusuri artist dan paket per kategori, seperti wedding atau wisuda, lengkap dengan foto dan harga.
  - title:
      en: No double bookings
      id: Tanpa booking ganda
    text:
      en: A booking is refused when its time overlaps another booking of the same artist.
      id: Booking ditolak kalau waktunya bertabrakan dengan booking lain milik artist yang sama.
  - title:
      en: Payment and invoice
      id: Pembayaran dan invoice
    text:
      en: A simulated bank transfer marks the booking paid and creates an invoice the client and admin can open.
      id: Transfer bank simulasi menandai booking lunas dan membuat invoice yang bisa dibuka klien dan admin.
  - title:
      en: Reviews and an admin dashboard
      id: Review dan dashboard admin
    text:
      en: Clients review a package after the session; admins see bookings and payments in charts and manage artists, packages and users.
      id: Klien memberi review setelah sesi; admin melihat booking dan pembayaran dalam grafik serta mengatur artist, paket, dan user.
architecture:
  steps:
    - label: Client
      note: browser
    - label: PHP pages
      note: sessions, roles
    - label: Database
      note: MySQL, 9 tables
  image: ""
decisions:
  - title:
      en: "[PERLU KONFIRMASI]"
      id: "[PERLU KONFIRMASI]"
    reason:
      en: "[PERLU KONFIRMASI]"
      id: "[PERLU KONFIRMASI]"
challenges:
  - challenge:
      en: "[PERLU KONFIRMASI] For example, two clients booking the same artist at overlapping times."
      id: "[PERLU KONFIRMASI] Misalnya, dua klien memesan artist yang sama pada waktu yang bertabrakan."
    solution:
      en: "[PERLU KONFIRMASI]"
      id: "[PERLU KONFIRMASI]"
results: []
improvements:
  en: ""
  id: ""
gallery:
  - image: /uploads/projects/love-mua/home.webp
    caption:
      en: The home page banner, with a Book Now button and social links on the right.
      id: Banner beranda, dengan tombol Book Now dan tautan media sosial di kanan.
  - image: /uploads/projects/love-mua/package.webp
    caption:
      en: A package page, opened from the list, with its category in the breadcrumb.
      id: Halaman paket yang dibuka dari daftar, dengan kategorinya di breadcrumb.
---
