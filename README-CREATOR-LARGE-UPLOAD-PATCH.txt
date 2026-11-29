EDUSTUDY — LARGE VIDEO UPLOAD + LIGHT SCROLL MOTION PATCH

Perubahan:
- Batas file di frontend dinaikkan dari 100 MB menjadi 500 MB.
- Firebase Storage Rules pada file creator-about-storage.rules juga dinaikkan menjadi 500 MB. Terapkan rules ini di Firebase Console > Storage > Rules, dengan menggabungkan rules fitur lama (jangan menghapus aturan folder lain).
- Upload memakai Firebase Storage UploadTask.put(file), yaitu resumable upload. Progress menampilkan persen, bytes terkirim, kecepatan perkiraan, dan estimasi waktu.
- Error Firebase Storage ditampilkan dengan pesan yang lebih mudah dipahami.
- Memperbaiki path update background publik: media.video sekarang ditulis ke published/media/video (bukan key literal "media.video").
- Animasi gulir memakai IntersectionObserver dan transisi opacity/translate 0.32 detik; elemen muncul saat masuk viewport dan memudar saat keluar. Tidak memakai loop scroll berat. Respect prefers-reduced-motion.

Penting tentang kecepatan:
- Kode tidak dapat mempercepat bandwidth internet atau batas throughput Firebase. Upload resumable membantu transfer besar lebih stabil dan dapat melanjutkan sesi saat jaringan terganggu, tetapi bukan jaminan lebih cepat.
- Untuk hasil tercepat, kompres MP4 ke H.264, resolusi 1080p atau 720p, bitrate 4–8 Mbps (1080p) atau 2.5–5 Mbps (720p), audio AAC. Hindari upload file mentah dengan bitrate sangat tinggi.
- Batas 500 MB adalah batas konfigurasi aplikasi/rules, bukan jaminan Firebase project atau paket akun mengizinkan semua upload. Jika bucket/plan memiliki limit atau billing requirement, Firebase tetap dapat menolak.
- JavaScript lolos pemeriksaan sintaks. Belum diuji end-to-end pada project Firebase live.
