const APP_URL = 'https://edustudy-two.vercel.app';
const DB_URL = 'https://edustudy-d18c4-default-rtdb.asia-southeast1.firebasedatabase.app';
const esc = (s='') => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function imageFor(name='') {
  const n=String(name).toLowerCase();
  const map=[['matematika','matematika'],['mathematics','matematika'],['bahasa indonesia','bahasa-indonesia'],['indonesia','bahasa-indonesia'],['bahasa inggris','bahasa-inggris'],['english','bahasa-inggris'],['sejarah','sejarah'],['history','sejarah'],['pancasila','pancasila'],['agama','agama'],['pjok','pjok'],['olahraga','pjok'],['seni','seni'],['coding','coding'],['informatika','coding'],['ipas','ipas'],['tkj','tkj']];
  const hit=map.find(([key])=>n.includes(key));
  return `${APP_URL}/share-images/${hit?hit[1]:'edustudy'}.png`;
}
module.exports = async (req,res) => {
  const id=String(req.query.id||'').replace(/[^a-zA-Z0-9_-]/g,'').slice(0,100);
  if(!id){res.status(400).send('Invalid share ID');return;}
  try {
    const response=await fetch(`${DB_URL}/edustudy/sharedExercises/${encodeURIComponent(id)}.json`);
    if(!response.ok) throw new Error(`Firebase returned ${response.status}`);
    const m=await response.json();
    if(!m || m.active===false){res.status(404).send('Latihan tidak ditemukan atau sudah dinonaktifkan.');return;}
    const title=String(m.title||`Latihan ${m.subjectName||'EDUSTUDY'}`);
    const subject=String(m.subjectName||'Mata Pelajaran');
    const grade=String(m.classAccess||'-');
    const semester=String(m.semester||'-');
    const desc=`Latihan ${subject} · Kelas ${grade} · Semester ${semester}. ${Number(m.questionCount)||0} soal. Buka melalui platform belajar resmi EDUSTUDY.`;
    const target=`${APP_URL}/?latihan=${encodeURIComponent(id)}`;
    const image=imageFor(subject);
    const html=`<!doctype html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(title)} | EDUSTUDY</title><meta name="description" content="${esc(desc)}"><meta property="og:type" content="website"><meta property="og:site_name" content="EDUSTUDY"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:url" content="${APP_URL}/share/${encodeURIComponent(id)}"><meta property="og:image" content="${image}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(title)}"><meta name="twitter:description" content="${esc(desc)}"><meta name="twitter:image" content="${image}"><meta http-equiv="refresh" content="1;url=${target}"><style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#f3f6fc;color:#14213d;font:16px system-ui}.card{max-width:460px;margin:24px;padding:32px;border:1px solid #dce6f5;border-radius:24px;background:white;text-align:center;box-shadow:0 18px 50px #17315b18}.brand{font-weight:900;letter-spacing:.1em;color:#2563eb}a{display:inline-block;margin-top:18px;padding:12px 20px;border-radius:12px;background:#2563eb;color:white;text-decoration:none;font-weight:800}</style></head><body><main class="card"><div class="brand">EDUSTUDY</div><h1>${esc(title)}</h1><p>${esc(desc)}</p><p>Anda akan diarahkan ke halaman latihan EDUSTUDY.</p><a href="${target}">Buka Latihan</a></main><script>setTimeout(()=>location.replace(${JSON.stringify(target)}),900)</script></body></html>`;
    res.setHeader('Content-Type','text/html; charset=utf-8');
    res.setHeader('Cache-Control','public, s-maxage=60, stale-while-revalidate=300');
    res.status(200).send(html);
  } catch(e) {
    console.error('OG share preview:',e);
    res.status(503).send('Preview latihan sedang tidak tersedia. Silakan buka link EDUSTUDY beberapa saat lagi.');
  }
};
