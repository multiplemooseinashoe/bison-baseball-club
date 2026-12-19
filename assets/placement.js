// Personalize the illustration locally. No files are sent or attached to the inquiry.
(() => {
  const proof = document.getElementById("placement");
  if (!proof) return;
  const wall = document.getElementById("sponsor-wall");
  const views = [...proof.querySelectorAll("[data-view]")];
  const name = proof.querySelector('input[type="text"]');
  const file = proof.querySelector('input[type="file"]');
  const remove = proof.querySelector(".proof-controls button");
  const note = proof.querySelector('[role="status"]');
  const defaultNote = note.textContent;
  const banner = proof.querySelector(".proof-banner");
  const jersey = proof.querySelector(".proof-jersey");
  const preview = document.createElement("div");
  preview.className = "proof-mark";
  const form = document.getElementById("signup-form");
  const business = form.elements.business;
  let logo;
  let view;
  const tierNames = { banner: "dugout banner", patch: "arm patch", supporter: "supporter" };
  const radioFor = key => [...form.elements.level].find(el => el.value.endsWith(tierNames[key]));

  function draw() {
    const text = name.value.trim() || "Your logo";
    const marks = [preview, ...jersey.querySelectorAll(".proof-sleeve, .proof-detail")];
    for (const mark of marks) {
      mark.replaceChildren(logo ? logo.cloneNode() : text);
      mark.classList.toggle("long-mark", text.length > 16);
    }
  }

  function show(selected) {
    view = selected;
    for (const btn of views) btn.setAttribute("aria-pressed", String(btn.dataset.view === view));
    jersey.hidden = view !== "patch";
    banner.hidden = !jersey.hidden;
    if (jersey.hidden) proof.querySelector('[data-row="' + view + '"]').append(preview);
  }

  // Use the actual sponsor wall and its availability counts, including future updates.
  wall.addEventListener("sponsors-ready", event => {
    for (const btn of views) {
      const radio = radioFor(btn.dataset.view);
      btn.hidden = !radio || !event.detail.includes(btn.dataset.view);
      if (radio) {
        const amount = document.createElement("span");
        amount.textContent = radio.value.split(" ")[0];
        btn.append(amount);
      }
      btn.addEventListener("click", () => show(btn.dataset.view));
    }
    for (const row of proof.querySelectorAll("[data-row]")) {
      const isBanner = row.dataset.row === "banner";
      const ads = wall.querySelectorAll(".ad-" + row.dataset.row);
      for (const ad of [...ads].slice(0, isBanner ? 2 : 3)) {
        const slot = document.createElement("span");
        const img = ad.querySelector(".ad-logo img");
        slot.append(img ? img.cloneNode() : ad.querySelector(".ad-name").textContent);
        row.append(slot);
      }
    }
    const first = views.find(btn => !btn.hidden);
    if (!first) return;
    draw();
    show(first.dataset.view);
    proof.hidden = false;
    proof.closest(".sponsor-cover").classList.add("has-proof");
  }, { once: true });

  // Only carry a choice over after explicit interaction. Keep existing inquiry answers.
  let interacted = false;
  proof.addEventListener("click", e => { if (e.target.closest("[data-view]")) interacted = true; });
  name.addEventListener("input", () => { interacted = true; draw(); });
  document.querySelector(".sponsor-cover .btn-copper").addEventListener("click", () => {
    if (!business.value.trim()) business.value = name.value.trim();
    if (!interacted || form.elements.level.value) return;
    const radio = radioFor(view);
    if (radio) radio.checked = true;
  });

  function clearLogo() {
    if (logo) URL.revokeObjectURL(logo.src);
    logo = null;
    remove.hidden = true;
    file.parentElement.hidden = false;
    note.textContent = defaultNote;
    draw();
  }
  remove.addEventListener("click", () => { clearLogo(); file.focus(); });
  file.addEventListener("change", async () => {
    const selected = file.files[0];
    if (!selected) return;
    file.value = "";
    if (!["image/png", "image/jpeg", "image/webp"].includes(selected.type) || selected.size > 10 * 1024 * 1024) {
      note.textContent = "Choose a PNG, JPG or WebP up to 10 MB.";
      return;
    }
    file.disabled = true;
    const img = new Image();
    img.alt = "";
    img.src = URL.createObjectURL(selected);
    try {
      await img.decode();
    } catch {
      URL.revokeObjectURL(img.src);
      note.textContent = "That image could not be opened. Try a PNG or JPG.";
      return;
    } finally {
      file.disabled = false;
    }
    clearLogo();
    logo = img;
    interacted = true;
    file.parentElement.hidden = true;
    remove.hidden = false;
    remove.focus({ preventScroll: true });
    note.textContent = "Preview only. Attach your logo separately when you email Randy.";
    draw();
  });
})();
