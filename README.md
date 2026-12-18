# Pertemuan 11 — Pengujian dan integrasi kode

Nama **Muhammad Hasan Al Bukhori** · NIM **E41251012** · Kelas **C**

Proyek Node.js ini menguji validasi pengguna dan perhitungan keranjang belanja dengan Jest. ESLint memeriksa kode, Prettier memeriksa format, dan GitHub Actions menjalankan pemeriksaan otomatis.

## Cara menjalankan

Gunakan Node.js 20 sesuai modul atau versi lokal yang kompatibel, npm 9+ dan Git. Jalankan dari folder berisi package.json.

```bash
npm ci
npm test
npm run test:coverage
npm run coverage:check
npm run lint
npm run format:check
```

Buka `coverage/lcov-report/index.html` setelah menjalankan coverage. Perintah coverage:check membaca hasil terakhir. Jalankan ulang test:coverage setelah mengubah kode.

## Isi dan hasil lokal

| Modul               | Tes | Perilaku                                                                   |
| ------------------- | --: | -------------------------------------------------------------------------- |
| src/User.js         |   9 | Membaca nama, email, usia dan menolak data tidak valid                     |
| src/ShoppingCart.js |  24 | Menambah, menggabungkan, menghapus, menghitung, dan mengosongkan keranjang |

Pada pengujian lokal Node.js 20, 33 tes lulus dengan cakupan statements, branches, functions, dan lines masing-masing 100%. Hasil ini hanya mencakup kedua modul dalam src. Setiap tes di tests/ mengikuti pola should ... when ... dan Arrange (siapkan data), Act (jalankan fungsi), Assert (periksa hasil). Prinsip FIRST diterapkan dengan tes cepat, mandiri, dapat diulang, dan memeriksa hasil secara otomatis. Tambahkan tes bersamaan dengan perubahan fitur.

Produk dengan nama sama dianggap barang yang sama dan memakai harga pertama. Jumlah harus berupa bilangan bulat positif. Diskon dan pajak ditulis dalam rentang 0–1. Untuk subtotal Rp60.000, diskon 20% dan pajak 10%, hasilnya Rp52.800 setelah pajak dihitung dari harga setelah diskon.

## Integrasi

File `.github/workflows/ci.yml` berjalan saat push ke main atau develop dan PR menuju main. CI memasang dependency dari lockfile, memeriksa kode dan format, lalu menguji cakupan. Setiap metrik wajib mencapai 80%. Laporan disimpan sebagai artifact coverage-report selama tujuh hari. Periksa tab Actions pada commit terbaru untuk status CI.

Lihat [analisis kasus tim](ANALISIS.md) untuk roadmap perbaikan tiga bulan.
