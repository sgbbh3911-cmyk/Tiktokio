const { Readable } = require("stream");
const { validUrl, resolve } = require("./_lib");

module.exports = async (req, res) => {
  const url = String(req.query.url || "").trim();
  if (!validUrl(url)) return res.status(400).send("Link tidak valid");
  try {
    const d = await resolve(url);
    const up = await fetch(d.video, { headers: { "User-Agent": "Mozilla/5.0" } });
    if (!up.ok || !up.body) throw new Error("upstream");
    res.setHeader("Content-Type", "video/mp4");
    res.setHeader("Content-Disposition", `attachment; filename="tiktok-${d.id}.mp4"`);
    Readable.fromWeb(up.body).pipe(res);
  } catch {
    res.status(422).send("Gagal mengunduh video");
  }
};
