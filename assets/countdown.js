// Opening day countdown. The date lives in the data-opening attribute on #countdown.
// Before the date it counts down; on the day it says so; after that it points to the season.
(() => {
  const box = document.getElementById("countdown");
  if (!box) return;
  const opening = new Date(box.dataset.opening);
  const msg = document.getElementById("countdown-msg");
  const cells = {};
  box.querySelectorAll("[data-unit]").forEach(el => { cells[el.dataset.unit] = el; });
  const pad = n => String(n).padStart(2, "0");
  // "Denver day" so the switch happens at midnight Mountain time, not the visitor's midnight.
  const denverDay = d => new Intl.DateTimeFormat("en-CA", { timeZone: "America/Denver" }).format(d);
  const openingDay = denverDay(opening);
  let timer;

  const finish = () => {
    clearInterval(timer);
    const today = denverDay(new Date());
    box.classList.add("is-done");
    if (today === openingDay) {
      box.classList.add("is-today");
      msg.innerHTML = 'Today. First game of the 2027 season. <a href="#season">See the schedule</a>.';
    } else {
      msg.innerHTML = 'The 2027 season is underway. <a href="https://web.gc.com/teams/PUqzSMTnj24i/live" rel="noopener">Live scores on GameChanger</a>.';
    }
  };

  const tick = () => {
    const left = opening - Date.now();
    if (left <= 0) return finish();
    const s = Math.floor(left / 1000);
    const d = Math.floor(s / 86400);
    cells.d.textContent = d;
    cells.h.textContent = pad(Math.floor(s / 3600) % 24);
    cells.m.textContent = pad(Math.floor(s / 60) % 60);
    cells.s.textContent = pad(s % 60);
    const text = `${d} ${d === 1 ? "day" : "days"} until opening day, Sunday, April 4, 2027.`;
    if (msg.textContent !== text) msg.textContent = text;
  };

  box.classList.add("is-live");
  tick();
  if (Date.now() < opening) timer = setInterval(tick, 1000);
})();
