---
# Facts come from the togeancruises.com repository (code, content files and git history up to
# 19 Oct 2026) and the owner's answers (2026-12-09). Only the owner's part is described: commits
# under his name, plus the translations, SEO fixes, cookie banner, language switcher, phone work
# and the 6-step booking section he made under the shared company account. The first move to a
# static copy and the Togean Voyages content (Aug to Sep 2026) were not his. Screenshots were
# taken from the local copy at the last commit, not from the live site.

# ===== Identity =====
slug: togean-cruises
title:
  en: "Togean Cruises: island cruises in seven languages"
  id: "Togean Cruises: cruise kepulauan dalam tujuh bahasa"
short_title: Togean Cruises
kind:
  en: Boat cruise site, 7 languages
  id: Situs cruise kapal, 7 bahasa
summary:
  en: The public website of a boat cruise in the Togean Islands, turned from a frozen copy of an older site into static pages built from content in seven languages, where travellers read the trips, work out a charter price and book by WhatsApp or email.
  id: Website publik sebuah cruise kapal di Kepulauan Togean, diubah dari salinan beku situs lama menjadi halaman statis yang dibangun dari konten dalam tujuh bahasa, tempat wisatawan membaca trip, menghitung harga charter, dan memesan lewat WhatsApp atau email.
role:
  en: "Front-end developer: redesign, page builds and translations"
  id: "Front-end developer: redesign, pembuatan halaman, dan terjemahan"
period:
  en: "Sep to Oct 2026"
  id: "Sep sampai Okt 2026"
team:
  en: "2 people, with a DevOps engineer on CI and deploy"
  id: "2 orang, dengan seorang DevOps untuk CI dan deploy"
context:
  en: "Company project, PT Canard Money Indonesia"
  id: "Proyek perusahaan, PT Canard Money Indonesia"
stack:
  - HTML
  - CSS
  - JavaScript
  - Node.js
  - PostHog
  - Google Analytics 4
  - Cloudflare Pages
cover: /uploads/projects/togean-cruises/trip.webp
cover_name:
  en: Trip
  id: Trip
cover_caption:
  en: "A trip page on the new layout, from the local copy at the last commit in October 2026."
  id: "Halaman trip dengan layout baru, dari salinan lokal pada commit terakhir Oktober 2026."

# ===== Display =====
featured: true
case_study: true
order: 2
links:
  live: https://togeancruise.com
  repo: ""

# ===== Case study =====
context_problem:
  en: "Togean Safari Cruise sails small groups, never more than seven guests, through the Togean Islands on its own boat, on four routes of eight to twelve days from Luwuk, plus private charters. Its public site was a frozen copy of an older app: the pages looked right, but the departure filters and pagination did nothing, trips that had already left could still be booked, the checkout button could never be pressed, and the day-by-day itinerary had lost its text. There is no backend behind it, so every booking has to arrive as a message to the team."
  id: "Togean Safari Cruise membawa kelompok kecil, tidak pernah lebih dari tujuh tamu, keliling Kepulauan Togean dengan kapalnya sendiri, lewat empat rute delapan sampai dua belas hari dari Luwuk, ditambah charter privat. Situs publiknya adalah salinan beku dari aplikasi lama: tampilannya benar, tetapi filter keberangkatan dan paginasi tidak berfungsi, trip yang sudah berangkat masih bisa dipesan, tombol checkout tidak pernah bisa ditekan, dan itinerary per hari kehilangan teksnya. Tidak ada backend di belakangnya, jadi setiap booking harus masuk sebagai pesan ke tim."
features:
  - title:
      en: Trip pages with every day written out
      id: Halaman trip dengan setiap hari tertulis
    text:
      en: Four trip pages rebuilt from content files, with key facts, the route and its map, each day of the itinerary and a booking panel that stays in view while the itinerary scrolls.
      id: Empat halaman trip dibangun ulang dari file konten, dengan fakta utama, rute dan petanya, setiap hari itinerary, dan panel booking yang tetap terlihat selama itinerary di-scroll.
  - title:
      en: Departures that work
      id: Jadwal keberangkatan yang berfungsi
    text:
      en: Trip and month filters kept in the URL, departures that have already left hidden, and a booking request sent on WhatsApp or by email with trip, dates, guests and total filled in.
      id: Filter trip dan bulan yang tersimpan di URL, keberangkatan yang sudah lewat disembunyikan, dan permintaan booking dikirim lewat WhatsApp atau email dengan trip, tanggal, jumlah tamu, dan total yang sudah terisi.
  - title:
      en: Charter price calculator
      id: Kalkulator harga charter
    text:
      en: Pick days, adults and children to get the total and the price per person, matching the worked examples on the page, then send the choice on WhatsApp.
      id: Pilih jumlah hari, dewasa, dan anak untuk mendapat total dan harga per orang, sesuai contoh hitungan di halaman, lalu kirim pilihan itu lewat WhatsApp.
  - title:
      en: Seven languages
      id: Tujuh bahasa
    text:
      en: English plus French, German, Spanish, Italian, Dutch and Portuguese at the same paths, with a language switcher, translated titles and descriptions, and hreflang links between versions.
      id: Bahasa Inggris ditambah Prancis, Jerman, Spanyol, Italia, Belanda, dan Portugis di path yang sama, dengan pemilih bahasa, judul dan deskripsi yang diterjemahkan, serta link hreflang antar versi.
  - title:
      en: One layout for the guide pages
      id: Satu layout untuk halaman panduan
    text:
      en: Destinations, activities, wildlife, local community, the boat and how to book share one layout, with a photo hero, key facts, the cruises that go there and links to the section's other pages.
      id: Destinasi, aktivitas, satwa liar, komunitas lokal, kapal, dan cara memesan memakai satu layout, dengan hero foto, fakta utama, cruise yang singgah ke sana, dan link ke halaman lain di section itu.
  - title:
      en: Analytics with consent
      id: Analitik dengan persetujuan
    text:
      en: PostHog and Google Analytics 4 on every page, counting WhatsApp and email clicks by where they sit, with a cookie banner in all seven languages that keeps ad storage off until the visitor accepts.
      id: PostHog dan Google Analytics 4 di setiap halaman, menghitung klik WhatsApp dan email berdasarkan letaknya, dengan cookie banner dalam ketujuh bahasa yang menahan penyimpanan iklan sampai pengunjung setuju.
architecture:
  steps:
    - label: Content
      note: JSON files
    - label: Build scripts
      note: Node.js, no packages
    - label: Static pages
      note: 7 languages
    - label: Cloudflare Pages
      note: deployed by CI
  image: ""
decisions:
  - title:
      en: Pages generated from content files
      id: Halaman dibuat dari file konten
    reason:
      en: Instead of patching the frozen HTML, each page type is written by a small Node script from JSON content, so a trip, a price or a date changes in one place. The scripts use only Node's own modules, so the site still installs nothing.
      id: Daripada menambal HTML yang beku, setiap jenis halaman ditulis oleh skrip Node kecil dari konten JSON, sehingga trip, harga, atau tanggal cukup diubah di satu tempat. Skripnya hanya memakai modul bawaan Node, jadi situs ini tetap tidak memasang paket apa pun.
  - title:
      en: Booking by message, not checkout
      id: Booking lewat pesan, bukan checkout
    reason:
      en: With no backend to take a payment, every booking button opens WhatsApp or email with the details already written. The old checkout addresses redirect to the trips page, so no link ends on a dead form.
      id: Karena tidak ada backend untuk menerima pembayaran, setiap tombol booking membuka WhatsApp atau email dengan detail yang sudah tertulis. Alamat checkout lama diarahkan ke halaman trip, sehingga tidak ada link yang berakhir di form mati.
  - title:
      en: Small stylesheets next to a compiled one
      id: Stylesheet kecil di samping yang sudah dikompilasi
    reason:
      en: The inherited Tailwind stylesheet holds only the classes the old pages used, so new layouts cannot rely on it. Each page type got its own small stylesheet built on the site's existing fonts and colours.
      id: Stylesheet Tailwind warisan hanya berisi class yang dipakai halaman lama, jadi layout baru tidak bisa mengandalkannya. Setiap jenis halaman mendapat stylesheet kecil sendiri yang dibangun dari font dan warna situs yang sudah ada.
  - title:
      en: Translation as a build step
      id: Terjemahan sebagai langkah build
    reason:
      en: Each language is a dictionary of English strings and their translations. The build writes every page again under its language folder, and any string still missing stays in English and is listed for translating.
      id: Setiap bahasa berupa kamus string Inggris dan terjemahannya. Build menulis ulang setiap halaman di folder bahasanya, dan string yang belum diterjemahkan tetap dalam bahasa Inggris dan dicatat untuk diterjemahkan.
challenges:
  - challenge:
      en: The departures page offered trips that had already left and a Book button that led to a checkout that could never be sent.
      id: Halaman keberangkatan menawarkan trip yang sudah berangkat dan tombol Book yang menuju checkout yang tidak pernah bisa dikirim.
    solution:
      en: I checked the trips against the booking system the old site came from, kept only the four real cruises and the charter, and showed dates on request with a WhatsApp message that names the trip until new dates are added.
      id: Saya mencocokkan trip dengan sistem booking asal situs lama, hanya menyisakan empat cruise yang benar-benar ada dan charter, lalu menampilkan tanggal sesuai permintaan dengan pesan WhatsApp yang menyebut nama trip sampai tanggal baru ditambahkan.
  - challenge:
      en: The booking panel on the trip pages was meant to stay in view, but the page's root element hid all overflow, which turns sticky positioning off.
      id: Panel booking di halaman trip seharusnya tetap terlihat, tetapi elemen root halaman menyembunyikan semua overflow, yang mematikan posisi sticky.
    solution:
      en: On the trip pages the root now clips only sideways overflow, so the panel follows the reader and stops where the trip content ends.
      id: Di halaman trip, root sekarang hanya memotong overflow ke samping, sehingga panel mengikuti pembaca dan berhenti di akhir konten trip.
  - challenge:
      en: Google Analytics stayed empty because storage was denied, so it only received cookieless pings that never appear in its reports.
      id: Google Analytics tetap kosong karena penyimpanan ditolak, sehingga hanya menerima ping tanpa cookie yang tidak pernah muncul di laporannya.
    solution:
      en: Storage was granted for now at the owner's choice, and a cookie banner in all seven languages followed so visitors decide, with ad storage off until they accept.
      id: Penyimpanan diizinkan sementara atas pilihan pemilik bisnis, lalu menyusul cookie banner dalam ketujuh bahasa agar pengunjung yang memutuskan, dengan penyimpanan iklan tetap mati sampai mereka setuju.
results:
  - value: "539"
    text:
      en: pages, 77 in each of seven languages
      id: halaman, 77 di masing-masing dari tujuh bahasa
  - value: "7"
    text:
      en: languages, with English at the root and six translated copies
      id: bahasa, dengan bahasa Inggris di root dan enam salinan terjemahan
  - value: "67"
    text:
      en: photos re-encoded, from 113.8 MB down to 17.1 MB
      id: foto di-encode ulang, dari 113,8 MB menjadi 17,1 MB
  - value: "5"
    text:
      en: trip pages rebuilt, the four cruises and the private charter
      id: halaman trip dibangun ulang, empat cruise dan charter privat
improvements:
  en: ""
  id: ""
gallery:
  - image: /uploads/projects/togean-cruises/charter.webp
    name:
      en: Charter
      id: Charter
    caption:
      en: The charter price calculator with the total, the price per person and worked examples
      id: Kalkulator harga charter dengan total, harga per orang, dan contoh hitungan
  - image: /uploads/projects/togean-cruises/departures.webp
    name:
      en: Departures
      id: Keberangkatan
    caption:
      en: The departures page with the four trips; dates are on request while no departure is open
      id: Halaman keberangkatan dengan empat trip; tanggal sesuai permintaan selama belum ada keberangkatan
  - image: /uploads/projects/togean-cruises/guide.webp
    name:
      en: Guide
      id: Panduan
    caption:
      en: The destinations hub on the shared guide layout, with the section pills on top
      id: Hub destinasi dengan layout panduan bersama, dengan pil section di atas
  - image: /uploads/projects/togean-cruises/trip-fr.webp
    name:
      en: Trip in French
      id: Trip bahasa Prancis
    caption:
      en: The same trip page in French, one of the six translated copies
      id: Halaman trip yang sama dalam bahasa Prancis, salah satu dari enam salinan terjemahan
---
