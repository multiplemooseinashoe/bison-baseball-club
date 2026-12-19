// Sponsor wall, set like the ads in a printed program. Sponsors live in data/sponsors.json, one list per level.
// Each sponsor: { "name": "Business Name", "logo": "assets/sponsors/file.png", "url": "https://...",
//                 "category": "Bar and grill, Highlands", "blurb": "One short line about the business.",
//                 "instagram": "handle", "logo_bg": "#2251b8" }
// Only "name" is required. "instagram" adds website and @handle links under the ad.
// "logo_bg" puts a colored tile behind a logo that is white on transparent.
// Ads are sized by level: the arm patch runs full width, banners half, supporters small.
// "spots" is how many of each level we sell (null means no limit). The "This space available" ad
// lists every level that still has room. Change the numbers here if that changes.
(() => {
  const wall = document.getElementById("sponsor-wall");
  if (!wall) return;
  const rows = document.getElementById("sponsor-wall-rows");
  const src = new URL(wall.dataset.src, document.baseURI);
  const sponsorLink = wall.dataset.sponsorLink || "";
  const levels = [
    { key: "arm_patch", tier: "Arm patch sponsor", size: "patch", name: "Arm patch", price: "$1,000", spots: 1 },
    { key: "dugout_banner", tier: "Sponsor", size: "banner", name: "Sponsor", price: "$350", spots: null },
    { key: "supporter", tier: "Supporter", size: "supporter", name: "Supporter", price: "$100", spots: null }
  ];
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[c]));
  const safeUrl = u => /^https?:\/\//i.test(u || "") ? u : "";
  const safeColor = c => /^#[0-9a-f]{3,8}$/i.test(c || "") ? c : "";
  const igHandle = h => String(h || "").replace(/^@/, "").replace(/[^A-Za-z0-9._]/g, "");

  const ad = level => sp => {
    const bg = safeColor(sp.logo_bg);
    const logo = sp.logo ? `<span class="ad-logo"><img src="${esc(new URL(sp.logo, new URL("../", src)).href)}" alt="${esc(sp.name)} logo" loading="lazy"${bg ? ` class="logo-bg" style="background:${bg}"` : ""}></span>` : "";
    const meta = sp.category ? `<span class="ad-cat">${esc(sp.category)}</span>` : "";
    const blurb = sp.blurb ? `<span class="ad-blurb">${esc(sp.blurb)}</span>` : "";
    const inner = `<span class="ad-tier">${level.tier}</span>${logo}<span class="ad-name">${esc(sp.name)}</span>${meta}${blurb}`;
    const url = safeUrl(sp.url);
    const ig = igHandle(sp.instagram);
    const links = ig ? `<span class="ad-links">${url ? `<a href="${esc(url)}" rel="noopener">${esc(new URL(url).hostname.replace(/^www\./, ""))}</a>` : ""}<a href="https://www.instagram.com/${ig}/" rel="noopener">@${ig}</a></span>` : "";
    return `<article class="ad ad-${level.size}">${url ? `<a class="ad-body" href="${esc(url)}" rel="noopener">${inner}</a>` : `<div class="ad-body">${inner}</div>`}${links}</article>`;
  };

  const houseAd = open => {
    const list = open.map(l => `<li><span>${l.name}${l.left ? ` <em>(${l.left} left)</em>` : ""}</span><span class="dots" aria-hidden="true"></span><span>${l.price}</span></li>`).join("");
    const cta = sponsorLink ? `<a class="ad-cta" href="${esc(sponsorLink)}">Sponsor the Bison</a>` : `<a class="ad-cta" href="#signup">Claim a spot</a>`;
    return `<article class="ad ad-house"><div class="ad-body"><span class="ad-tier">This space available</span><span class="ad-name">Your business here</span><ul class="ad-rates">${list}</ul>${cta}</div></article>`;
  };

  fetch(src, { cache: "no-cache" }).then(r => { if (!r.ok) throw new Error(); return r.json(); }).then(data => {
    const open = [];
    const ads = levels.flatMap(level => {
      const list = (Array.isArray(data[level.key]) ? data[level.key] : []).filter(sp => sp && sp.name);
      if (level.spots === null) open.push({ ...level, left: 0 });
      else if (list.length < level.spots) open.push({ ...level, left: level.spots > 1 ? level.spots - list.length : 0 });
      return list.map(ad(level));
    });
    rows.innerHTML = ads.join("") + houseAd(open);
    wall.dispatchEvent(new CustomEvent("sponsors-ready", { detail: open.map(level => level.size) }));
  }).catch(() => { /* Keep the sponsor ads already in the HTML if the file is unavailable. */ });
})();
