// Keep roster and game updates in data/ so they can be edited from GitHub.
(() => {
  async function load(file) {
    const response = await fetch('data/' + file, { cache: 'no-cache' });
    if (!response.ok) throw new Error(file);
    return response.json();
  }

  function element(tag, text, className = '') {
    const node = document.createElement(tag);
    node.textContent = text;
    node.className = className;
    return node;
  }

  // Score card: number, name, position, then blank innings to score by hand.
  // "*" marks players whose role is "New for 2027", "Mgr." marks the manager.
  // An optional "position" (e.g. "SS") fills the Pos. column.
  const roll = document.getElementById('roster-list');
  const blanks = (n, className) => {
    const span = element('span', '', className);
    span.setAttribute('aria-hidden', 'true');
    for (let i = 0; i < n; i++) span.append(document.createElement('i'));
    return span;
  };
  load('roster.json').then(players => {
    if (!players.length) throw new Error('Empty roster');
    roll.replaceChildren(...players.map(player => {
      const row = element('div', '', 'sc-row');
      row.setAttribute('role', 'row');
      const name = element('span', player.name, 'sc-name');
      if (player.role === 'New for 2027') name.append(element('sup', '*', 'mark'));
      if (player.role === 'Manager') name.append(element('span', ', Mgr.', 'mark'));
      const no = element('span', player.number || '–', 'sc-no');
      const pos = element('span', player.position || '', 'sc-pos');
      for (const cell of [no, name, pos]) cell.setAttribute('role', 'cell');
      row.append(no, name, pos, blanks(9, 'sc-inn'), blanks(2, 'sc-tot'));
      return row;
    }));
  }).catch(() => roll.replaceChildren(element('div', 'Roster coming soon.', 'sc-row')));

  const date = document.querySelector('#season-date time');
  const today = new Intl.DateTimeFormat('sv-SE', {
    timeZone: 'America/Denver', year: 'numeric', month: '2-digit', day: '2-digit'
  }).format(new Date());
  const note = document.getElementById('schedule-note');
  // Days to first pitch, counted in Denver. Shown on the ticket stub until opening day.
  const days = Math.round((Date.parse(date.dateTime) - Date.parse(today)) / 864e5);
  if (days > 0) {
    document.getElementById('stub-days').innerHTML = `<b>${days}</b> day${days === 1 ? '' : 's'}`;
    const out = document.getElementById('days-out');
    out.textContent = days === 1 ? 'First pitch is tomorrow.' : `First pitch in ${days} days.`;
    out.hidden = false;
  }
  if (today === date.dateTime) document.getElementById('season-title').textContent = 'Opening day today';
  if (today > date.dateTime) {
    document.getElementById('season-title').textContent = 'In season';
    document.getElementById('season-date').textContent = 'Spring 2027';
    note.textContent = 'Follow the Bison on GameChanger for game times, fields and scores.';
  }

  load('schedule.json').then(games => {
    // Wait for details beyond the opening date. Skip the league's undated placeholder.
    const listed = games.filter(g => g.date || g.opponent || g.field || g.time);
    if (!listed.length || (listed.length === 1 && !listed[0].opponent && !listed[0].field && !listed[0].time && String(listed[0].game) === '1')) return;
    const body = document.getElementById('schedule-body');
    for (const game of listed) {
      const row = body.insertRow();
      for (const key of ['game', 'date', 'time', 'opponent', 'field']) {
        const cell = row.insertCell();
        cell.dataset.l = key[0].toUpperCase() + key.slice(1);
        cell.textContent = game[key] || '–';
      }
    }
    body.closest('table').hidden = false;
    note.textContent = listed.length === games.length && listed.every(g => g.date && g.time && g.opponent && g.field)
      ? 'Follow the Bison on GameChanger for scores and schedule changes.'
      : 'We’ll add the remaining games and details as the league confirms them.';
  }).catch(() => { /* The date and GameChanger link remain available. */ });
})();
