
const APP_URL = 'https://edustudy-two.vercel.app';
const DB_URL = 'https://edustudy-d18c4-default-rtdb.asia-southeast1.firebasedatabase.app';

const esc = (value = '') => String(value).replace(/[&<>"']/g, char => ({
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;'
}[char]));

module.exports = async (req, res) => {
  const id = String(req.query.id || '').replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 100);

  if (!id) {
    res.status(400).send('Invalid share ID');
    return;
  }

  try {
    const response = await fetch(
      `${DB_URL}/edustudy/sharedExercises/${encodeURIComponent(id)}.json`
    );

    if (!response.ok) throw new Error(`Firebase returned ${response.status}`);

    const exercise = await response.json();

    if (!exercise || exercise.active === false) {
      res.status(404).send('Latihan tidak ditemukan atau sudah dinonaktifkan.');
      return;
    }

    const title = String(exercise.title || `Latihan ${exercise.subjectName || 'EDUSTUDY'}`);
    const subject = String(exercise.subjectName || 'Mata Pelajaran');
    const grade = String(exercise.classAccess || '-');
    const semester = String(exercise.semester || '-');
    const questionCount = Number(exercise.questionCount) || 0;

    const description = `Latihan ${subject} · Kelas ${grade} · Semester ${semester}. ${questionCount} soal. Buka melalui platform belajar resmi EDUSTUDY.`;

    const target = `${APP_URL}/?latihan=${encodeURIComponent(id)}`;
    const canonicalUrl = `${APP_URL}/share/${encodeURIComponent(id)}`;

    const html = `<!doctype html>
<html lang="id">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)} | EDUSTUDY</title>
<meta name="description" content="${esc(description)}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="EDUSTUDY">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${esc(canonicalUrl)}">
<meta name="twitter:card" content="summary">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(description)}">
<meta http-equiv="refresh" content="1;url=${esc(target)}">
<style>
*{box-sizing:border-box}
body{margin:0;min-height:100vh;display:grid;place-items:center;padding:20px;background:#f3f6fc;color:#14213d;font:16px system-ui}
.card{width:min(100%,480px);padding:30px;border:1px solid #dce6f5;border-radius:22px;background:white;text-align:center;box-shadow:0 16px 44px rgba(23,49,91,.10)}
.brand{font-weight:900;letter-spacing:.12em;color:#2563eb}
h1{font-size:24px;line-height:1.25;margin:20px 0 10px}
p{color:#53627a;line-height:1.6}
a{display:inline-block;margin-top:14px;padding:12px 20px;border-radius:12px;background:#2563eb;color:white;text-decoration:none;font-weight:800}
</style>
</head>
<body>
<main class="card">
<div class="brand">EDUSTUDY</div>
<h1>${esc(title)}</h1>
<p>${esc(description)}</p>
<p>Anda akan diarahkan ke halaman latihan. Silakan masuk menggunakan akun siswa untuk mengerjakan soal.</p>
<a href="${esc(target)}">Buka Latihan</a>
</main>
<script>
setTimeout(() => location.replace(${JSON.stringify(target)}), 900);
</script>
</body>
</html>`;

    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate');
    res.status(200).send(html);

  } catch (error) {
    console.error('EDUSTUDY exercise share preview:', error);
    res.status(503).send('Preview latihan sedang tidak tersedia. Silakan coba lagi beberapa saat.');
  }
};
