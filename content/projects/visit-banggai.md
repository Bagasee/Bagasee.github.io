---
# Facts come from the visitbanggai.com repository (README, package.json, git history 21 Oct to
# 20 Nov 2026), read on 2026-12-11, and the owner's answers (2026-12-11). The owner built the
# site from scratch: his 9 commits from 11 to 20 Nov (the split from Explore Togean into a theme
# of its own, the Banggai design, the header and menu, the move to a static Next.js export from
# webdesk's snapshot, the production CI test step) and, by his confirmation, the 5 commits under
# the shared company account from 21 to 30 Oct (the starting admin, the theme for the webdesk
# portal, the first home page). Not his: the deploy workflows, the sitemap dates and the
# removal of the copied admin (7 commits by another engineer, deploy and CI).
# Screenshots were taken from the public site visitbanggai.com on 2026-12-11 at 1440 px.

# ===== Identity =====
slug: visit-banggai
title:
  en: "Visit Banggai, a static travel guide"
  id: "Visit Banggai, panduan wisata statis"
short_title: Visit Banggai
kind:
  en: Static travel guide
  id: Panduan wisata statis
summary:
  en: A travel guide to the Banggai Islands in Central Sulawesi, with islands, places to stay, itineraries, cruises and routes, written in the company's shared CMS and published as a static site.
  id: Panduan wisata Kepulauan Banggai di Sulawesi Tengah, berisi pulau, penginapan, itinerary, cruise, dan rute, yang ditulis di CMS bersama perusahaan lalu diterbitkan sebagai situs statis.
role:
  en: "Developer: the site from scratch, and its CMS integrated into webdesk"
  id: "Developer: situs dari nol, dan CMS-nya diintegrasikan ke webdesk"
period:
  en: "Oct to Nov 2026"
  id: "Okt sampai Nov 2026"
team:
  en: "2 people: I built the site from scratch and integrated its CMS into the company's central CMS (webdesk); whygwn handled deploy and CI"
  id: "2 orang: saya membangun situs dari nol dan mengintegrasikan CMS-nya ke CMS pusat perusahaan (webdesk); whygwn di deploy dan CI"
context:
  en: "Company project, PT Canard Money Indonesia"
  id: "Proyek perusahaan, PT Canard Money Indonesia"
stack:
  - Next.js
  - TypeScript
  - React
  - Zod
  - Biome
  - Cloudflare Pages
cover: /uploads/projects/visit-banggai/home.webp
cover_name:
  en: Home
  id: Beranda
cover_caption:
  en: "The home page of visitbanggai.com, with the Banggai hero and the facts strip under it."
  id: "Halaman utama visitbanggai.com, dengan hero Banggai dan strip fakta di bawahnya."

# ===== Display =====
hidden: false
featured: true
case_study: true
order: 4
links:
  live: https://visitbanggai.com
  repo: ""

# ===== Case study =====
context_problem:
  en: "Visit Banggai is one of the company's travel guide sites, and its content is written in webdesk, the shared CMS where each brand has its own space. I built the site from scratch: I started it from Explore Togean's admin, wrote its theme for the webdesk portal and its first home page, then made it its own brand with a design for Banggai and pages built from what staff publish in webdesk."
  id: "Visit Banggai adalah salah satu situs panduan wisata milik perusahaan, dan kontennya ditulis di webdesk, CMS bersama tempat setiap brand punya ruang sendiri. Saya membangun situs ini dari nol: saya memulainya dari admin Explore Togean, menulis temanya untuk portal webdesk dan halaman utama pertamanya, lalu menjadikannya brand sendiri dengan desain untuk Banggai dan halaman yang dibangun dari apa yang staf terbitkan di webdesk."
features:
  - title:
      en: A design of its own
      id: Desain milik sendiri
    text:
      en: Teal, green and blue, paper and polaroid frames on every page, a lake scene under the footer and a Banggai at a glance strip on the home page.
      id: Warna teal, hijau, dan biru, bingkai kertas dan polaroid di setiap halaman, pemandangan danau di bawah footer, dan strip Banggai sekilas di halaman utama.
  - title:
      en: A header built from the CMS
      id: Header yang dibangun dari CMS
    text:
      en: The header sits beside the brand, with a Plan list whose column is filled from webdesk's rows, and a wider hero under it.
      id: Header berada di samping brand, dengan daftar Plan yang kolomnya diisi dari baris di webdesk, dan hero yang lebih lebar di bawahnya.
  - title:
      en: Every page from one snapshot
      id: Setiap halaman dari satu snapshot
    text:
      en: At build time the site reads webdesk's published snapshot once, fetches the pictures it names and writes every page as plain HTML.
      id: Saat build, situs membaca snapshot webdesk yang sudah diterbitkan satu kali, mengambil gambar yang disebut di dalamnya, lalu menulis setiap halaman sebagai HTML biasa.
architecture:
  steps:
    - label: Webdesk dashboard
      note: staff edit content
    - label: Webdesk snapshot
      note: one answer per build
    - label: Next.js build
      note: static export
    - label: Cloudflare Pages
      note: deployed by CI
  image: ""
decisions:
  - title:
      en: Static pages, nothing read while a visitor is on the site
      id: Halaman statis, tidak ada yang dibaca saat pengunjung membuka situs
    reason:
      en: Every page is drawn from the snapshot at build time, so the public site keeps working even when the CMS or its API is down.
      id: Setiap halaman dibuat dari snapshot saat build, sehingga situs publik tetap berjalan walaupun CMS atau API-nya mati.
  - title:
      en: Separate from Explore Togean
      id: Terpisah dari Explore Togean
    reason:
      en: The repo began as a copy of Explore Togean's whole app. I cut it down to Visit Banggai's own theme, so it holds only this brand's design and build.
      id: Repo ini awalnya salinan seluruh aplikasi Explore Togean. Saya memangkasnya menjadi tema Visit Banggai sendiri, sehingga isinya hanya desain dan build brand ini.
  - title:
      en: Tests run on a draft build
      id: Test berjalan di build draf
    reason:
      en: In production CI the tests build the site as a draft, and the switch that makes pages indexable is set only on the real build step.
      id: Di CI produksi, test membangun situs sebagai draf, dan pengaturan yang membuat halaman bisa diindeks hanya dipasang di langkah build yang sebenarnya.
challenges: []
results:
  - value: ""
    text:
      en: "Live at visitbanggai.com, built from the shared CMS's snapshot"
      id: "Live di visitbanggai.com, dibangun dari snapshot CMS bersama"
improvements:
  en: ""
  id: ""
gallery:
  - image: /uploads/projects/visit-banggai/home-places.webp
    name:
      en: Places
      id: Tempat
    group:
      en: "Home page"
      id: "Beranda"
    caption:
      en: "Destinations on the home page as polaroid cards, above the Things to do section."
      id: "Destinasi di halaman utama sebagai kartu polaroid, di atas bagian Things to do."
  - image: /uploads/projects/visit-banggai/itineraries.webp
    name:
      en: Itineraries
      id: Itinerary
    group:
      en: "Other pages"
      id: "Halaman lain"
    caption:
      en: "The Itineraries category, with the islands in this guide in the sidebar."
      id: "Kategori Itineraries, dengan daftar pulau di panduan ini pada sidebar."
  - image: /uploads/projects/visit-banggai/itineraries-compared.webp
    name:
      en: Comparison
      id: Perbandingan
    group:
      en: "Other pages"
      id: "Halaman lain"
    caption:
      en: "Itineraries compared in a table, then each one day by day, with the getting there steps beside them."
      id: "Perbandingan itinerary dalam tabel, lalu masing-masing per hari, dengan langkah perjalanan di sampingnya."
  - image: /uploads/projects/visit-banggai/where-to-stay.webp
    name:
      en: Where to stay
      id: Penginapan
    group:
      en: "Other pages"
      id: "Halaman lain"
    caption:
      en: "Where to Stay, with the guide's picks and their price per night."
      id: "Where to Stay, dengan pilihan panduan dan harga per malamnya."
---
