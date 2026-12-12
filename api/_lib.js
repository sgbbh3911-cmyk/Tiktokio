const HOST = /^(www\.|m\.|vt\.|vm\.)?tiktok\.com$/;

function validUrl(url) {
  try {
    const u = new URL(url);
    return ["http:", "https:"].includes(u.protocol) && HOST.test(u.hostname);
  } catch {
    return false;
  }
}

async function resolve(url) {
  const r = await fetch("https://www.tikwm.com/api/?hd=1&url=" + encodeURIComponent(url), {
    headers: { "User-Agent": "Mozilla/5.0" },
  });
  const j = await r.json();
  if (j.code !== 0 || !j.data) throw new Error(j.msg || "Video tidak ditemukan");
  const abs = (u) => (u && u.startsWith("/") ? "https://www.tikwm.com" + u : u);
  const d = j.data;
  return {
    id: d.id,
    title: d.title || "",
    author: d.author?.nickname || "",
    thumbnail: abs(d.cover),
    video: abs(d.hdplay || d.play),
  };
}

module.exports = { validUrl, resolve };
