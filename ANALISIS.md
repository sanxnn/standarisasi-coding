# Latihan 3 — Integrasi kode pada tim 15 pengembang

## 1. Identifikasi masalah

Semua pengembang mengirim perubahan langsung ke main, belum ada CI/CD, cakupan pengujian 25%, dan bug ditemukan di produksi setiap minggu. Akar masalahnya adalah tim belum memiliki pemeriksaan wajib sebelum perubahan masuk ke main. Angka 25% menunjukkan banyak kode belum dijalankan oleh tes. Angka itu sendiri belum membuktikan penyebab setiap bug.

| Temuan                    | Risiko                                                         | Cara memeriksa                                                   |
| ------------------------- | -------------------------------------------------------------- | ---------------------------------------------------------------- |
| Push langsung ke main     | Perubahan satu orang dapat mengganggu 14 rekan lainnya.        | Telusuri perubahan yang menyebabkan main gagal.                  |
| Peninjauan dapat dilewati | Kesalahan aturan bisnis luput dari pemeriksaan rekan.          | Hitung perubahan tanpa persetujuan.                              |
| Belum ada CI/CD           | Hasil tes lokal bisa berbeda dari hasil setelah integrasi.     | Jalankan tes pada instalasi bersih.                              |
| Cakupan 25%               | Perubahan dapat merusak fungsi lama tanpa diketahui.           | Cocokkan laporan cakupan dengan modul yang sering bermasalah.    |
| Bug mingguan              | Tim berulang kali mengalihkan waktu pengembangan ke perbaikan. | Catat insiden, penyebab, dan tes regresi untuk setiap perbaikan. |

## 2. Standar yang diterapkan pertama

Lindungi main dan wajibkan pull request (PR) dengan satu persetujuan rekan. Ketentuan ini langsung membatasi perubahan tanpa pemeriksaan sambil tim membangun CI. Gunakan cabang singkat dan PR kecil. Reviewer memeriksa tujuan, kasus batas, hasil tes, dan dampak terhadap pengguna. Tunjuk reviewer bergilir agar antrean 15 pengembang tetap terkendali.

Berikutnya, wajibkan lint dan tes otomatis sebelum merge. Untuk setiap bug, buat tes yang mereproduksi masalah, perbaiki kode, lalu pastikan tes lulus. Contohnya, jika barang yang sama tercatat dua kali, uji bahwa keranjang hanya memiliki satu baris dengan jumlah yang benar. Tim perlu menguji perilaku yang benar-benar digunakan pelanggan.

## 3. Roadmap tiga bulan

| Periode              | Penanggung jawab dan kegiatan                                                                                                                                                     | Bukti selesai                                                                                      |
| -------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| Bulan 1, minggu 1–2  | Lead mengaktifkan proteksi main, PR, satu reviewer, dan Conventional Commits. Tim mendata insiden empat minggu terakhir.                                                          | Push biasa ke main diblokir. Tim memiliki daftar insiden dan kondisi awal.                         |
| Bulan 1, minggu 3–4  | Pengelola CI menjalankan instalasi bersih, lint, format, tes, dan laporan coverage untuk setiap PR.                                                                               | PR dengan tes gagal tidak dapat digabungkan. Target cakupan baris 30%.                             |
| Bulan 2, minggu 5–8  | Pemilik modul menambah tes untuk lima modul paling berisiko dan mewajibkan tes fitur baru. Reviewer memakai checklist.                                                            | Cakupan baris 40% pada minggu 6 dan 50% pada minggu 8.                                             |
| Bulan 3, minggu 9–12 | Tim menaikkan batas minimum CI menjadi 60% lalu 70%. Pengelola rilis mengotomatiskan deployment ke staging setelah CI lulus, menguji alur utama, dan mendokumentasikan pemulihan. | Staging hanya menerima versi yang lulus. Tim mengevaluasi insiden dan waktu review pada minggu 12. |

Batas dinaikkan bertahap agar pengembangan tetap berjalan. Target 70% berlaku untuk perbaikan proyek lama dalam kasus ini. Proyek praktikum baru memakai batas 80% sejak awal.

## 4. Metrik keberhasilan

| Indikator                   | Kondisi awal                                    | Target akhir bulan 3                                | Sumber                              |
| --------------------------- | ----------------------------------------------- | --------------------------------------------------- | ----------------------------------- |
| Cakupan baris               | 25% sebagai acuan awal, konfirmasi jenis metrik | ≥70%                                                | Laporan CI                          |
| Bug produksi per minggu     | Terjadi setiap minggu, jumlah belum diketahui   | Rata-rata ≤1 per minggu dan turun dari kondisi awal | Catatan insiden 4 minggu            |
| Waktu sampai review pertama | Belum diukur                                    | Median <4 jam kerja                                 | Waktu PR siap hingga ulasan pertama |
| Waktu penggabungan          | Belum diukur                                    | Median <1 hari kerja                                | Waktu PR siap hingga merge          |
| Kegagalan main per bulan    | Belum diukur                                    | 0                                                   | Riwayat CI di main                  |

Setiap Jumat, lead membandingkan hasil dengan minggu sebelumnya. Jika cakupan naik tetapi bug tetap tinggi, tim memeriksa kualitas assertion, menambah tes integrasi pada alur yang gagal, dan memprioritaskan insiden berdampak besar.
