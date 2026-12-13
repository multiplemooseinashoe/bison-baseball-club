// Sponsor sign-up. Builds an email to Randy from the form and opens the visitor's email app.
// Level buttons on the tier cards (data-level) pre-select the matching level.
(() => {
  const form = document.getElementById("signup-form");
  if (!form) return;
  const to = "randy@denverbisonbaseball.com";

  document.querySelectorAll("[data-level]").forEach(btn => btn.addEventListener("click", () => {
    const radio = form.querySelector(`input[name="level"][value="${CSS.escape(btn.dataset.level)}"]`);
    if (radio) radio.checked = true;
  }));

  const rows = [
    ["level", "Level"], ["business", "Business"], ["contact", "Name"], ["email", "Email"], ["phone", "Phone"],
    ["website", "Website"], ["instagram", "Instagram"], ["listing", "For the listing"], ["notes", "Notes"]
  ];
  form.addEventListener("submit", e => {
    e.preventDefault();
    const d = new FormData(form);
    const business = (d.get("business") || "").trim();
    const subject = `Bison sponsorship: ${d.get("level")}${business ? ` from ${business}` : ""}`;
    const body = rows.map(([k, label]) => [label, (d.get(k) || "").trim()])
      .filter(([, v]) => v).map(([label, v]) => `${label}: ${v}`).join("\n")
      + "\n\n(Logo attached)";
    location.href = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });
})();
