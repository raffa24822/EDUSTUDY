EDUSTUDY — UPLOAD DIAGNOSTIC PATCH

Temuan dari screenshot:
- File yang dipilih hanya 231 KB, bukan video ratusan MB.
- Progress menunjukkan 0 KB / 231 KB, jadi proses transfer belum mulai sama sekali.
- Karena itu, ukuran file bukan penyebab pada screenshot tersebut. Masalah lebih mungkin pada koneksi ke Firebase Storage, bucket, Storage Rules, kuota/billing, atau konfigurasi project.

Perubahan kode:
- Storage diarahkan secara eksplisit ke bucket gs://edustudy-d18c4.firebasestorage.app.
- Upload tetap memakai Firebase resumable UploadTask.
- Progress menunjukkan bytes terkirim, kecepatan, estimasi waktu, dan status.
- Jika tidak ada byte terkirim selama 45 detik, upload dihentikan dan pesan diagnosis ditampilkan, bukan 0% tanpa batas.
- Error Firebase Storage dipetakan ke pesan yang lebih mudah dipahami.
- Animasi scroll ringan dari versi sebelumnya tetap dipertahankan.

Penting:
- Perubahan kode tidak dapat mempercepat bandwidth jaringan atau memperbaiki Rules/billing yang salah secara otomatis.
- Pastikan Firebase Console > Storage menampilkan bucket aktif pada project edustudy-d18c4.
- Terapkan Storage Rules 500 MB dari creator-about-storage.rules di tab Storage > Rules.
- Pastikan Creator login memakai UID yang diotorisasi.
- Setelah deploy, uji lagi file kecil. Jika gagal, pesan error/timeout sekarang memberi petunjuk yang lebih spesifik.
- JavaScript lolos pemeriksaan sintaks; belum diuji live pada project Firebase pengguna.
