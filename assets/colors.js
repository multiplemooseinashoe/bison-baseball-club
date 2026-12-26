// Color swatches: select one to copy its hex code. Used on the home page and the media kit.
(() => {
  const status = document.querySelector(".copied");
  let timer;

  async function copy(text) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Older browsers, or a page without clipboard permission.
      const area = document.createElement("textarea");
      area.value = text;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.append(area);
      area.select();
      const ok = document.execCommand("copy");
      area.remove();
      return ok;
    }
  }

  document.querySelectorAll(".swatch[data-hex]").forEach(btn => {
    const name = btn.querySelector("b").textContent;
    btn.setAttribute("aria-label", `${name} ${btn.dataset.hex}, copy hex code`);
    btn.addEventListener("click", async () => {
      const ok = await copy(btn.dataset.hex);
      document.querySelectorAll(".swatch.is-copied").forEach(el => el.classList.remove("is-copied"));
      if (ok) btn.classList.add("is-copied");
      if (status) status.textContent = ok ? `Copied ${name} ${btn.dataset.hex}` : `Copy failed. The hex code is ${btn.dataset.hex}`;
      clearTimeout(timer);
      timer = setTimeout(() => {
        btn.classList.remove("is-copied");
        if (status) status.textContent = "";
      }, 2400);
    });
  });
})();
