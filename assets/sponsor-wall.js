// Sponsor wall. Sponsors live in data/sponsors.json, one list per level.
// Each sponsor: { "name": "Business Name", "logo": "assets/sponsors/file.png", "url": "https://...",
//                 "category": "Bar and grill, Highlands", "blurb": "One short line about the business." }
// Only "name" is required. Empty spots fill in as "Open" up to the counts below.
(() => {
  const wall = document.getElementById("sponsor-wall");
  if (!wall) return;
  const rows = document.getElementById("sponsor-wall-rows");
  const src = new URL(wall.dataset.src, document.baseURI);
  const levels = [
    { key: "arm_patch", name: "Arm patch", price: "$1,000", size: "lg", open: 1, blank: "Your logo here" },
    { key: "dugout_banner", name: "Dugout banner", price: "$350", size: "md", open: 2, blank: "Your logo here" },
    { key: "supporter", name: "Supporters", price: "$100", size: "sm", open: 4, blank: "Your name here" }
  ];
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[c]));
  const safeUrl = u => /^https?:\/\//i.test(u || "") ? u : "";

  const filled = sp => {
    const logo = sp.logo ? `<img src="${esc(new URL(sp.logo, new URL("../", src)).href)}" alt="${esc(sp.name)}" loading="lazy">` : `<span class="slot-name">${esc(sp.name)}</span>`;
    const meta = sp.category ? `<span class="slot-cat">${esc(sp.category)}</span>` : "";
    const blurb = sp.blurb ? `<span class="slot-blurb">${esc(sp.blurb)}</span>` : "";
    const inner = `<span class="slot-top">2027 Sponsor</span><span class="slot-mid">${logo}</span>${meta}${blurb}`;
    const url = safeUrl(sp.url);
    return `<li class="slot is-filled">${url ? `<a href="${esc(url)}" rel="noopener">${inner}</a>` : inner}</li>`;
  };
  const open = text => `<li class="slot"><span class="slot-top">Open</span><span class="slot-mid">${text}</span></li>`;

  fetch(src, { cache: "no-cache" }).then(r => { if (!r.ok) throw new Error(); return r.json(); }).then(data => {
    let total = 0;
    rows.innerHTML = levels.map(l => {
      const list = (Array.isArray(data[l.key]) ? data[l.key] : []).filter(sp => sp && sp.name);
      total += list.length;
      const blanks = Math.max(l.open - list.length, list.length ? 0 : 1);
      return `<div class="wall-row"><p class="wall-tier">${l.name} <span>${l.price}</span></p><ul class="slots slots-${l.size}">${list.map(filled).join("")}${open(l.blank).repeat(blanks)}</ul></div>`;
    }).join("");
    if (total) {
      wall.querySelector(".wall-title").textContent = "Thank you.";
      wall.querySelector(".sub").textContent = "The Denver businesses backing the Bison in 2027. Open spots are still available.";
    }
  }).catch(() => { /* keep the static open spots already in the page */ });
})();
