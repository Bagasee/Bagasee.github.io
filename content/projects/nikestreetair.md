---
# Facts come from the local copy in C:\laragon\www\nikestreetair (no git history, files dated 11 Jul
# to 18 Aug 2026) and the table counts of nikestreetair.sql (3 Aug 2026), read on 2026-12-09.
# The owner's answers (2026-12-09): a freelance project for a client; product photos come from the
# brand's official material; the payment QR is a placeholder, because the client declined a payment
# gateway and the owner built the flow a gateway would follow. The owner built it alone, and the client allows
# a public demo and being named. [PERLU KONFIRMASI: client name.]
# Not affiliated with Nike: a public demo carries that notice on every page and noindex.

# ===== Identity =====
slug: nikestreetair
title:
  en: "NikeStreetAir: an online shoe store"
  id: "NikeStreetAir: toko sepatu online"
short_title: NikeStreetAir
summary:
  en: An online shoe store with sizes and colours tracked by stock, a cart, wishlist, vouchers, checkout, invoices and order tracking, plus an admin panel for products, orders, payments and shipping.
  id: Toko sepatu online dengan ukuran dan warna yang dilacak stoknya, keranjang, wishlist, voucher, checkout, invoice, dan pelacakan pesanan, ditambah panel admin untuk produk, pesanan, pembayaran, dan pengiriman.
role:
  en: "Sole developer: front end, back end, database and admin panel"
  id: "Developer tunggal: front end, back end, database, dan panel admin"
period:
  en: "[PERLU KONFIRMASI] Jul to Aug 2026"
  id: "[PERLU KONFIRMASI] Jul sampai Agu 2026"
team:
  en: "Solo"
  id: "Sendiri"
context:
  en: "Freelance project for a client"
  id: "Proyek freelance untuk klien"
stack:
  - PHP
  - MySQL
  - PDO
  - JavaScript
  - CSS
  - Chart.js
cover: /uploads/projects/nikestreetair/product.webp
cover_caption:
  en: "A product page with colour and size choices, from the local copy."
  id: "Halaman produk dengan pilihan warna dan ukuran, dari salinan lokal."

# ===== Display =====
hidden: true
featured: false
case_study: true
order: 6
status: ""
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
  en: "[PERLU KONFIRMASI] Why this was built and for whom."
  id: "[PERLU KONFIRMASI] Alasan proyek ini dibuat dan untuk siapa."
features:
  - title:
      en: Sizes and colours with stock
      id: Ukuran dan warna dengan stok
    text:
      en: Each shoe has its own colour and size variants with price, discount and stock, 489 variants across 48 products in the sample catalogue.
      id: Setiap sepatu punya varian warna dan ukuran sendiri dengan harga, diskon, dan stok, 489 varian untuk 48 produk di katalog contoh.
  - title:
      en: Cart, wishlist and vouchers
      id: Keranjang, wishlist, dan voucher
    text:
      en: Shoppers save items, apply a voucher at checkout and choose a QR payment or cash on delivery.
      id: Pembeli menyimpan barang, memakai voucher saat checkout, dan memilih pembayaran QR atau bayar di tempat.
  - title:
      en: Orders from payment to delivery
      id: Pesanan dari pembayaran sampai pengiriman
    text:
      en: Every order gets an invoice and a shipment with a tracking number that the shopper follows in their order history.
      id: Setiap pesanan mendapat invoice dan pengiriman dengan nomor resi yang dipantau pembeli di riwayat pesanannya.
  - title:
      en: Admin for the whole store
      id: Admin untuk seluruh toko
    text:
      en: Admins manage products and variants, banners, orders, payments, shipping, vouchers, reviews and messages, with sales charts on the dashboard.
      id: Admin mengatur produk dan varian, banner, pesanan, pembayaran, pengiriman, voucher, review, dan pesan, dengan grafik penjualan di dashboard.
architecture:
  steps:
    - label: Shopper
      note: browser
    - label: PHP pages
      note: one per screen
    - label: Models
      note: PDO, prepared queries
    - label: Database
      note: MySQL, 19 tables
  image: ""
decisions:
  - title:
      en: A payment flow ready for a gateway
      id: Alur pembayaran yang siap untuk payment gateway
    reason:
      en: I suggested a payment gateway, but the client chose not to use one yet. I built the checkout the way a gateway would run it, with a QR screen, a success or cancel result and an invoice, so a real gateway can replace the QR step later without changing the order flow.
      id: Saya menyarankan payment gateway, tetapi klien memilih belum memakainya. Saya membangun checkout seperti alur sebuah gateway, dengan layar QR, hasil sukses atau batal, dan invoice, sehingga gateway sungguhan nanti bisa menggantikan langkah QR tanpa mengubah alur pesanan.
  - title:
      en: Data access in model files
      id: Akses data di file model
    reason:
      en: Every query lives in a model file, such as Order or Cart, and uses prepared statements, so pages never build SQL themselves.
      id: Setiap query ada di file model, seperti Order atau Cart, dan memakai prepared statement, sehingga halaman tidak pernah menyusun SQL sendiri.
  - title:
      en: Orders scoped to their owner
      id: Pesanan dibatasi ke pemiliknya
    reason:
      en: Queries for an order or invoice always include the signed-in shopper's id, so changing the number in the address shows nothing that belongs to someone else.
      id: Query pesanan atau invoice selalu menyertakan id pembeli yang login, sehingga mengganti angka di alamat tidak menampilkan milik orang lain.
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
