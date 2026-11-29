EDUSTUDY CREATOR PORTFOLIO — PERFORMANCE + BACKGROUND PATCH

- Animasi dipangkas menjadi satu liquid wave tipis yang ringan.
- Efek scroll reveal, empat layer wave, drop-shadow filter berat, dan blur glass berlebihan dihilangkan/dikurangi.
- Video background diposisikan sebagai layer hero utama dengan z-index yang jelas, muted, autoplay, playsinline, preload, dan play attempt setelah video siap.
- Overlay gelap default dikurangi agar foto/video tetap terlihat.
- Upload background foto atau video sekarang langsung memperbarui field terkait di Firebase Realtime Database pada published/media/background atau published/media/video. Dengan demikian, halaman About Creator publik mengambil background baru tanpa menunggu Publish Changes.
- Item konten lain (skills, project, gallery, dan teks) tetap mengikuti mekanisme draft/publish.
- Pemeriksaan sintaks JavaScript Node.js --check lulus.

Catatan: Autoplay video tetap tunduk pada dukungan codec dan kebijakan browser. Gunakan MP4 H.264 atau WEBM, ukuran maksimal 100 MB. Firebase Storage dan Realtime Database Rules harus sudah aktif.
