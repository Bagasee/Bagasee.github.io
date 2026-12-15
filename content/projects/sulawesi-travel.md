---
# Facts come from the sulawesi-travel repository (git history 21 Sep to 23 Nov 2026), the old
# sulawesitravel-api, webdesk-api and webdesk-dashboard histories, and the owner's answers
# (2026-12-09). Only the owner's part is described: commits under his name, the initial import,
# the Sulawesi merge into webdesk (22 Oct, phases 0 to 7) and the dashboard port, made under the
# shared company account. The sulawesi.com front end the site started from, the 14 language files
# it already had, the 21 Oct redesign branch and the backend/DevOps work were not his.
# Screenshots were taken from the owner's local build (20 Nov 2026), at his request; the dashboard is not shown because the local
# database is a copy of production.

# ===== Identity =====
slug: sulawesi-travel
title:
  en: "Sulawesi Travel on a shared CMS"
  id: "Sulawesi Travel di atas CMS bersama"
short_title: Sulawesi Travel
kind:
  en: Travel agency site + CMS
  id: Situs agen perjalanan + CMS
summary:
  en: The public website of a travel agency for tours, destinations, transfers and stays across Sulawesi, in fourteen languages, plus the brand's own dashboard inside the company's shared CMS, where staff edit the content the site is built from.
  id: Website publik agen perjalanan untuk tur, destinasi, transfer, dan penginapan di seluruh Sulawesi, dalam empat belas bahasa, ditambah dashboard milik brand ini di dalam CMS bersama perusahaan, tempat staf mengubah konten yang menjadi bahan situs.
role:
  en: "Front-end developer: public site, plus the brand's move into the shared CMS"
  id: "Front-end developer: situs publik, ditambah pemindahan brand ke CMS bersama"
period:
  en: "Sep to Nov 2026"
  id: "Sep sampai Nov 2026"
team:
  en: "2 people, with a backend and DevOps engineer"
  id: "2 orang, dengan seorang engineer backend dan DevOps"
context:
  en: "Company project, PT Canard Money Indonesia"
  id: "Proyek perusahaan, PT Canard Money Indonesia"
stack:
  - Next.js
  - TypeScript
  - Tailwind CSS
  - next-intl
  - PostgreSQL
  - PostGIS
  - Playwright
  - PostHog
  - Google Analytics 4
  - Cloudflare Pages
cover: /uploads/projects/sulawesi-travel/home.webp
cover_name:
  en: Home
  id: Beranda
cover_caption:
  en: "The home page with its search panel, from the local build in November 2026."
  id: "Halaman utama dengan panel pencarian, dari build lokal pada November 2026."

# ===== Display =====
featured: true
case_study: true
order: 3
links:
  live: https://sulawesi.travel
  repo: ""

# ===== Case study =====
context_problem:
  en: "Sulawesi Travel sells tours, transfers and stays across the island, and every booking starts as a WhatsApp message. The site began as a copy of the sulawesi.com front end, with its content in a separate API and admin built for that one brand. The company runs several brand sites and was moving them into webdesk, one CMS where each brand gets its own space. My work had two halves: build the public site into its own brand, and move the Sulawesi content and admin into webdesk without the live site noticing."
  id: "Sulawesi Travel menjual tur, transfer, dan penginapan di seluruh pulau, dan setiap booking dimulai sebagai pesan WhatsApp. Situs ini awalnya salinan front end sulawesi.com, dengan konten di API dan admin terpisah yang dibuat khusus untuk satu brand itu. Perusahaan menjalankan beberapa situs brand dan sedang memindahkannya ke webdesk, satu CMS tempat setiap brand punya ruang sendiri. Pekerjaan saya ada dua bagian: membangun situs publik menjadi brand sendiri, dan memindahkan konten serta admin Sulawesi ke webdesk tanpa situs live terganggu."
features:
  - title:
      en: A home page that starts with a search
      id: Halaman utama yang dimulai dengan pencarian
    text:
      en: A redesign in a Sulawesi palette with woven motifs, and a search panel with tabs for tours, destinations, experiences, transport and stays, each with its own filters.
      id: Redesign dengan palet Sulawesi dan motif tenun, serta panel pencarian dengan tab untuk tur, destinasi, pengalaman, transportasi, dan penginapan, masing-masing dengan filternya sendiri.
  - title:
      en: Tours on land and at sea
      id: Tur di darat dan di laut
    text:
      en: Tours split by land or sea, with categories, the place of each itinerary day, a route map and a WhatsApp button that names the tour.
      id: Tur dipisah menurut darat atau laut, dengan kategori, lokasi setiap hari itinerary, peta rute, dan tombol WhatsApp yang menyebut nama tur.
  - title:
      en: Transfers priced per vehicle
      id: Transfer dengan harga per kendaraan
    text:
      en: A page for each town-to-town car route with the price for every vehicle class and its photo, and a page for each boat trip, linked to Togean Ticket.
      id: Halaman untuk setiap rute mobil antar kota dengan harga tiap kelas kendaraan beserta fotonya, dan halaman untuk setiap trip kapal, terhubung ke Togean Ticket.
  - title:
      en: Fourteen languages kept in step
      id: Empat belas bahasa yang tetap sejalan
    text:
      en: Scripts compare every language file with English and list what is missing, and tours or stays without a translation show in English in the English order instead of disappearing.
      id: Skrip membandingkan setiap file bahasa dengan bahasa Inggris dan mencatat yang kurang, dan tur atau penginapan yang belum diterjemahkan tampil dalam bahasa Inggris dengan urutan bahasa Inggris, bukan hilang.
  - title:
      en: Search engines and AI crawlers
      id: Mesin pencari dan crawler AI
    text:
      en: Structured data on every page type, canonical and hreflang links, an llms.txt written from the same scan as the sitemap, and an HTML audit that checks the built pages for all of it.
      id: Structured data di setiap jenis halaman, link canonical dan hreflang, llms.txt yang ditulis dari scan yang sama dengan sitemap, dan audit HTML yang memeriksa semuanya di halaman hasil build.
  - title:
      en: The brand's dashboard in webdesk
      id: Dashboard brand di webdesk
    text:
      en: The old admin ported into webdesk as 28 modules behind the Sulawesi rail, with later fields for tour and destination zones, vehicle class photos and prices per vehicle.
      id: Admin lama dipindahkan ke webdesk sebagai 28 modul di rail Sulawesi, dengan field tambahan untuk zona tur dan destinasi, foto kelas kendaraan, dan harga per kendaraan.
architecture:
  steps:
    - label: Webdesk dashboard
      note: staff edit content
    - label: Webdesk API
      note: Postgres, per site
    - label: Next.js build
      note: static, 14 languages
    - label: Cloudflare Pages
      note: deployed by CI
  image: ""
decisions:
  - title:
      en: One database, scoped by site
      id: Satu database, dibatasi per situs
    reason:
      en: The Sulawesi tables moved into the shared webdesk database under their own prefix, and every query is scoped to the site that asks. One list names every table, and a tenancy test checks all 89 models against it.
      id: Tabel Sulawesi dipindahkan ke database webdesk bersama dengan prefix sendiri, dan setiap query dibatasi ke situs yang meminta. Satu daftar memuat setiap tabel, dan test tenancy memeriksa ke-89 model terhadapnya.
  - title:
      en: Prove the move by comparing answers
      id: Membuktikan pemindahan dengan membandingkan jawaban
    reason:
      en: A script sends the same requests to the old API and the new one and compares the responses, so the site could switch over only once nothing differed.
      id: Sebuah skrip mengirim request yang sama ke API lama dan API baru lalu membandingkan responsnya, sehingga situs baru pindah setelah tidak ada yang berbeda.
  - title:
      en: A build stops rather than ship mock data
      id: Build berhenti daripada mengirim data palsu
    reason:
      en: The site is a static export, so content is read at build time. When the API is down, or answers and then stalls, the CI build fails instead of publishing pages filled with placeholder content.
      id: Situs ini berupa static export, jadi konten dibaca saat build. Ketika API mati, atau menjawab lalu macet, build CI gagal alih-alih menerbitkan halaman berisi konten contoh.
  - title:
      en: The phone pass measured, not eyeballed
      id: Perbaikan tampilan HP diukur, bukan dikira-kira
    reason:
      en: Before fixing anything on phones I wrote an audit that loads every page at several screen widths and counts overflow and small tap targets, then fixed against its report and ran it again at the end.
      id: Sebelum memperbaiki apa pun di HP, saya menulis audit yang membuka setiap halaman di beberapa lebar layar dan menghitung overflow serta target tap yang kecil, lalu memperbaiki berdasarkan laporannya dan menjalankannya lagi di akhir.
challenges:
  - challenge:
      en: The old Sulawesi API had 60 models and 146 routes, and the live site read from it every build.
      id: API Sulawesi lama punya 60 model dan 146 route, dan situs live membacanya di setiap build.
    solution:
      en: I classified every model and route first, then moved the schema, the code, the API and the runtime flows in phases, each with its own tests, and compared old and new answers before switching.
      id: Saya mengklasifikasikan setiap model dan route terlebih dahulu, lalu memindahkan schema, kode, API, dan alur runtime secara bertahap, masing-masing dengan test sendiri, dan membandingkan jawaban lama dan baru sebelum berpindah.
  - challenge:
      en: A stay or tour without a translated row dropped out of that language, so 1,276 page and language pairs listed fewer items or other links than English.
      id: Penginapan atau tur tanpa baris terjemahan hilang dari bahasa itu, sehingga 1.276 pasangan halaman dan bahasa menampilkan item lebih sedikit atau link berbeda dari bahasa Inggris.
    solution:
      en: Parity scripts listed the gaps per language and I closed them in three batches. Untranslated rows now fall back to English in the English order, and the differences went from 1,276 to 2.
      id: Skrip paritas mencatat celahnya per bahasa dan saya menutupnya dalam tiga batch. Baris yang belum diterjemahkan sekarang kembali ke bahasa Inggris dengan urutan bahasa Inggris, dan perbedaannya turun dari 1.276 menjadi 2.
  - challenge:
      en: On phones some rows pushed the page wider than the screen, and many buttons and links were too small to tap.
      id: Di HP beberapa baris membuat halaman lebih lebar dari layar, dan banyak tombol serta link terlalu kecil untuk diketuk.
    solution:
      en: Nothing is wider than the screen now, controls are 44px on touch screens, sideways rows stop on an item, and a guard keeps the desktop layout unchanged.
      id: Sekarang tidak ada yang lebih lebar dari layar, kontrol berukuran 44px di layar sentuh, baris geser berhenti tepat di satu item, dan sebuah guard menjaga layout desktop tetap sama.
results:
  - value: "3,970"
    text:
      en: requests compared between the old API and webdesk, with none different
      id: request dibandingkan antara API lama dan webdesk, tanpa satu pun berbeda
  - value: "1,225"
    text:
      en: test cases for the moved Sulawesi code, passing next to the shared CMS's own
      id: test case untuk kode Sulawesi yang dipindahkan, lulus bersama test milik CMS bersama
  - value: "56"
    text:
      en: Sulawesi tables moved into the shared database, scoped to the site
      id: tabel Sulawesi dipindahkan ke database bersama, dibatasi ke situsnya
  - value: "14"
    text:
      en: languages kept in step with English after three parity batches
      id: bahasa yang tetap sejalan dengan bahasa Inggris setelah tiga batch paritas
improvements:
  en: ""
  id: ""
gallery:
  - image: /uploads/projects/sulawesi-travel/tour.webp
    name:
      en: Tour
      id: Tur
    caption:
      en: A tour page at sea, with price, length, pace and region up front
      id: Halaman tur laut, dengan harga, durasi, ritme, dan wilayah di bagian atas
  - image: /uploads/projects/sulawesi-travel/tours.webp
    name:
      en: All tours
      id: Semua tur
    caption:
      en: The tours index, split into land and sea below the hero
      id: Indeks tur, dipisah menjadi darat dan laut di bawah hero
  - image: /uploads/projects/sulawesi-travel/transport.webp
    name:
      en: Transport
      id: Transportasi
    caption:
      en: Transfers by car or boat, with five vehicle classes
      id: Transfer dengan mobil atau kapal, dengan lima kelas kendaraan
  - image: /uploads/projects/sulawesi-travel/destinations.webp
    name:
      en: Destinations
      id: Destinasi
    caption:
      en: The destinations index, with 25 places in six provinces, each with its own guide
      id: Indeks destinasi, dengan 25 tempat di enam provinsi, masing-masing dengan panduannya sendiri
---
