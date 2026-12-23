// Team cost calculator at /cost/.
// The Bison 2027 numbers are the value="" attributes in cost/index.html. Reset restores those.
(() => {
  const form = document.getElementById("cost-form");
  if (!form) return;
  const $ = id => document.getElementById(id);
  const TIERS = [["patchCount", "patchPrice"], ["bannerCount", "bannerPrice"], ["supporterCount", "supporterPrice"]];
  const WHOLE = new Set(["roster", "games", "snapCount", "teeCount", ...TIERS.map(([count]) => count)]);
  const fields = [...form.querySelectorAll('input[type="number"]')];
  const sliders = [...form.querySelectorAll('input[type="range"]')];
  let other = 0; // sponsorship typed in or set by a preset, on top of the counted levels

  const cents = n => Math.round((n + Number.EPSILON) * 100) / 100;
  const money = n => {
    const v = cents(n);
    const digits = Number.isInteger(v) ? 0 : 2;
    return "$" + v.toLocaleString("en-US", { minimumFractionDigits: digits, maximumFractionDigits: digits });
  };
  const removed = id => $(id).disabled; // a removed cost line keeps its number but counts as $0
  const val = id => {
    if (removed(id)) return 0;
    let n = parseFloat($(id).value);
    if (!Number.isFinite(n) || n < 0) n = 0;
    if (WHOLE.has(id)) n = Math.floor(n);
    return id === "roster" ? Math.max(1, n) : n;
  };
  const tierTotal = () => cents(TIERS.reduce((sum, [count, price]) => sum + val(count) * val(price), 0));

  function compute(i) {
    const umps = i.games * i.umpFee;
    const operating = i.leagueFee + i.assignorFee + umps + i.baseballs;
    const base = i.jersey + i.hat + i.socks;
    const uniforms = i.roster * base + i.snapCount * i.snapPrice + i.teeCount * i.teePrice;
    const allIn = operating + uniforms + i.bannerCost;
    const each = n => n / i.roster;
    const league = i.leagueFee + i.assignorFee;
    const equipment = i.baseballs + i.bannerCost;
    const costEach = each(allIn);
    const reduction = Math.min(costEach, each(i.raised)); // never below a $0 player payment
    return {
      umps, operating, base, uniforms, allIn, league, equipment, costEach, reduction,
      dues: each(operating), uniformEach: each(uniforms), bannerEach: each(i.bannerCost),
      leagueEach: each(league), umpsEach: each(umps), uniformsEach: each(uniforms), equipmentEach: each(equipment),
      perPlayer: Math.max(0, costEach - reduction),
      needed: Math.max(0, allIn - i.raised),
      surplus: Math.max(0, i.raised - allIn)
    };
  }

  const read = () => Object.fromEntries(fields.map(f => [f.id, val(f.id)]));
  const show = (key, text) => document.querySelectorAll(`[data-out="${key}"]`).forEach(el => { el.textContent = text; });
  const bar = (key, share) => { document.querySelector(`[data-bar="${key}"]`).style.width = `${share * 100}%`; };

  const sentence = text => text.charAt(0).toUpperCase() + text.slice(1);
  const kept = items => items.filter(([id]) => !removed(id)).map(([, word]) => word);
  function setRemoved(button, off) {
    const row = button.closest(".row");
    row.classList.toggle("is-removed", off);
    row.querySelectorAll("input, .stepper button").forEach(el => { el.disabled = off; });
    button.textContent = off ? "Put back" : "\u00d7";
    button.title = off ? "" : "Remove";
    button.setAttribute("aria-label", `${off ? "Put back" : "Remove"} ${button.dataset.name}`);
  }

  let announce;
  function render() {
    const i = read();
    const r = compute(i);
    const all = { ...i, ...r };
    ["base", "perPlayer", "dues", "uniformEach", "bannerEach", "costEach", "reduction",
      "operating", "uniforms", "bannerCost", "allIn", "raised", "needed", "league", "umps", "equipment",
      "leagueEach", "umpsEach", "uniformsEach", "equipmentEach"
    ].forEach(key => show(key, money(all[key])));

    ["league", "umps", "uniforms", "equipment"].forEach(key => {
      const share = r.allIn ? r[key] / r.allIn : 0;
      bar(key, share);
      show(`${key}Pct`, `${Math.round(share * 100)}%`);
    });
    show("umpNote", `${i.games} ${i.games === 1 ? "game" : "games"} at ${money(i.umpFee)}`);
    const covered = r.allIn ? Math.min(1, i.raised / r.allIn) : 1;
    bar("covered", covered);
    show("coveredPct", `${covered < 1 ? Math.min(99, Math.round(covered * 100)) : 100}%`);
    show("coverNote", `${money(i.raised)} raised, ${r.surplus >= .005 ? `${money(r.surplus)} more than the season costs` : `${money(r.needed)} to go`}.`);

    // Drop removed costs from the results. A line goes when everything in it is removed.
    document.querySelectorAll("[data-item]").forEach(el => { el.hidden = el.dataset.item.split(" ").every(removed); });
    show("leagueNote", sentence(kept([["leagueFee", "team fee"], ["assignorFee", "assignor"]]).join(" and ")));
    show("equipmentNote", sentence(kept([["baseballs", "baseballs"], ["bannerCost", "dugout banner"]]).join(" and ")));
    const uniform = kept([["jersey", "jersey"], ["hat", "hat"], ["socks", "socks"]]);
    if (!removed("snapCount") || !removed("teeCount")) uniform.push("any extras");
    show("uniformsNote", sentence(uniform.join(", ")));

    const sample = val("bannerPrice");
    $("tally-note").textContent =
      r.perPlayer < .005 ? `Players play free.${r.surplus >= .005 ? ` ${money(r.surplus)} left over.` : ""}`
      : i.raised > 0 ? `${money(i.raised)} split ${i.roster} ways is ${money(r.reduction)} off each player.`
      : sample > 0 ? `A ${money(sample)} sponsor would take ${money(Math.min(r.costEach, sample / i.roster))} off each player.`
      : "";

    const counted = tierTotal();
    $("other-line").hidden = !(counted > 0 && other > 0);
    $("other-line").textContent = `${money(counted)} from the levels above, plus ${money(other)} you entered.`;

    document.querySelectorAll("[data-preset]").forEach(b => {
      const isFree = b.dataset.preset === "free";
      const amount = isFree ? r.allIn : Number(b.dataset.preset);
      b.querySelector("i").textContent = money(isFree ? r.allIn : compute({ ...i, raised: amount }).perPlayer);
      b.setAttribute("aria-pressed", String(Math.abs(cents(amount) - i.raised) < .005));
    });

    sliders.forEach(s => {
      if (s.dataset.for === "raised") s.max = Math.max(50, Math.ceil(Math.max(r.allIn, i.raised) / 50) * 50);
      s.value = i[s.dataset.for];
    });

    clearTimeout(announce);
    announce = setTimeout(() => {
      $("cost-status").textContent = `Each player pays ${money(r.perPlayer)}. Sponsors take off ${money(r.reduction)}. ${money(r.needed)} still needed for players to play free.`;
    }, 800);
  }

  const syncRaised = () => { $("raised").value = cents(tierTotal() + other); };
  // A typed total or a preset replaces the counts. mix is one set of sponsors that adds up to it.
  function setRaised(amount, mix) {
    TIERS.forEach(([count], n) => { $(count).value = mix ? mix[n] : 0; });
    if (mix && tierTotal() !== amount) TIERS.forEach(([count]) => { $(count).value = 0; });
    other = cents(Math.max(0, amount - tierTotal()));
  }

  const tierFields = new Set(TIERS.flat());
  function changed(id) {
    if (id === "raised") setRaised(val("raised"));
    else if (tierFields.has(id)) syncRaised();
    render();
  }

  form.addEventListener("submit", e => e.preventDefault());
  form.addEventListener("input", e => {
    const id = e.target.dataset.for || e.target.id;
    if (e.target.dataset.for) $(id).value = e.target.value;
    changed(id);
  });
  // Tidy blanks and bad entries once the visitor leaves the field.
  form.addEventListener("focusout", e => {
    if (e.target.type === "number" && !e.target.disabled && String(val(e.target.id)) !== e.target.value && Number(e.target.value || NaN) !== val(e.target.id)) {
      e.target.value = val(e.target.id);
      render();
    }
  });
  form.addEventListener("click", e => {
    const x = e.target.closest("[data-remove]");
    if (x) {
      setRemoved(x, !removed(x.dataset.remove));
      render();
      return;
    }
    const b = e.target.closest("[data-step]");
    if (!b) return;
    const input = b.parentElement.querySelector("input");
    input.value = Math.max(0, val(input.id) + Number(b.dataset.step));
    changed(input.id);
  });
  document.querySelectorAll("[data-preset]").forEach(b => b.addEventListener("click", () => {
    const amount = b.dataset.preset === "free" ? cents(compute(read()).allIn) : Number(b.dataset.preset);
    $("raised").value = amount;
    setRaised(amount, b.dataset.mix && b.dataset.mix.split(",").map(Number));
    render();
  }));
  $("reset-bison").addEventListener("click", () => {
    form.reset();
    form.querySelectorAll("[data-remove]").forEach(x => setRemoved(x, false));
    other = 0;
    render();
  });

  form.reset(); // browsers can restore old entries on reload
  render();
})();
