---
# Facts come from the local copy in C:\laragon\www\gotix (no git history, files dated 1 to 11 Dec
# 2025), its database in the owner's XAMPP MySQL (C:\xampp\mysql\data\gotix, 8 tables, 28 Feb 2026),
# read on 2026-12-09, and the owner's answers (2026-12-09): a freelance project for a client.
# The owner built it alone, and the client allows a public demo and
# being named; the portfolio does not name the client.
# Screenshots: not taken yet. The database runs on XAMPP, not Laragon, and every page except
# sign-in and registration needs a sign-in; no account was created for this. Until then the cover
# stays empty and the page shows no image.

# ===== Identity =====
slug: gotix
title:
  en: "Gotix: train ticket booking"
  id: "Gotix: pemesanan tiket kereta"
short_title: Gotix
summary:
  en: A train ticket site where a passenger searches a route and date, books seats that are checked again on the server, pays in a simulated checkout and prints an e-ticket, with an admin panel for trains, routes and schedules.
  id: Situs tiket kereta tempat penumpang mencari rute dan tanggal, memesan kursi yang dicek ulang di server, membayar lewat checkout simulasi, dan mencetak e-ticket, dengan panel admin untuk kereta, rute, dan jadwal.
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
cover: ""
cover_caption:
  en: ""
  id: ""

# ===== Display =====
hidden: false
featured: false
case_study: true
order: 8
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
  en: "[PERLU KONFIRMASI] Why the client needed this and who uses it."
  id: "[PERLU KONFIRMASI] Alasan klien membutuhkan ini dan siapa penggunanya."
features:
  - title:
      en: Search by route and date
      id: Cari berdasarkan rute dan tanggal
    text:
      en: Each schedule shows its train, departure, price and the seats still free.
      id: Setiap jadwal menampilkan kereta, keberangkatan, harga, dan kursi yang masih tersedia.
  - title:
      en: Booking checked on the server
      id: Booking dicek di server
    text:
      en: Before saving, the server counts the free seats again and recalculates the price, inside one transaction.
      id: Sebelum menyimpan, server menghitung ulang kursi yang tersedia dan harganya, di dalam satu transaksi.
  - title:
      en: E-tickets per passenger
      id: E-ticket per penumpang
    text:
      en: A paid booking gets one TIX- code per passenger and a printable ticket under My Tickets.
      id: Booking yang lunas mendapat satu kode TIX- per penumpang dan tiket yang bisa dicetak di Tiket Saya.
  - title:
      en: Admin for the timetable
      id: Admin untuk jadwal
    text:
      en: Admins manage trains, routes, schedules, the train and price on each schedule, bookings, payments and users.
      id: Admin mengatur kereta, rute, jadwal, kereta dan harga di setiap jadwal, booking, pembayaran, dan user.
architecture:
  steps:
    - label: Passenger
      note: browser
    - label: PHP pages
      note: sessions, roles
    - label: Database
      note: MySQL, 8 tables
  image: ""
decisions:
  - title:
      en: Never trust the price from the form
      id: Tidak percaya harga dari form
    reason:
      en: The booking form sends a total, but the server multiplies the schedule price by the passengers again and rejects the booking if they differ.
      id: Form booking mengirim total, tetapi server mengalikan ulang harga jadwal dengan jumlah penumpang dan menolak booking kalau hasilnya berbeda.
challenges:
  - challenge:
      en: "[PERLU KONFIRMASI]"
      id: "[PERLU KONFIRMASI]"
    solution:
      en: "[PERLU KONFIRMASI]"
      id: "[PERLU KONFIRMASI]"
results: []
improvements:
  en: ""
  id: ""
gallery: []
---
