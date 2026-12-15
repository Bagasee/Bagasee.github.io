---
# Facts come from the three project repositories (code, git history, PRD and change documents),
# the live site (read on 2026-12-08) and the owner's answers. The live site has been developed
# further after Bagas left the company (e.g. the boats page); only his part is described here.
# Text containing [PERLU KONFIRMASI] is never shown on the site.

# ===== Identity =====
slug: togean-ticket
title:
  en: "Togean Ticket: boat tickets to the Togean Islands"
  id: "Togean Ticket: tiket kapal ke Kepulauan Togean"
short_title: Togean Ticket
kind:
  en: Boat ticket booking + staff CMS
  id: Booking tiket kapal + CMS staf
summary:
  en: A booking site for boat tickets to the Togean Islands in Central Sulawesi, where travellers search a route, book without an account, pay online or through WhatsApp, and follow the booking with a code.
  id: Situs pemesanan tiket kapal ke Kepulauan Togean, Sulawesi Tengah, tempat wisatawan mencari rute, memesan tanpa akun, membayar online atau lewat WhatsApp, dan memantau booking dengan sebuah kode.
role:
  en: "Full-stack developer: public site, API and staff CMS"
  id: "Full-stack developer: situs publik, API, dan CMS staf"
period:
  en: "Oct to Nov 2026"
  id: "Okt sampai Nov 2026"
team:
  en: "2 people, with a backend developer on clean-up (SEO and GEO)"
  id: "2 orang, dengan seorang backend developer untuk perapihan (SEO dan GEO)"
context:
  en: "Company project, PT Canard Money Indonesia"
  id: "Proyek perusahaan, PT Canard Money Indonesia"
stack:
  - Next.js
  - TypeScript
  - React
  - Tailwind CSS
  - next-intl
  - Prisma
  - PostgreSQL
  - Xendit
  - Nodemailer
  - Cloudflare Pages
  - Docker
  - Playwright
  - Vitest
stack_main:
  - Next.js
  - TypeScript
  - Prisma
  - PostgreSQL
  - Xendit
cover: /uploads/projects/togean-ticket/home.webp
cover_name:
  en: Home
  id: Beranda
cover_caption:
  en: "Home page with the route search, live site in December 2026."
  id: "Beranda dengan pencarian rute, situs live per Desember 2026."

# ===== Display =====
featured: true
case_study: true
order: 1
links:
  live: https://togeanticket.com/en
  repo: ""

# ===== Case study =====
context_problem:
  en: "Boats to the Togean Islands leave from a handful of ports, among them Ampana, Bomba, Wakai, Gorontalo and Luwuk, on different days and in different classes. Togean Ticket sells those tickets online as an agent. A traveller searches a route and a date and books without creating an account. There is no system on the boat side: the real ticket is bought by hand at the port or from the boat's captain, so every booking is final only after that. The site has to work for visitors from abroad, for boat operators who check seats, and for local agents who sell on commission."
  id: "Kapal ke Kepulauan Togean berangkat dari beberapa pelabuhan, antara lain Ampana, Bomba, Wakai, Gorontalo, dan Luwuk, pada hari dan kelas yang berbeda-beda. Togean Ticket menjual tiket itu secara online sebagai agen. Wisatawan mencari rute dan tanggal lalu memesan tanpa membuat akun. Di sisi kapal tidak ada sistem: tiket aslinya dibeli manual di pelabuhan atau ke kapten kapal, sehingga setiap booking baru final setelah itu. Situs ini harus bisa dipakai wisatawan dari luar negeri, operator kapal yang mengecek kursi, dan agen lokal yang menjual dengan komisi."
features:
  - title:
      en: Booking without an account
      id: Booking tanpa akun
    text:
      en: Search by route, date and passengers, pick a class per passenger, and get a TT- booking code to check the status with an email address.
      id: Cari berdasarkan rute, tanggal, dan jumlah penumpang, pilih kelas per penumpang, lalu dapatkan kode booking TT- untuk mengecek status dengan alamat email.
  - title:
      en: Two ways to pay
      id: Dua cara bayar
    text:
      en: An online payment link through Xendit, or payment through WhatsApp that the team records; refunds run through Xendit or are recorded by hand.
      id: Link pembayaran online lewat Xendit, atau pembayaran lewat WhatsApp yang dicatat tim; refund berjalan lewat Xendit atau dicatat manual.
  - title:
      en: Emails for every booking event
      id: Email untuk setiap kejadian booking
    text:
      en: Automatic emails in the language of the booking, from the order to confirmation, cancellation and refund, plus payment reminders.
      id: Email otomatis dalam bahasa booking, dari pemesanan sampai konfirmasi, pembatalan, dan refund, ditambah pengingat pembayaran.
  - title:
      en: A CMS for admins, operators and agents
      id: CMS untuk admin, operator, dan agen
    text:
      en: Staff manage trips, schedules, seats per trip, promo codes and an occupancy board that reads like a hotel room rack.
      id: Staf mengatur trip, jadwal, kursi per trip, kode promo, dan papan okupansi yang terbaca seperti room rack hotel.
  - title:
      en: Agent referral program
      id: Program agen referral
    text:
      en: Agents get a code, a link, a QR code and a flyer, earn a commission per trip, and follow their sales in their own dashboard.
      id: Agen mendapat kode, link, QR code, dan flyer, memperoleh komisi per trip, dan memantau penjualannya di dashboard sendiri.
architecture:
  steps:
    - label: Traveller
      note: browser
    - label: Public site
      note: Next.js static export
    - label: API
      note: Next.js + Prisma
    - label: Database
      note: PostgreSQL
  image: ""
decisions:
  - title:
      en: A static public site
      id: Situs publik yang statis
    reason:
      en: The traveller-facing site is a static export on Cloudflare Pages. Booking, payment and status calls go from the browser straight to the API, so the storefront needs no server of its own.
      id: Situs untuk wisatawan adalah hasil ekspor statis di Cloudflare Pages. Booking, pembayaran, dan cek status dipanggil langsung dari browser ke API, sehingga etalase ini tidak butuh server sendiri.
  - title:
      en: API and staff CMS as separate apps
      id: API dan CMS staf sebagai aplikasi terpisah
    reason:
      en: The project started as one app for the API and the staff screens, next to the public site. It was split into three, API, CMS and web, so the API holds only data and rules and each part deploys on its own.
      id: Proyek ini dimulai sebagai satu aplikasi untuk API dan layar staf, di samping situs publik. Lalu dipecah menjadi tiga, API, CMS, dan web, sehingga API hanya berisi data dan aturan dan setiap bagian di-deploy sendiri.
  - title:
      en: People confirm with the boat
      id: Manusia mengonfirmasi ke kapal
    reason:
      en: The boats have no booking system to connect to, so the site does not pretend to confirm seats. A paid booking waits until the ticket is bought at the port or from the captain, and the traveller sees each step in the booking status.
      id: Kapal tidak punya sistem booking untuk disambungkan, jadi situs tidak berpura-pura mengonfirmasi kursi. Booking yang sudah dibayar menunggu sampai tiket dibeli di pelabuhan atau ke kapten, dan wisatawan melihat setiap langkahnya di status booking.
challenges:
  - challenge:
      en: A booking is only final after someone buys the real ticket by hand, at the port or from the boat's captain, so travellers wait without knowing what is happening.
      id: Booking baru final setelah seseorang membeli tiket aslinya secara manual, di pelabuhan atau ke kapten kapal, sehingga wisatawan menunggu tanpa tahu apa yang terjadi.
    solution:
      en: A visible status flow, from payment received to confirmed or refunded, checked online with the booking code and backed by an email at every step. I also handled customer service myself, talking to travellers who wanted to book and to boat owners to buy their tickets.
      id: Alur status yang terlihat, dari pembayaran diterima sampai dikonfirmasi atau direfund, dicek online dengan kode booking dan didukung email di setiap langkah. Saya juga menangani customer service sendiri, berhubungan dengan wisatawan yang mau memesan dan dengan pemilik kapal untuk membelikan tiketnya.
results:
  - value: "10"
    text:
      en: boat routes listed on the live site
      id: rute kapal tercantum di situs live
  - value: "6"
    text:
      en: ports, from Ampana and Wakai to Gorontalo and Luwuk
      id: pelabuhan, dari Ampana dan Wakai sampai Gorontalo dan Luwuk
  - value: ""
    text:
      en: Live since October 2026
      id: Live sejak Oktober 2026
  - value: ""
    text:
      en: More than ten ticket orders in the first month, each booked by hand with the boat owners
      id: Lebih dari sepuluh order tiket di bulan pertama, masing-masing dipesankan manual ke pemilik kapal
improvements:
  en: Start with the API, the staff CMS and the public site as three separate apps from day one. The first version kept the API and the CMS together and split them later.
  id: Memisahkan API, CMS staf, dan situs publik menjadi tiga aplikasi sejak hari pertama. Versi awalnya menggabungkan API dan CMS, lalu baru dipisah belakangan.
gallery:
  - image: /uploads/projects/togean-ticket/route.webp
    name:
      en: Route
      id: Rute
    caption:
      en: A route page with its operator, weekly schedule, duration and classes
      id: Halaman rute dengan operator, jadwal mingguan, durasi, dan kelas
  - image: /uploads/projects/togean-ticket/search.webp
    name:
      en: Search
      id: Pencarian
    caption:
      en: Search by route and date; no departures were scheduled when this was taken
      id: Pencarian per rute dan tanggal; saat diambil belum ada keberangkatan terjadwal
---
