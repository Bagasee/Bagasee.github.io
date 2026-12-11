---
# Facts come from the explore-togean repository (README, package.json, git history 2 Oct to
# 23 Oct 2026), read on 2026-12-11. Only the owner's part is described: his 8 commits from 5 to
# 23 Oct (itineraries managed in the admin with their PDF sent by email, the itinerary pages, the
# public site's header and cards on phones, the editor's [TODO] warning, CI fixes). Not his: the
# Cloudflare Pages deploy (another engineer). The 21 commits under the shared company account
# (the blog admin, API and static publisher, stays, transport, destinations, cruises, the admin
# assistant, and the 20 Oct return to the earlier public design) are not described until the
# owner confirms which are his. The live site uses that earlier design, so the screenshots do not
# show the owner's public-site work.
# Screenshots were taken from the public site exploretogean.com on 2026-12-11 at 1440 px.

# ===== Identity =====
slug: explore-togean
title:
  en: "Explore Togean, itineraries for a travel guide"
  id: "Explore Togean, itinerary untuk panduan wisata"
short_title: Explore Togean
summary:
  en: A travel guide and encyclopedia of the Togean Islands, published as static pages from its own admin. I added day-by-day itineraries that editors manage in the admin and readers can receive as a PDF by email.
  id: Panduan wisata dan ensiklopedia Kepulauan Togean, yang diterbitkan sebagai halaman statis dari admin miliknya sendiri. Saya menambahkan itinerary harian yang dikelola editor di admin dan bisa diterima pembaca sebagai PDF lewat email.
role:
  en: "Full-stack developer: itineraries, from the admin to the PDF email"
  id: "Full-stack developer: itinerary, dari admin sampai email PDF"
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
cover_caption:
  en: "The home page of exploretogean.com in December 2026. The live site runs an older design restored by the company, not my version."
  id: "Halaman utama exploretogean.com pada Desember 2026. Situs live memakai desain lama yang dikembalikan oleh perusahaan, bukan versi saya."

# ===== Display =====
hidden: false
featured: false
case_study: true
order: 5
links:
  live: https://exploretogean.com
  repo: ""

# ===== Case study =====
context_problem:
  en: "Explore Togean reads like a guidebook and sends readers on to Togean Cruise and Togean Ticket. Its pages are written as static files when an editor publishes, so the site keeps working with the admin switched off. Readers planning a trip needed a way to see a route day by day and take it with them. My part was itineraries: a place for editors to build them in the admin, pages that show them, and a PDF a reader can ask for by email. The live site currently runs an older design restored by the company, not my version, so the screenshots here do not show my itinerary pages."
  id: "Explore Togean dibaca seperti buku panduan dan mengarahkan pembaca ke Togean Cruise dan Togean Ticket. Halamannya ditulis sebagai file statis saat editor menerbitkan, sehingga situs tetap berjalan walaupun admin dimatikan. Pembaca yang merencanakan perjalanan butuh cara melihat rute per hari dan membawanya. Bagian saya adalah itinerary: tempat editor menyusunnya di admin, halaman yang menampilkannya, dan PDF yang bisa diminta pembaca lewat email. Situs live saat ini memakai desain lama yang dikembalikan oleh perusahaan, bukan versi saya, sehingga screenshot di sini tidak menampilkan halaman itinerary buatan saya."
features:
  - title:
      en: Itineraries in the admin
      id: Itinerary di admin
    text:
      en: Editors build day-by-day trips in the admin, next to the posts, stays and routes they already manage there.
      id: Editor menyusun perjalanan per hari di admin, di samping tulisan, penginapan, dan rute yang sudah mereka kelola di sana.
  - title:
      en: Itinerary pages
      id: Halaman itinerary
    text:
      en: A comparison table of the itineraries, timeline cards for each day, and a popup to ask for the PDF.
      id: Tabel perbandingan itinerary, kartu timeline untuk setiap hari, dan popup untuk meminta PDF.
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
    group:
      en: "Home page"
      id: "Beranda"
    caption:
      en: "Cruises on the home page, with the Togean Ticket banner beside them."
      id: "Cruise di halaman utama, dengan banner Togean Ticket di sampingnya."
  - image: /uploads/projects/explore-togean/where-to-stay.webp
    group:
      en: "Other pages"
      id: "Halaman lain"
    caption:
      en: "Where to Stay, the bungalows ranked and compared."
      id: "Where to Stay, bungalow yang diperingkat dan dibandingkan."
  - image: /uploads/projects/explore-togean/getting-there.webp
    group:
      en: "Other pages"
      id: "Halaman lain"
    caption:
      en: "A Getting There article, with the authors and search in the sidebar."
      id: "Artikel Getting There, dengan penulis dan pencarian di sidebar."
---
