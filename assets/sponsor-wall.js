// Sponsor wall. Sponsors live in data/sponsors.json, one list per level.
// Each sponsor: { "name": "Business Name", "logo": "assets/sponsors/file.png", "url": "https://...",
//                 "category": "Bar and grill, Highlands", "blurb": "One short line about the business.",
//                 "instagram": "handle", "logo_bg": "#2251b8" }
// Only "name" is required. "instagram" adds website and @handle links under the card.
// "logo_bg" puts a colored tile behind a logo that is white on transparent.
(() => {
  const wall = document.getElementById("sponsor-wall");
  if (!wall) return;
  const rows = document.getElementById("sponsor-wall-rows");
  const src = new URL(wall.dataset.src, document.baseURI);
  const levels = [
    { key: "arm_patch", label: "2027 Sponsor" },
    { key: "dugout_banner", label: "2027 Sponsor" },
    { key: "supporter", label: "2027 Supporter" }
  ];
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[c]));
  const safeUrl = u => /^https?:\/\//i.test(u || "") ? u : "";

  const safeColor = c => /^#[0-9a-f]{3,8}$/i.test(c || "") ? c : "";
  const igHandle = h => String(h || "").replace(/^@/, "").replace(/[^A-Za-z0-9._]/g, "");

  const filled = l => sp => {
    const bg = safeColor(sp.logo_bg);
    const logo = sp.logo ? `<img src="${esc(new URL(sp.logo, new URL("../", src)).href)}" alt="${esc(sp.name)} logo" loading="lazy"${bg ? ` class="slot-logo-bg" style="background:${bg}"` : ""}>` : `<span class="slot-name">${esc(sp.name)}</span>`;
    const meta = sp.category ? `<span class="slot-cat">${esc(sp.category)}</span>` : "";
    const blurb = sp.blurb ? `<span class="slot-blurb">${esc(sp.blurb)}</span>` : "";
    const inner = `<span class="slot-top">${l.label}</span><span class="slot-mid">${logo}</span>${meta}${blurb}`;
    const url = safeUrl(sp.url);
    const ig = igHandle(sp.instagram);
    const links = ig ? `<span class="slot-links">${url ? `<a href="${esc(url)}" rel="noopener">${esc(new URL(url).hostname.replace(/^www\./, ""))}</a>` : ""}<a href="https://www.instagram.com/${ig}/" rel="noopener">@${ig}</a></span>` : "";
    return `<li class="slot is-filled">${url ? `<a href="${esc(url)}" rel="noopener">${inner}</a>` : inner}${links}</li>`;
  };

  fetch(src, { cache: "no-cache" }).then(r => { if (!r.ok) throw new Error(); return r.json(); }).then(data => {
    rows.innerHTML = levels.flatMap(level => {
      const list = Array.isArray(data[level.key]) ? data[level.key] : [];
      return list.filter(sp => sp && sp.name).map(filled(level));
    }).join("");
  }).catch(() => { /* Keep the sponsor links in the HTML if the file is unavailable. */ });
})();
