const DB_URL = process.env.FIREBASE_DATABASE_URL ||
  "https://edustudy-d18c4-default-rtdb.asia-southeast1.firebasedatabase.app";

function escapeHtml(value = "") {
  return String(value).replace(/[&<>"']/g, ch => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[ch]));
}

module.exports = async function handler(req, res) {
  const id = String(req.query.id || "").trim();
  if (!id || id.length > 180 || !/^[A-Za-z0-9_-]+$/.test(id)) {
    res.status(400).send("Invalid exercise link.");
    return;
  }

  try {
    const endpoint = `${DB_URL}/edustudy/sharedExercises/${encodeURIComponent(id)}.json`;
    const response = await fetch(endpoint, { headers: { "Accept": "application/json" } });
    if (!response.ok) throw new Error(`Firebase returned ${response.status}`);
    const item = await response.json();

    if (!item || item.active === false) {
      res.status(404).send("Latihan tidak ditemukan atau sudah tidak aktif.");
      return;
    }

    const title = item.title || `Latihan ${item.subjectName || "EDUSTUDY"}`;
    const subject = item.subjectName || "Latihan Soal";
    const description = item.description ||
      `Latihan ${subject} untuk Kelas ${item.classAccess || "-"} Semester ${item.semester || "-"}. Buka melalui EDUSTUDY.`;
    const classNumber = ({ X: "10", XI: "11", XII: "12" })[String(item.classAccess || "").toUpperCase()] ||
      String(item.classAccess || "-");
    const detail = `KELAS ${classNumber}  •  SEMESTER ${item.semester || "-"}`;
    const pageUrl = `https://edustudy-two.vercel.app/share/${encodeURIComponent(id)}`;
    const imageUrl = `https://edustudy-two.vercel.app/api/share-image?id=${encodeURIComponent(id)}`;

    res.setHeader("Content-Type", "text/html; charset=utf-8");
    res.setHeader("Cache-Control", "public, s-maxage=60, stale-while-revalidate=300");
    res.status(200).send(`<!doctype html>
<html lang="id"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(title)} | EDUSTUDY</title>
<meta name="description" content="${escapeHtml(description)}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="EDUSTUDY">
<meta property="og:title" content="${escapeHtml(title)}">
<meta property="og:description" content="${escapeHtml(description)}">
<meta property="og:url" content="${escapeHtml(pageUrl)}">
<meta property="og:image" content="${escapeHtml(imageUrl)}">
<meta property="og:image:secure_url" content="${escapeHtml(imageUrl)}">
<meta property="og:image:type" content="image/png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${escapeHtml(title)}">
<meta name="twitter:description" content="${escapeHtml(description)}">
<meta name="twitter:image" content="${escapeHtml(imageUrl)}">
<meta http-equiv="refresh" content="0;url=${escapeHtml(pageUrl)}">
</head><body><p>Membuka latihan EDUSTUDY… <a href="${escapeHtml(pageUrl)}">Buka latihan</a></p>
<script>location.replace(${JSON.stringify(pageUrl)});</script>
</body></html>`);
  } catch (error) {
    console.error("EDUSTUDY social preview error:", error);
    res.status(502).send("Pratinjau latihan sementara tidak tersedia.");
  }
};
