const { validUrl, resolve } = require("./_lib");

module.exports = async (req, res) => {
  const url = String(req.query.url || "").trim();
  if (!validUrl(url)) {
    return res.status(400).json({ error: "Masukkan link TikTok yang valid, contoh: https://vt.tiktok.com/xxxx" });
  }
  try {
    const d = await resolve(url);
    res.setHeader("Cache-Control", "no-store");
    res.json({ title: d.title, author: d.author, thumbnail: d.thumbnail });
  } catch {
    res.status(422).json({ error: "Video tidak bisa diambil. Pastikan video publik dan link benar." });
  }
};
