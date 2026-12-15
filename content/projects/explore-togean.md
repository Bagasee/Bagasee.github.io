---
# Facts come from the explore-togean repository (README, package.json, git history 2 Oct to
# 23 Oct 2026), read on 2026-12-11, and the owner's answers (2026-12-11). Described as the
# owner's: his 8 commits from 5 to 23 Oct (itineraries managed in the admin with their PDF sent
# by email, the itinerary pages, the public site's header and cards on phones, the editor's
# [TODO] warning, CI fixes) and, by his confirmation, the commits under the shared company account
# for the blog admin, the API, the static publisher and the admin assistant (2, 7 and 21 Oct).
# Not claimed: the other shared-account commits (public design changes, deploy over the
# guide-tables database, README) and the 20 Oct return to the earlier public design, which the
# company restored; the live site uses that design, so the screenshots do not show the owner's
# public-site work. Not his: the Cloudflare Pages deploy (another engineer, deploy and CI).
# The integration into webdesk, the company's central CMS, is in the webdesk repository, not
# this one; it is described on the owner's statement (2026-12-11), without numbers.
# Screenshots were taken from the public site exploretogean.com on 2026-12-11 at 1440 px.

# ===== Identity =====
slug: explore-togean
title:
  en: "Explore Togean, a travel guide with its own admin"
  id: "Explore Togean, panduan wisata dengan admin sendiri"
short_title: Explore Togean
kind:
  en: Travel guide + admin
  id: Panduan wisata + admin
summary:
  en: A travel guide and encyclopedia of the Togean Islands. I built its admin, API and static publisher, an assistant inside the admin, and day-by-day itineraries that readers can receive as a PDF by email.
  id: Panduan wisata dan ensiklopedia Kepulauan Togean. Saya membangun admin, API, dan publisher statisnya, asisten di dalam admin, serta itinerary harian yang bisa diterima pembaca sebagai PDF lewat email.
role:
  en: "Full-stack developer: admin, API, static publisher, assistant and itineraries"
  id: "Full-stack developer: admin, API, publisher statis, asisten, dan itinerary"
period:
  en: "Oct 2026"
  id: "Okt 2026"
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
  - Prisma
  - PostgreSQL
  - Tailwind CSS
  - Nodemailer
  - Cloudflare Pages
cover: /uploads/projects/explore-togean/home.webp
cover_name:
  en: Home
  id: Beranda
cover_caption:
  en: "The home page of exploretogean.com in December 2026. The live site runs an older design restored by the company, not my version."
  id: "Halaman utama exploretogean.com pada Desember 2026. Situs live memakai desain lama yang dikembalikan oleh perusahaan, bukan versi saya."

# ===== Display =====
hidden: false
featured: true
case_study: true
order: 5
links:
  live: https://exploretogean.com
  repo: ""

# ===== Case study =====
context_problem:
  en: "Explore Togean reads like a guidebook and sends readers on to Togean Cruise and Togean Ticket. Its pages are written as static files when an editor publishes, so the site keeps working with the admin switched off. I built the admin and its API, where editors manage posts, places to stay, transport routes, destinations and cruises, the publisher that writes the static pages, and an assistant inside the admin. Then I added itineraries: editors build them day by day, and a reader can ask for one as a PDF by email. I also integrated the brand into webdesk, the company's central CMS, so staff manage it from the same dashboard as the other brands. The live site currently runs an older design restored by the company, not my version, so the screenshots here do not show my itinerary pages."
  id: "Explore Togean dibaca seperti buku panduan dan mengarahkan pembaca ke Togean Cruise dan Togean Ticket. Halamannya ditulis sebagai file statis saat editor menerbitkan, sehingga situs tetap berjalan walaupun admin dimatikan. Saya membangun admin dan API-nya, tempat editor mengelola tulisan, penginapan, rute transportasi, destinasi, dan cruise, publisher yang menulis halaman statis, dan asisten di dalam admin. Lalu saya menambahkan itinerary: editor menyusunnya per hari, dan pembaca bisa memintanya sebagai PDF lewat email. Saya juga mengintegrasikan brand ini ke webdesk, CMS pusat perusahaan, sehingga staf mengelolanya dari dashboard yang sama dengan brand lain. Situs live saat ini memakai desain lama yang dikembalikan oleh perusahaan, bukan versi saya, sehingga screenshot di sini tidak menampilkan halaman itinerary buatan saya."
features:
  - title:
      en: A blog admin and its API
      id: Admin blog dan API-nya
    text:
      en: Posts, pages, categories, tags, authors and media, plus places to stay, transport routes, destinations and cruises, each with its own screen.
      id: Tulisan, halaman, kategori, tag, penulis, dan media, ditambah penginapan, rute transportasi, destinasi, dan cruise, masing-masing dengan layarnya sendiri.
  - title:
      en: A static publisher
      id: Publisher statis
    text:
      en: A page's HTML file is written when an editor publishes it, so the public site keeps working with the admin and database switched off.
      id: File HTML sebuah halaman ditulis saat editor menerbitkannya, sehingga situs publik tetap berjalan walaupun admin dan database dimatikan.
  - title:
      en: An assistant in the admin
      id: Asisten di admin
    text:
      en: It proposes a new order for the places to stay, drafts articles with an article maker that draws on fact cards, and can look things up on the web.
      id: Asisten ini mengusulkan urutan baru untuk penginapan, menyusun draf artikel lewat article maker yang memakai kartu fakta, dan bisa mencari informasi di web.
  - title:
      en: Itineraries day by day
      id: Itinerary per hari
    text:
      en: Editors build trips day by day in the admin; the pages show a comparison table and timeline cards for each day.
      id: Editor menyusun perjalanan per hari di admin; halamannya menampilkan tabel perbandingan dan kartu timeline untuk setiap hari.
  - title:
      en: The PDF by email
      id: PDF lewat email
    text:
      en: A two-step form sends the itinerary as a PDF laid out as a printed guide, and a reader's reply to that email goes to the team.
      id: Form dua langkah mengirim itinerary sebagai PDF yang ditata seperti panduan cetak, dan balasan pembaca ke email itu masuk ke tim.
  - title:
      en: A warning for unfinished text
      id: Peringatan untuk teks yang belum selesai
    text:
      en: A [TODO] note left in a post shows in the editor's checklist with a count, so it is not published by mistake.
      id: Catatan [TODO] yang tertinggal di tulisan muncul di checklist editor beserta jumlahnya, supaya tidak ikut terbit tanpa sengaja.
architecture:
  steps:
    - label: Admin
      note: editors write
    - label: PostgreSQL
      note: Prisma
    - label: Static publisher
      note: HTML on publish
    - label: Cloudflare Pages
      note: public site
  image: ""
decisions:
  - title:
      en: Pages written at publish time
      id: Halaman ditulis saat diterbitkan
    reason:
      en: Nothing is rendered per request. Publishing writes the page's file, so the guide stays up even when the admin or the database is down.
      id: Tidak ada yang dirender per request. Menerbitkan berarti menulis file halamannya, sehingga panduan tetap bisa dibuka walaupun admin atau database mati.
  - title:
      en: Itineraries as content, not code
      id: Itinerary sebagai konten, bukan kode
    reason:
      en: Each itinerary is stored in the database and edited in the admin, so the team adds or changes a trip without a developer.
      id: Setiap itinerary disimpan di database dan diubah di admin, sehingga tim bisa menambah atau mengubah perjalanan tanpa developer.
  - title:
      en: The PDF goes by email
      id: PDF dikirim lewat email
    reason:
      en: The reader gives an address to receive the PDF, and the reply goes to the team, so a request for the PDF can turn into a conversation about the trip.
      id: Pembaca memberi alamat email untuk menerima PDF, dan balasannya masuk ke tim, sehingga permintaan PDF bisa berlanjut menjadi percakapan tentang perjalanan.
challenges: []
results:
  - value: ""
    text:
      en: "Live at exploretogean.com"
      id: "Live di exploretogean.com"
improvements:
  en: ""
  id: ""
gallery:
  - image: /uploads/projects/explore-togean/home-cruises.webp
    name:
      en: Cruises
      id: Cruise
    group:
      en: "Home page"
      id: "Beranda"
    caption:
      en: "Cruises on the home page, with the Togean Ticket banner beside them."
      id: "Cruise di halaman utama, dengan banner Togean Ticket di sampingnya."
  - image: /uploads/projects/explore-togean/where-to-stay.webp
    name:
      en: Where to stay
      id: Penginapan
    group:
      en: "Other pages"
      id: "Halaman lain"
    caption:
      en: "Where to Stay, the bungalows ranked and compared."
      id: "Where to Stay, bungalow yang diperingkat dan dibandingkan."
  - image: /uploads/projects/explore-togean/getting-there.webp
    name:
      en: Getting there
      id: Cara ke sana
    group:
      en: "Other pages"
      id: "Halaman lain"
    caption:
      en: "A Getting There article, with the authors and search in the sidebar."
      id: "Artikel Getting There, dengan penulis dan pencarian di sidebar."
---
