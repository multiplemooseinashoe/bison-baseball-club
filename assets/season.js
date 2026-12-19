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

  const roll = document.getElementById('roster-list');
  load('roster.json').then(players => {
    if (!players.length) throw new Error('Empty roster');
    roll.replaceChildren(...players.map(player => {
      const row = document.createElement('li');
      row.append(element('span', player.number || '–', 'jersey-no'), element('span', player.name));
      if (player.role && player.role !== 'Returning') {
        row.append(element('small', player.role === 'New for 2027' ? 'New' : player.role));
      }
      return row;
    }));
  }).catch(() => roll.replaceChildren(element('li', 'Roster coming soon.')));

  const date = document.querySelector('#season-date time');
  const today = new Intl.DateTimeFormat('sv-SE', {
    timeZone: 'America/Denver', year: 'numeric', month: '2-digit', day: '2-digit'
  }).format(new Date());
  const note = document.getElementById('schedule-note');
  if (today === date.dateTime) document.getElementById('season-title').textContent = 'Opening day today';
  if (today > date.dateTime) {
    document.getElementById('season-title').textContent = '2027 season';
    document.getElementById('season-date').textContent = 'Schedule';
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
