// What each screen looks like, as HTML made from the current game. A button's data-do names the action in app.js.

const escape = (text) => String(text).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
// Sizes are in tenths of a rem: the design is 844 by 390, and style.css scales it to the phone.
const size = (n) => `font-size:${(n / 10).toFixed(2)}rem`;
// The biggest size that keeps a word on one line in the given width.
// M and W are about half as wide again as the other letters.
const letters = (text) => text.length + (text.match(/[mw]/gi) || []).length * 0.55;
const fit = (text, width, max) => size(Math.min(max, width / (Math.max(1, letters(text)) * 0.47)));

// The logo: the second O is an open mouth.
const MOUTH = '<svg class="mouth" viewBox="0 0 100 194" aria-hidden="true"><rect width="100" height="194" rx="46" fill="#140A12"/><path d="M17 46a33 33 0 0 1 66 0v8H17z" fill="#FFFFFF"/><path d="M17 148v-8c0-19 14-28 33-28s33 9 33 28v8a33 33 0 0 1-66 0z" fill="#FF7DBB"/></svg>';

const button = (action, label, look = '', arg = '') => `<button class="${look}" data-do="${action}"${arg === '' ? '' : ` data-arg="${arg}"`}>${label}</button>`;
const foot = (columns, ...cells) => `<div class="foot" style="grid-template-columns:${columns}">${cells.join('')}</div>`;
const strip = (left, right) => `<div class="strip"><span>${left}</span><span>${right}</span></div>`;
const stepper = (key, value, name, i = '') => `<div class="stepper"><button data-do="step" data-arg="${key},-1,${i}" aria-label="Fewer ${name}">−</button><output aria-label="${name}">${value}</output><button data-do="step" data-arg="${key},1,${i}" aria-label="More ${name}">+</button></div>`;
const setting = (title, control, note) => `<div class="setting"><h2>${title}</h2>${control}<p>${note}</p></div>`;
const toggle = (key, value, name) => `<button class="toggle" data-do="toggle" data-arg="${key}" aria-label="${name}: ${value}">${value}</button>`;
const bans = (card) => card.bans.map((b) => `<span>${escape(b)}</span>`).join('');
const clock = (g) => `${Math.floor(g.seconds / 60)}:${String(g.seconds % 60).padStart(2, '0')}`;
const signed = (n) => (n > 0 ? `+${n}` : n < 0 ? `−${-n}` : '0');
const colour = (team) => (team ? 'white' : 'pink');

const actions = (g) => foot('18rem 1fr',
  button('skip', `Skip<small>${g.freeSkips ? `${g.freeSkips} free` : '−1 point'}</small>`, 'plum'),
  button('correct', 'Correct', 'pale mid'));
const buzzSide = (g) => `<div class="side"><button class="clock" data-do="pause" aria-label="Pause, ${g.seconds} seconds left"><svg viewBox="0 0 16 20" aria-hidden="true"><path d="M0 0h5v20H0zM11 0h5v20h-5z"/></svg><span>${clock(g)}</span></button>${button('buzz', 'Buzz', `buzz ${colour(1 - g.team)}`)}</div>`;

export const screens = {
  home: (g, app) => `<div class="fill pink centre"><h1 class="title" aria-label="Loudmouth">Loudm${MOUTH}uth</h1></div>
${strip('Get your team to say the word.', app.installed ? 'Avoid the other five.' : '<a href="download.html">Get the app</a>')}
${foot('24rem 22rem 1fr', button('go', 'How to play', 'plum small', 'how'), button('go', 'Options', 'pale small', 'options'), button('go', 'Play', 'white large', 'mode'))}`,

  how: () => `<h1 class="hidden">How to play</h1><div class="fill how">
<div class="pink"><b>1</b><h2>Give clues</h2><p>Get your team to say the word before the clock runs out.</p></div>
<div class="black"><b>2</b><h2>Dodge five words</h2><p>Don’t say them, any part of them, or a rhyme. No spelling either.</p></div>
<div class="white"><b>3</b><h2>Get buzzed</h2><p>A rival holds the phone and hits Buzz when you slip. Then you argue.</p></div></div>
${foot('24rem 1fr', button('home', 'Back', 'plum'), button('go', 'Play', 'pale large', 'mode'))}`,

  options: (g) => `<h1 class="hidden">Options</h1><div class="fill settings even">
${setting('Sound', toggle('sound', g.sound ? 'On' : 'Off', 'Sound'), 'buzzer and brass')}
${setting('Buzz side', toggle('flip', g.flip ? 'Left' : 'Right', 'Buzz side'), 'where the rival sits')}
${setting('Turns', stepper('turnLimit', g.turnLimit || 'Auto', 'turns'), g.turnLimit ? `${g.turnLimit / 2} for each team` : 'one each player')}</div>
${foot('1fr', button('home', 'Done', 'pale large'))}`,

  mode: () => `<h1 class="hidden">Pick a mode</h1><div class="fill modes">
<button class="pink" data-do="pickMode" data-arg="open"><b>Open</b><span>You see the banned words, and so does the rival with the buzzer.</span></button>
<button class="white" data-do="pickMode" data-arg="blind"><b>Blind</b><span>You only see the word. The rival hides the banned words from you.</span></button></div>
${foot('24rem 1fr', button('home', 'Back', 'plum'), '<p class="note">Tap a mode to start</p>')}`,

  teams: (g) => `<h1 class="hidden">Teams</h1><div class="fill teams">
${[0, 1].map((i) => `<div class="${colour(i)}"><label for="name${i}">Team name</label><input id="name${i}" data-name="${i}" maxlength="12" autocomplete="off" autocapitalize="words" enterkeyhint="done" placeholder="${i ? 'Team B' : 'Team A'}" value="${escape(g.names[i])}" style="${fit(g.names[i] || 'Team A', 320, 74)}"><div class="row"><span>Players</span>${stepper('players', g.players[i], 'players', i)}</div></div>`).join('')}</div>
${foot('24rem 1fr 27.8rem', button('go', 'Back', 'plum', 'mode'), `<p class="note">${g.turns} turns in total</p>`, button('go', 'Next', 'pale large', 'decks'))}`,

  decks: (g) => `<div class="fill black decks"><h1>Pick your decks <span>${g.picked.length} of ${Object.keys(g.decks).length} in the game</span></h1><div>
${Object.keys(g.decks).map((name) => { const on = g.picked.includes(name); return `<button class="${on ? 'pink' : 'plum'}" data-do="toggleDeck" data-arg="${name}" aria-pressed="${on}">${name}</button>`; }).join('')}</div></div>
${foot('24rem 1fr', button('go', 'Back', 'plum', 'teams'), button('go', 'Next', 'white large', 'rules'))}`,

  rules: (g) => `<h1 class="hidden">Rules</h1><div class="fill settings">
${setting('Seconds', stepper('time', g.time, 'seconds'), 'per turn')}
${setting('Free skips', stepper('skips', g.skips, 'free skips'), 'then 1 point each')}
${setting('Buzz costs', stepper('cost', g.cost, 'points lost'), g.cost === 1 ? 'point' : 'points')}</div>
${foot('24rem 1fr', button('go', 'Back', 'plum', 'decks'), button('start', 'Start game', 'pale large'))}`,

  seats: (g) => `<div class="fill ${colour(g.team)} seats"><div><p>Clues from</p><h1 style="${fit(g.teamName(g.team), 350, 132)}">${escape(g.teamName(g.team))}</h1></div>
<div class="people ${g.flip ? 'flip' : ''}" role="img" aria-label="The clue-giver and the rival with the buzzer sit side by side with the phone between them"><div class="person">Clues</div><div class="phone"></div><div class="person rival">Buzzer</div></div></div>
${strip(`${escape(g.teamName(1 - g.team))} holds the phone.`, g.mode === 'blind' ? 'Keep the banned words hidden.' : 'You both look at it.')}
${foot('27.8rem 1fr', button('toggle', 'Swap seats', 'plum', 'flip'), button('ready', 'Ready', `${colour(1 - g.team)} large`))}`,

  count: (g) => `<div class="fill ${colour(g.team)} count"><h1>${g.count}</h1><p>${escape(g.teamName(g.team))},<br>get ready</p></div>`,

  play: (g) => `<div class="fill board ${g.flip ? 'flip' : ''}"><div class="main"><div class="word ${colour(g.team)}"><h1 style="${fit(g.card.word, 510, 204)}">${escape(g.card.word)}</h1></div>
<div class="bans" style="${size(Math.max(28, Math.min(38, 405 / (g.card.bans.join('').length * 0.46))))}">${bans(g.card)}</div>${actions(g)}</div>${buzzSide(g)}</div>`,

  show: (g) => `<div class="fill ${colour(g.team)} centre"><h1 class="nowrap" style="${fit(g.card.word, 720, 226)}">${escape(g.card.word)}</h1></div>
${strip('Show the clue-giver, then turn it away.', `${clock(g)} left, stopped`)}
${foot('1fr', button('resume', 'Hide it', `${colour(1 - g.team)} large`))}`,

  guard: (g) => `<div class="fill board ${g.flip ? 'flip' : ''}"><div class="main"><div class="word small ${colour(g.team)}"><h1 style="${fit(g.card.word, 330, 60)}">${escape(g.card.word)}</h1><button class="again" data-do="showAgain">Show again</button></div>
<div class="bans big" style="${size(Math.min(62, 2100 / g.card.bans.join('').length))}">${bans(g.card)}</div>${actions(g)}</div>${buzzSide(g)}</div>`,

  argue: (g) => `<div class="fill ${colour(1 - g.team)} argue"><h1>Argue it out</h1><div><mark>${escape(g.card.word)}</mark>${bans(g.card)}</div></div>
${strip(`If it counts: ${g.cost ? `−${g.cost} for ${escape(g.teamName(g.team))}` : 'no points lost'}`, `${clock(g)} left, stopped`)}
${foot('1fr 1fr', button('letGo', 'Let it go', 'plum mid'), button('counts', 'It counts', 'pale mid'))}`,

  paused: (g) => `<div class="fill black paused"><h1>Paused</h1><p>${clock(g)}</p></div>
${foot('22rem 26rem 1fr', button('home', 'Quit', 'plum'), button('ready', 'Restart turn', 'pale small'), button('resume', 'Resume', 'white large'))}`,

  review: (g) => `<div class="fill review"><div class="${colour(g.team)}"><h1>Time’s up</h1><div><b style="${fit(signed(g.points), 132, 124)}">${signed(g.points)}</b><p>this turn</p></div></div>
<div class="log"><p>${g.log.length ? 'Got one wrong? Tap it to change it.' : 'No cards this time.'}</p><div>
${g.log.map(({ word, result }, i) => `<button class="${{ correct: 'pink', skip: 'plum', buzz: 'white' }[result]}" data-do="change" data-arg="${i}"><b style="${fit(word, 150, 32)}">${escape(word)}</b><span>${{ correct: 'Correct', skip: 'Skipped', buzz: 'Buzzed' }[result]}</span></button>`).join('')}</div></div></div>
${foot('1fr', button('bank', 'Looks right', 'white large'))}`,

  score: (g) => `<h1 class="hidden">Score</h1><div class="fill score">${[0, 1].map((i) => `<div class="${colour(i)}"><p>${escape(g.teamName(i))}</p><b>${signed(g.scores[i]).replace('+', '')}</b></div>`).join('')}</div>
<div class="strip halves">${[0, 1].map((i) => `<span>${i === g.team ? `${escape(g.teamName(i))} is up next` : `Turn ${g.turn + 1} of ${g.turns}`}</span>`).join('')}</div>
${foot('20rem 1fr', button('home', 'Quit', 'plum'), button('go', 'Next turn', 'pale large', 'seats'))}`,

  win: (g) => { const text = g.winner < 0 ? 'It’s a draw' : `${g.teamName(g.winner)} wins`; return `<div class="fill ${colour(g.winner === 1)} centre"><h1 class="nowrap" style="${fit(text, 720, 168)}">${escape(text)}</h1></div>
<div class="strip final"><span>${escape(g.teamName(0))} ${signed(g.scores[0]).replace('+', '')}</span><span>${escape(g.teamName(1))} ${signed(g.scores[1]).replace('+', '')}</span></div>
${foot('27.8rem 1fr', button('home', 'Home', 'plum'), button('start', 'Play again', 'pale large'))}`; },
};
