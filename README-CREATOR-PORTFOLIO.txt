EDUSTUDY — CREATOR PORTFOLIO REDESIGN

FILE UTAMA
EDUSTUDY-CREATOR-PORTFOLIO-REDESIGN.html

YANG DITAMBAHKAN
- Portfolio About Creator multi-section: Hero, About Me, Skills & Interests, Projects, Journey & Achievements, Gallery, Connect With Me, Footer.
- Tampilan monochrome luxury cinematic liquid glass.
- 4 lapisan liquid wave animated dengan pengaturan speed, amplitude, opacity, glow, thickness, color, dan enable/disable.
- Animasi reveal saat scroll, hover cards, lightbox galeri, dan transisi ringan.
- Creator Dashboard dengan editor Hero, Profile, About, Skills, Projects, Journey, Gallery, Social, Media, Wave, Theme, Typography, Layout, Mobile, Desktop, Preview, Draft, Publish.
- Upload foto profil, foto/video background, thumbnail, gambar proyek, dan item galeri langsung dari perangkat ke Firebase Storage.
- Pengaturan posisi/zoom foto profil, visibilitas dan urutan section.
- Live preview smartphone, tablet, dan laptop/desktop.
- Akses publik About Creator tetap melalui menu profil EDUSTUDY.
- Creator login memakai Firebase Authentication dan UID Creator yang telah diberikan; tidak menanam password ke HTML.

AKSES CREATOR
- Buka URL website dengan hash #creator-access, atau gunakan shortcut Alt+Shift+C pada laptop/desktop.
- Login memakai email dan password akun Firebase yang UID-nya sudah diotorisasi.
- UID Creator: jCj8QLD9VYfAWkiZ9KloWmlsZUS2
- Akses publik About Creator: #about-creator

PENTING SEBELUM DEPLOY
1. Gunakan HTML utama sebagai pengganti file website sebelumnya dan deploy ke hosting.
2. Pastikan Realtime Database Rules gabungan yang sudah disiapkan diterapkan:
   EDUSTUDY-REALTIME-DATABASE-RULES-COMBINED.json
   Jangan menimpa aturan lain yang tidak ada di file tersebut jika Rules project sudah berubah sejak terakhir diperiksa.
3. Terapkan aturan Firebase Storage untuk folder creator-media:
   creator-about-storage.rules
   Gabungkan dengan rules Storage lama, jangan hapus aturan untuk file fitur EDUSTUDY lain.
4. Pastikan Firebase Storage sudah diaktifkan pada project yang sama dan Firebase SDK compat Storage sudah dimuat.
5. Login Creator memerlukan akun Firebase Authentication dengan UID tepat seperti di atas. HTML tidak membuat akun admin secara otomatis.
6. Setelah deploy, tes login Creator, upload satu gambar, Save Draft, Publish Changes, lalu buka halaman About Creator dari browser/perangkat lain.

CATATAN PENGUJIAN
- Inline JavaScript telah diperiksa dengan Node.js --check dan lolos pemeriksaan sintaks.
- Ini bukan pengujian end-to-end pada project Firebase live. Upload dan sinkronisasi cloud tetap perlu diuji setelah Rules Storage/Realtime Database dipasang dan website di-deploy.
- Untuk upload, gunakan JPG/PNG/WEBP atau MP4/WEBM maksimal 100 MB.
