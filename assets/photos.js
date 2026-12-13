// Team photos. List them in data/photos.json:
// [ { "src": "assets/photos/opening-day.jpg", "alt": "Bison dugout on opening day", "caption": "Opening day" } ]
// "caption" is optional. The photo section stays hidden until there is at least one photo.
(() => {
  const section = document.getElementById("photos");
  if (!section) return;
  const src = new URL(section.dataset.src, document.baseURI);
  const root = new URL("../", src);
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[c]));
  fetch(src, { cache: "no-cache" }).then(r => { if (!r.ok) throw new Error(); return r.json(); }).then(list => {
    const photos = (Array.isArray(list) ? list : []).filter(p => p && p.src);
    if (!photos.length) return;
    document.getElementById("photo-grid").innerHTML = photos.map(p => `
      <li><figure><img src="${esc(new URL(p.src, root).href)}" alt="${esc(p.alt)}" loading="lazy">${p.caption ? `<figcaption>${esc(p.caption)}</figcaption>` : ""}</figure></li>`).join("");
    section.hidden = false;
  }).catch(() => { /* no photos yet: section stays hidden */ });
})();
