---
# Facts come from the local copy in C:\laragon\www\lovemua (no git history, files dated 1 to 7 Dec
# 2025, index.php changed on 31 Mar 2026) and the table counts of lovemua-3.sql (28 Feb 2026),
# read on 2026-12-09, and the owner's answers (2026-12-09): a freelance project for a client.
# The owner built it alone, and the client allows a public demo and
# being named; the portfolio does not name the client.
# Screenshots: not taken yet. Every page except sign-in and registration needs a sign-in, and no
# account was created for this. Until then the cover stays empty and the page shows no image.
# When taken: avoid images whose file names name a real makeup artist and the WhatsApp images in
# uploads/mua_packages/.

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
cover: ""
cover_caption:
  en: ""
  id: ""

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
gallery: []
---
