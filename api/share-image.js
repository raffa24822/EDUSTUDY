const React = require("react");
const { ImageResponse } = require("@vercel/og");
const h = React.createElement;
const DB_URL = process.env.FIREBASE_DATABASE_URL ||
  "https://edustudy-d18c4-default-rtdb.asia-southeast1.firebasedatabase.app";

module.exports = async function handler(req, res) {
  const id = String(req.query.id || "").trim();
  if (!id || id.length > 180 || !/^[A-Za-z0-9_-]+$/.test(id)) {
    res.status(400).send("Invalid exercise link.");
    return;
  }
  try {
    const response = await fetch(`${DB_URL}/edustudy/sharedExercises/${encodeURIComponent(id)}.json`);
    if (!response.ok) throw new Error(`Firebase returned ${response.status}`);
    const item = await response.json();
    if (!item || item.active === false) {
      res.status(404).send("Latihan tidak ditemukan.");
      return;
    }

    const classNumber = ({ X: "10", XI: "11", XII: "12" })[String(item.classAccess || "").toUpperCase()] ||
      String(item.classAccess || "-");
    const subject = String(item.subjectName || "Latihan Soal").slice(0, 54);
    const title = String(item.title || `Latihan ${subject}`).slice(0, 72);
    const description = String(item.description || "Latihan interaktif EDUSTUDY.").slice(0, 120);
    const icon = String(item.subjectIcon || "📚").slice(0, 8);

    const image = new ImageResponse(
      h("div", {
        style: {
          width: "1200px", height: "630px", display: "flex", position: "relative",
          overflow: "hidden", color: "#14213d",
          background: "linear-gradient(135deg,#edf4ff 0%,#dce9ff 48%,#f7faff 100%)",
          fontFamily: "Arial, sans-serif", padding: "58px"
        }
      },
        h("div", { style: { position: "absolute", right: "-90px", top: "-130px", width: "520px", height: "520px", borderRadius: "260px", background: "rgba(75,126,235,.13)", display: "flex" } }),
        h("div", { style: { position: "absolute", right: "120px", bottom: "-230px", width: "500px", height: "500px", borderRadius: "250px", background: "rgba(37,99,235,.09)", display: "flex" } }),
        h("div", { style: { display: "flex", flexDirection: "column", justifyContent: "space-between", width: "100%", position: "relative" } },
          h("div", { style: { display: "flex", alignItems: "center", gap: "16px" } },
            h("div", { style: { width: "58px", height: "58px", borderRadius: "18px", background: "#245be8", color: "white", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "30px", fontWeight: 800 } }, "E"),
            h("div", { style: { display: "flex", flexDirection: "column" } },
              h("div", { style: { fontSize: "27px", fontWeight: 800, letterSpacing: "2px" } }, "EDUSTUDY"),
              h("div", { style: { fontSize: "15px", color: "#52627e", letterSpacing: "3px" } }, "PLATFORM BELAJAR INTERAKTIF")
            )
          ),
          h("div", { style: { display: "flex", alignItems: "center", gap: "34px" } },
            h("div", { style: { width: "190px", height: "190px", borderRadius: "38px", background: "rgba(255,255,255,.86)", border: "2px solid rgba(83,130,225,.22)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "104px", boxShadow: "0 20px 55px rgba(44,78,140,.12)" } }, icon),
            h("div", { style: { display: "flex", flexDirection: "column", flex: 1, minWidth: 0 } },
              h("div", { style: { fontSize: "18px", color: "#3566d8", fontWeight: 800, letterSpacing: "3px", marginBottom: "12px" } }, "LATIHAN SOAL"),
              h("div", { style: { fontSize: title.length > 48 ? "37px" : "45px", fontWeight: 800, lineHeight: 1.18, marginBottom: "14px" } }, title),
              h("div", { style: { fontSize: "21px", color: "#53627b", lineHeight: 1.35 } }, description)
            )
          ),
          h("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", borderTop: "2px solid rgba(53,91,160,.16)", paddingTop: "22px" } },
            h("div", { style: { display: "flex", gap: "12px" } },
              h("div", { style: { padding: "12px 20px", borderRadius: "14px", background: "#245be8", color: "white", fontSize: "20px", fontWeight: 800 } }, `KELAS ${classNumber}`),
              h("div", { style: { padding: "12px 20px", borderRadius: "14px", background: "white", color: "#245be8", fontSize: "20px", fontWeight: 800, border: "1px solid #c8d8ff" } }, `SEMESTER ${item.semester || "-"}`)
            ),
            h("div", { style: { fontSize: "18px", color: "#53627b", fontWeight: 700 } }, `${Number(item.questionCount) || 0} SOAL  ·  EDUSTUDY`)
          )
        )
      ),
      { width: 1200, height: 630 }
    );
    res.setHeader("Cache-Control", "public, s-maxage=60, stale-while-revalidate=300");
    res.setHeader("Content-Type", "image/png");
    res.status(200).send(Buffer.from(await image.arrayBuffer()));
  } catch (error) {
    console.error("EDUSTUDY share image error:", error);
    res.status(502).send("Gagal membuat gambar pratinjau.");
  }
};
