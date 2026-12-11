---
# Facts come from the the-cliff-edge repository (README, PRD.md, package.json, the messages
# folder, git history 28 to 30 Oct 2026), read on 2026-12-11. All 8 commits are the owner's.
# The repository marks its production domain as still to be decided, so no live link is given.
# No screenshots yet: they wait for the owner's go-ahead on which address to use.

# ===== Identity =====
slug: the-cliff-edge-villa
title:
  en: "The Cliff Edge Villa, a long-stay villa site"
  id: "The Cliff Edge Villa, situs villa sewa bulanan"
short_title: The Cliff Edge Villa
summary:
  en: A static two-language website for monthly stays at a private villa on Malenge Island in the Togean Islands, where every inquiry goes to WhatsApp with the message already written.
  id: Website statis dua bahasa untuk sewa bulanan sebuah villa pribadi di Pulau Malenge, Kepulauan Togean, tempat setiap pertanyaan dikirim ke WhatsApp dengan pesan yang sudah terisi.
role:
  en: "Front-end developer"
  id: "Front-end developer"
period:
  en: "Oct 2026"
  id: "Okt 2026"
team:
  en: "Solo"
  id: "Sendiri"
context:
  en: "Company project, PT Canard Money Indonesia"
  id: "Proyek perusahaan, PT Canard Money Indonesia"
stack:
  - Next.js
  - React
  - TypeScript
  - next-intl
  - Cloudflare Pages
cover: ""
cover_caption:
  en: ""
  id: ""

# ===== Display =====
hidden: false
featured: false
case_study: true
order: 7
links:
  live: ""
  repo: ""

# ===== Case study =====
context_problem:
  en: "The Cliff Edge Villa is a single two-bedroom villa with an infinity pool on a cliff on Malenge Island, rented by the month to guests who want to live and work on a quiet island for a while. It needed a website that explains the villa and the island and leads to one action: a WhatsApp message. There is no backend, database, analytics or cookie, and no online payment."
  id: "The Cliff Edge Villa adalah satu villa dua kamar dengan infinity pool di tepi tebing Pulau Malenge, disewakan per bulan untuk tamu yang ingin tinggal dan bekerja di pulau yang tenang untuk sementara. Villa ini butuh website yang menjelaskan villa dan pulaunya lalu mengarah ke satu aksi: pesan WhatsApp. Tidak ada backend, database, analytics, cookie, atau pembayaran online."
features:
  - title:
      en: Pages for a long stay
      id: Halaman untuk tinggal lama
    text:
      en: The villa, long stay, activities with a page each, how to get there, contact, privacy and terms, in English and Indonesian.
      id: Villa, sewa bulanan, aktivitas dengan halaman masing-masing, cara menuju ke sana, kontak, privasi, dan ketentuan, dalam bahasa Inggris dan Indonesia.
  - title:
      en: Inquiries through WhatsApp
      id: Pertanyaan lewat WhatsApp
    text:
      en: An inquiry form and the buttons open WhatsApp with the message filled in, all from one number set in one place.
      id: Form pertanyaan dan tombol-tombolnya membuka WhatsApp dengan pesan yang sudah terisi, semuanya dari satu nomor yang diatur di satu tempat.
  - title:
      en: Checks before it goes live
      id: Pemeriksaan sebelum live
    text:
      en: The build stops if the two languages do not have the same keys, and a site check confirms every page, one WhatsApp number, unique titles, canonical and hreflang links.
      id: Build berhenti kalau kedua bahasa tidak punya key yang sama, dan pemeriksaan situs memastikan setiap halaman ada, satu nomor WhatsApp, judul unik, serta link canonical dan hreflang.
architecture:
  steps:
    - label: Content files
      note: en and id
    - label: Next.js build
      note: static export
    - label: Cloudflare Pages
      note: HTML, CSS, JS
    - label: WhatsApp
      note: prefilled inquiry
  image: ""
decisions:
  - title:
      en: Hidden from search until the content is final
      id: Tersembunyi dari mesin pencari sampai kontennya final
    reason:
      en: Every page is noindex by default because some text is still a placeholder; indexing turns on only with the real domain set at build time.
      id: Setiap halaman noindex secara bawaan karena sebagian teks masih placeholder; indexing baru menyala saat domain asli diatur ketika build.
  - title:
      en: Open questions listed from the code
      id: Pertanyaan terbuka didaftar dari kode
    reason:
      en: Facts still to confirm with the villa owner are marked in the code, and a script collects them into one list to send.
      id: Fakta yang masih perlu dikonfirmasi ke pemilik villa ditandai di kode, dan sebuah skrip mengumpulkannya menjadi satu daftar untuk dikirim.
challenges: []
results: []
improvements:
  en: ""
  id: ""
gallery: []
---
