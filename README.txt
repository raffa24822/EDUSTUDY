EDUSTUDY — SOCIAL SHARE PREVIEW

Tujuan:
Menampilkan kartu gambar otomatis pada preview WhatsApp/Telegram/Discord untuk setiap link:
https://edustudy-two.vercel.app/share/SHARE_ID

Isi paket:
- index.html              : file website yang diberikan, dipertahankan tanpa perubahan fitur.
- api/share-preview.js    : HTML Open Graph dinamis untuk crawler sosial.
- api/share-image.js      : gambar PNG 1200x630 dinamis berdasarkan mapel, kelas, semester, ikon mapel, dan jumlah soal.
- vercel.json             : routing crawler ke metadata dinamis dan pengguna biasa ke SPA.
- package.json            : dependency generator gambar.

Cara pasang:
1. Ekstrak seluruh isi ZIP ke root project Vercel (jangan hanya upload index.html).
2. Pastikan package.json, vercel.json, folder api/, dan index.html berada di root yang sama.
3. Deploy ulang ke Vercel.
4. Firebase Realtime Database Rules harus mengizinkan pembacaan publik pada:
   edustudy/sharedExercises/$shareId
   Rules file yang sudah digunakan EDUSTUDY sebelumnya memiliki .read: true untuk sharedExercises.
5. Tes link /share/SHARE_ID menggunakan WhatsApp. Preview lama dapat tersimpan dalam cache; buat link baru untuk tes awal.

Catatan:
Kartu preview dihasilkan di server Vercel, karena crawler WhatsApp tidak menjalankan JavaScript halaman.
Tidak ada perubahan pada isi/fungsi index.html yang diunggah.
