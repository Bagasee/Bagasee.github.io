---
# Facts come from two repositories, read on 2026-12-11: komodo-backpackers, the guest site
# (README-less; PRD-FE.md, package.json, locale files, git history 24 Oct to 13 Nov 2026), and
# komodobackpackers-api, the admin and public API (PRD.md, package.json, git history 24 to
# 27 Oct 2026). Only the owner's part is described: all 14 commits of the admin and API, and 16
# of the 24 commits of the guest site (24 Oct to 12 Nov). Not his: on 12 and 13 Nov another
# engineer moved the guest site's data layer to the company's core API, added PostHog with a
# cookie consent in 14 languages, and set up the Cloudflare Pages deploy. The live site has read
# the core API since then, not the admin and API described here.
# The production address comes from the deploy workflow; the site is public but set to noindex.
# Screenshots were taken from the public site komodobackpackers.com on 2026-12-11 at 1440 px,
# with the cookie banner declined and the language bar closed.

# ===== Identity =====
slug: komodo-backpackers
title:
  en: "Komodo Backpackers, liveaboard trips in 14 languages"
  id: "Komodo Backpackers, trip liveaboard dalam 14 bahasa"
short_title: Komodo Backpackers
kind:
  en: Liveaboard trips, 14 languages
  id: Trip liveaboard, 14 bahasa
summary:
  en: A guest site for budget liveaboard trips around Komodo, in fourteen languages, with schedules and prices per person or per cabin and every booking started on WhatsApp, plus the admin and read-only API its catalogue first came from.
  id: Situs tamu untuk trip liveaboard hemat di sekitar Komodo, dalam empat belas bahasa, dengan jadwal dan harga per orang atau per kabin dan setiap booking dimulai lewat WhatsApp, ditambah admin dan API baca-saja yang menjadi sumber katalognya di awal.
role:
  en: "Full-stack developer: admin, public API and guest site"
  id: "Full-stack developer: admin, API publik, dan situs tamu"
period:
  en: "Oct to Nov 2026"
  id: "Okt sampai Nov 2026"
team:
  en: "2 people: I built the app (front end, admin, API), whygwn handled deploy and CI"
  id: "2 orang: saya di aplikasi (front end, admin, API), whygwn di deploy dan CI"
context:
  en: "Company project, PT Canard Money Indonesia"
  id: "Proyek perusahaan, PT Canard Money Indonesia"
stack:
  - Next.js
  - TypeScript
  - React
  - Tailwind CSS
  - Prisma
  - PostgreSQL
  - Vitest
  - Cloudflare Pages
cover: /uploads/projects/komodo-backpackers/home.webp
cover_name:
  en: Home
  id: Beranda
cover_caption:
  en: "The home page of komodobackpackers.com, with the trip lengths and the button to dates and prices."
  id: "Halaman utama komodobackpackers.com, dengan pilihan durasi trip dan tombol ke jadwal dan harga."

# ===== Display =====
hidden: false
featured: true
case_study: true
order: 6
links:
  live: https://komodobackpackers.com
  repo: ""

# ===== Case study =====
context_problem:
  en: "Komodo Backpackers offers seats and cabins on shared boats around Komodo National Park, for travellers on a budget. The company already runs a cabin-based cruise platform. I built this brand from scratch on the same menus with a simpler model: an admin where staff enter operators, boats, destinations, meeting points, trips and departures, a read-only public API, and a static guest site in fourteen languages that reads it. The first admin and API were mine; since 12 Nov 2026 the guest site reads the company's core API instead."
  id: "Komodo Backpackers menawarkan kursi dan kabin di kapal bersama di sekitar Taman Nasional Komodo, untuk wisatawan berbudget hemat. Perusahaan sudah punya platform cruise berbasis kabin. Saya membangun brand ini dari nol dengan menu yang sama dan model yang lebih sederhana: admin tempat staf mengisi operator, kapal, destinasi, titik kumpul, trip, dan keberangkatan, API publik baca-saja, dan situs tamu statis dalam empat belas bahasa yang membacanya. Admin dan API awal saya yang membangun; sejak 12 Nov 2026 situs tamu membaca API inti perusahaan."
features:
  - title:
      en: An admin for the whole catalogue
      id: Admin untuk seluruh katalog
    text:
      en: Operators, boats, destinations, meeting points, routes, trips and departures, with media categories and uploads of many files at once.
      id: Operator, kapal, destinasi, titik kumpul, rute, trip, dan keberangkatan, dengan kategori media dan unggah banyak file sekaligus.
  - title:
      en: Two ways to sell a boat
      id: Dua cara menjual kapal
    text:
      en: An open-deck boat sells seats with a quota and one price per person, a cabin boat sells whole cabins, and a charter price can be shown for the whole boat.
      id: Kapal open deck menjual kursi dengan kuota dan satu harga per orang, kapal kabin menjual kabin utuh, dan harga carter seluruh kapal bisa ditampilkan.
  - title:
      en: Fourteen languages, built ahead
      id: Empat belas bahasa, dibangun di depan
    text:
      en: At build time the guest site reads the catalogue for every language and writes each page as HTML, with a check that every dictionary has the same keys.
      id: Saat build, situs tamu membaca katalog untuk setiap bahasa dan menulis setiap halaman sebagai HTML, dengan pemeriksaan bahwa setiap kamus punya key yang sama.
  - title:
      en: Fresh schedules on a static page
      id: Jadwal terbaru di halaman statis
    text:
      en: A trip page refreshes its departures and prices in the browser, and every main action opens WhatsApp with the trip, date, boat and number of people filled in.
      id: Halaman trip memperbarui jadwal keberangkatan dan harganya di browser, dan setiap aksi utama membuka WhatsApp dengan nama trip, tanggal, kapal, dan jumlah orang yang sudah terisi.
architecture:
  steps:
    - label: Admin
      note: staff enter the catalogue
    - label: Public API
      note: read-only
    - label: Next.js build
      note: static, 14 languages
    - label: Guest site
      note: WhatsApp to book
  image: ""
decisions:
  - title:
      en: A smaller model than the cruise platform
      id: Model yang lebih kecil dari platform cruise
    reason:
      en: I read the existing platform's tables first and kept, simplified or dropped each one for this brand, then wrote the decisions down before any code.
      id: Saya membaca tabel platform yang sudah ada terlebih dahulu lalu mempertahankan, menyederhanakan, atau membuang masing-masing untuk brand ini, dan menuliskan keputusannya sebelum menulis kode.
  - title:
      en: Routes as the parent of trips
      id: Rute sebagai induk trip
    reason:
      en: A route is a fixed loop of islands and a trip is a length and boat on it, so the routes page can list the loops and the trip pages stay consistent.
      id: Rute adalah putaran pulau yang tetap dan trip adalah durasi dan kapal di atasnya, sehingga halaman rute bisa menampilkan putarannya dan halaman trip tetap konsisten.
  - title:
      en: One clock for the database
      id: Satu zona waktu untuk database
    reason:
      en: Database sessions run in UTC and the timestamps were fixed to match, so a departure date does not shift between the admin and the site.
      id: Sesi database berjalan di UTC dan timestamp diperbaiki agar sesuai, sehingga tanggal keberangkatan tidak bergeser antara admin dan situs.
challenges: []
results:
  - value: "14"
    text:
      en: languages on the guest site, each with its own dictionary
      id: bahasa di situs tamu, masing-masing dengan kamusnya sendiri
improvements:
  en: ""
  id: ""
gallery:
  - image: /uploads/projects/komodo-backpackers/home-departures.webp
    name:
      en: Departures
      id: Keberangkatan
    group:
      en: "Home page"
      id: "Beranda"
    caption:
      en: "Next departures on the home page, each with its date, length and route."
      id: "Keberangkatan terdekat di halaman utama, masing-masing dengan tanggal, durasi, dan rutenya."
  - image: /uploads/projects/komodo-backpackers/home-id.webp
    name:
      en: Home in Indonesian
      id: Beranda bahasa Indonesia
    group:
      en: "Home page"
      id: "Beranda"
    caption:
      en: "The same home page in Indonesian, one of the fourteen languages."
      id: "Halaman utama yang sama dalam bahasa Indonesia, salah satu dari empat belas bahasa."
  - image: /uploads/projects/komodo-backpackers/trips.webp
    name:
      en: All trips
      id: Semua trip
    group:
      en: "Trips & boats"
      id: "Trip & kapal"
    caption:
      en: "The trips list, filtered by destination, route, boat and length."
      id: "Daftar trip, bisa difilter per destinasi, rute, kapal, dan durasi."
  - image: /uploads/projects/komodo-backpackers/trip.webp
    name:
      en: Trip
      id: Trip
    group:
      en: "Trips & boats"
      id: "Trip & kapal"
    caption:
      en: "A trip page, opening on the boat's photos."
      id: "Halaman trip, dibuka dengan foto-foto kapalnya."
  - image: /uploads/projects/komodo-backpackers/trip-schedule.webp
    name:
      en: Trip facts
      id: Fakta trip
    group:
      en: "Trips & boats"
      id: "Trip & kapal"
    caption:
      en: "The trip facts with the WhatsApp and dates buttons, then the route as a row of islands."
      id: "Fakta trip dengan tombol WhatsApp dan jadwal, lalu rutenya sebagai deretan pulau."
  - image: /uploads/projects/komodo-backpackers/routes.webp
    name:
      en: Routes
      id: Rute
    group:
      en: "Trips & boats"
      id: "Trip & kapal"
    caption:
      en: "Routes, each a fixed loop of islands, filtered by destination and length."
      id: "Rute, masing-masing putaran pulau yang tetap, bisa difilter per destinasi dan durasi."
  - image: /uploads/projects/komodo-backpackers/boats.webp
    name:
      en: Boats
      id: Kapal
    group:
      en: "Trips & boats"
      id: "Trip & kapal"
    caption:
      en: "Boats, filtered by size, with the meeting points in Labuan Bajo and Lombok below."
      id: "Kapal, bisa difilter per ukuran, dengan titik kumpul di Labuan Bajo dan Lombok di bawahnya."
---
