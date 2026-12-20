// Sponsor wall. Sponsors live in data/sponsors.json, one list per level.
// Each sponsor: { "name": "Business Name", "logo": "assets/sponsors/file.png", "url": "https://...",
//                 "category": "Bar and grill, Highlands", "blurb": "One short line about the business.",
//                 "instagram": "handle", "logo_bg": "#2251b8", "logo_large": true }
// Only "name" is required. "instagram" adds website and @handle links under the card.
// "logo_bg" puts a colored tile behind a logo that is white on transparent.
// The full name shows under the logo; "show_name": false hides it when the logo or category already says it.
// "logo_large" shows a supporter logo bigger, for round crests that are hard to read small. Empty spots fill in as "Open" up to the counts below.
(() => {
  const wall = document.getElementById("sponsor-wall");
  if (!wall) return;
  const rows = document.getElementById("sponsor-wall-rows");
  const src = new URL(wall.dataset.src, document.baseURI);
  const levels = [
    { key: "arm_patch", name: "Arm patch", label: "2027 Sponsor", price: "$1,000", size: "lg", open: 1, blank: "Your logo here" },
    { key: "dugout_banner", name: "Dugout banner", label: "2027 Sponsor", price: "$350", size: "md", open: 2, blank: "Your logo here" },
    { key: "supporter", name: "Supporters", label: "2027 Supporter", price: "$100", size: "sm", open: 4, blank: "Your name here" }
  ];
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[c]));
  const safeUrl = u => /^https?:\/\//i.test(u || "") ? u : "";

  const safeColor = c => /^#[0-9a-f]{3,8}$/i.test(c || "") ? c : "";
  const igHandle = h => String(h || "").replace(/^@/, "").replace(/[^A-Za-z0-9._]/g, "");

  const filled = l => sp => {
    const bg = safeColor(sp.logo_bg);
    const logo = sp.logo ? `<img src="${esc(new URL(sp.logo, new URL("../", src)).href)}" alt="${esc(sp.name)} logo" loading="lazy"${bg ? ` class="slot-logo-bg" style="background:${bg}"` : sp.logo_large ? ` class="slot-logo-lg"` : ""}>` : `<span class="slot-name">${esc(sp.name)}</span>`;
    const name = sp.show_name === false ? "" : `<span class="slot-fullname">${esc(sp.name)}</span>`;
    const meta = sp.category ? `<span class="slot-cat">${esc(sp.category)}</span>` : "";
    const blurb = sp.blurb ? `<span class="slot-blurb">${esc(sp.blurb)}</span>` : "";
    const inner = `<span class="slot-top">${l.label}</span><span class="slot-mid">${logo}</span>${sp.logo ? name : ""}${meta}${blurb}`;
    const url = safeUrl(sp.url);
    const ig = igHandle(sp.instagram);
    const links = ig ? `<span class="slot-links">${url ? `<a href="${esc(url)}" rel="noopener">${esc(new URL(url).hostname.replace(/^www\./, ""))}</a>` : ""}<a href="https://www.instagram.com/${ig}/" rel="noopener">@${ig}</a></span>` : "";
    return `<li class="slot is-filled">${url ? `<a href="${esc(url)}" rel="noopener">${inner}</a>` : inner}${links}</li>`;
  };
  const open = text => `<li class="slot"><span class="slot-top">Open</span><span class="slot-mid">${text}</span></li>`;

  fetch(src, { cache: "no-cache" }).then(r => { if (!r.ok) throw new Error(); return r.json(); }).then(data => {
    let total = 0;
    rows.innerHTML = levels.map(l => {
      const list = (Array.isArray(data[l.key]) ? data[l.key] : []).filter(sp => sp && sp.name);
      total += list.length;
      const blanks = Math.max(l.open - list.length, list.length ? 0 : 1);
      return `<div class="wall-row"><p class="wall-tier">${l.name} <span>${l.price}</span></p><ul class="slots slots-${l.size}">${list.map(filled(l)).join("")}${open(l.blank).repeat(blanks)}</ul></div>`;
    }).join("");
    if (total) {
      wall.querySelector(".wall-title").textContent = "Thank you.";
      wall.querySelector(".sub").textContent = "The Denver businesses backing the Bison in 2027. Open spots are still available.";
    }
  }).catch(() => { /* keep the static open spots already in the page */ });
})();
