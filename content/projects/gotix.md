---
# Facts come from the local copy in C:\laragon\www\gotix (no git history, files dated 1 to 11 Dec
# 2025), its database in the owner's XAMPP MySQL (C:\xampp\mysql\data\gotix, 8 tables, 28 Feb 2026),
# read on 2026-12-09, and the owner's answers (2026-12-09): a freelance project for a client.
# The owner built it alone, and the client allows a public demo and
# being named; the portfolio does not name the client.
# Screenshots were taken on 2026-12-09 from the XAMPP copy (C:\xampp\htdocs\gotix\gotix, identical
# to the Laragon copy) with its XAMPP database. With the owner's permission, a temporary file set a
# session (user id 0, name "Demo") so the pages behind the sign-in could load; no account was
# created and nothing was written to the database. The file was deleted afterwards and every
# project file was checked unchanged against its hash. Shown: the home page with the search form,
# the "how to book" steps, and a search for Jakarta to Yogyakarta on 20 Dec 2026, 2 passengers,
# framed on the 20:00 trains. Not shown: booking, payment, tickets and profile pages.
# Found while capturing: search-schedule.php marks a train "Sudah Berangkat" by comparing its
# departure time with the current clock only, ignoring the chosen date.

# ===== Identity =====
slug: gotix
title:
  en: "Gotix: train ticket booking"
  id: "Gotix: pemesanan tiket kereta"
short_title: Gotix
kind:
  en: Train tickets + e-ticket
  id: Tiket kereta + e-ticket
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
card_images:
  - /uploads/projects/gotix/home.webp
  - /uploads/projects/gotix/schedules.webp
cover: /uploads/projects/gotix/schedules.webp
cover_caption:
  en: "Search results for Jakarta to Yogyakarta, two passengers: free seats, the price per person and the total. Local copy, December 2026."
  id: "Hasil pencarian Jakarta ke Yogyakarta untuk dua penumpang: kursi tersedia, harga per orang, dan totalnya. Salinan lokal, Desember 2026."

# ===== Display =====
hidden: false
featured: false
case_study: true
order: 13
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
gallery:
  - image: /uploads/projects/gotix/home.webp
    caption:
      en: The home page, with the search form for origin, destination, date and passengers.
      id: Beranda, dengan form pencarian untuk stasiun asal, tujuan, tanggal, dan jumlah penumpang.
  - image: /uploads/projects/gotix/how-to-book.webp
    caption:
      en: The four booking steps shown on the home page, from search to e-ticket.
      id: Empat langkah pemesanan di beranda, dari pencarian sampai e-ticket.
---
