const STORAGE_KEY = "urls";

export function getAllUrls() {
  return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
}

export function saveUrl(original, validity, shortcode) {
  let urls = getAllUrls();
  const code = shortcode || generateCode();
  if (urls.find((u) => u.shortcode === code)) {
    alert("Shortcode already exists!");
    return;
  }
  const expiry = Date.now() + (parseInt(validity) || 30) * 60 * 1000;
  urls.push({ original, shortcode: code, expiry, clicks: [] });
  localStorage.setItem(STORAGE_KEY, JSON.stringify(urls));
}

export function findUrl(code) {
  return getAllUrls().find((u) => u.shortcode === code);
}

export function logClick(code, referrer) {
  let urls = getAllUrls();
  urls = urls.map((u) =>
    u.shortcode === code
      ? {
          ...u,
          clicks: [...(u.clicks || []), { ts: Date.now(), ref: referrer, geo: "Unknown" }],
        }
      : u
  );
  localStorage.setItem(STORAGE_KEY, JSON.stringify(urls));
}

function generateCode() {
  return Math.random().toString(36).substring(2, 7);
}
