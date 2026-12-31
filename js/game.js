// The rules of the game. No screen or sound code in here, so it can be tested on its own.

export const LIMITS = { time: [30, 120, 15], skips: [0, 9, 1], cost: [0, 3, 1], players: [2, 8, 1], turnLimit: [0, 30, 2] };
export const TEAM_NAMES = ['Team A', 'Team B'];
const COUNTDOWN_MS = 3000;
const NEXT_RESULT = { correct: 'skip', skip: 'buzz', buzz: 'correct' };
const SAVED = ['names', 'players', 'picked', 'time', 'skips', 'sound', 'acting', 'flip', 'turnLimit'];

export function shuffle(list, random = Math.random) {
  const out = list.slice();
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

export class Game {
  // decks: { name: [[word, ban, ban, ...], ...] }
  constructor({ decks, now, play = () => {}, hush = () => {}, saved = {} }) {
    Object.assign(this, { decks, now, play, hush });
    this.seen = new Set(saved.seen || []);
    const names = Object.keys(decks);
    Object.assign(this, {
      screen: 'home', mode: 'open', cost: 1,
      names: ['', ''], players: [3, 3], picked: names.slice(0, 3),
      time: 60, skips: 3, sound: true, acting: true, flip: false, turnLimit: 0,
      turn: 0, scores: [0, 0], log: [], card: null, left: 0, streak: 0, deadline: null, lastTick: 0,
    });
    for (const key of SAVED) if (saved[key] !== undefined) this[key] = saved[key];
    this.picked = this.picked.filter((d) => decks[d]);
    if (!this.picked.length) this.picked = names.slice(0, 3);
  }

  toSave() {
    return Object.assign(Object.fromEntries(SAVED.map((k) => [k, this[k]])), { seen: [...this.seen] });
  }

  // ---- facts the screens need
  get team() { return this.turn % 2; }
  // Chosen in Options, or enough for everyone to give clues once. Always even, so both teams get the same.
  get turns() { return this.turnLimit || Math.max(...this.players) * 2; }
  get seconds() { return Math.ceil(this.left / 1000); }
  get count() { return Math.max(1, Math.ceil(this.left / 1000)); }
  get freeSkips() { return Math.max(0, this.skips - this.log.filter((e) => e.result === 'skip').length); }
  get winner() { const [a, b] = this.scores; return a === b ? -1 : a > b ? 0 : 1; }
  teamName(i) { return this.names[i].trim() || TEAM_NAMES[i]; }

  get points() {
    let skipped = 0;
    return this.log.reduce((sum, { result }) => {
      if (result === 'correct') return sum + 1;
      if (result === 'buzz') return sum - this.cost;
      skipped += 1;
      return skipped > this.skips ? sum - 1 : sum;
    }, 0);
  }

  // ---- setting up
  go(screen) { this.stopClock(); this.screen = screen; }
  home() { this.hush(); this.go('home'); }
  pickMode(mode) { this.mode = mode; this.cost = mode === 'blind' ? 0 : 1; this.go('teams'); }
  rename(i, name) { this.names[i] = name.slice(0, 12); }
  step(key, dir, i) {
    const [min, max, by] = LIMITS[key];
    const next = (value) => Math.min(max, Math.max(min, value + dir * by));
    if (key === 'players') this.players[i] = next(this.players[i]);
    else this[key] = next(this[key]);
  }
  toggleDeck(name) {
    const picked = this.picked.includes(name) ? this.picked.filter((d) => d !== name) : [...this.picked, name];
    if (picked.length) this.picked = picked;
  }
  toggle(key) { this[key] = !this[key]; if (key === 'sound' && !this.sound) this.hush(); }

  // ---- cards: nothing repeats until every card in the chosen decks has been seen
  draw() {
    const pool = this.picked.flatMap((d) => this.decks[d]);
    let fresh = pool.filter(([word]) => !this.seen.has(word));
    if (!fresh.length) {
      pool.forEach(([word]) => this.seen.delete(word));
      fresh = pool.filter(([word]) => !this.card || word !== this.card.word);
    }
    const [word, ...bans] = fresh[Math.floor(Math.random() * fresh.length)];
    this.seen.add(word);
    this.card = { word, bans: shuffle(bans).slice(0, 5) };
  }

  // ---- a game
  start() { this.hush(); Object.assign(this, { turn: 0, scores: [0, 0], log: [] }); this.go('seats'); }
  ready() {
    this.hush();
    Object.assign(this, { log: [], streak: 0 });
    this.go('count');
    this.startClock(COUNTDOWN_MS);
    this.play('count');
  }
  nextCard() {
    this.draw();
    if (this.mode === 'blind') this.go('show'); // the clock waits while the word is being shown
    else if (this.screen !== 'play') this.resume();
  }
  resume() { this.screen = this.mode === 'blind' ? 'guard' : 'play'; this.startClock(this.left); }
  showAgain() { this.go('show'); }
  correct() { this.play('correct', this.streak); this.streak += 1; this.mark('correct'); }
  skip() { this.play('skip'); this.mark('skip'); }
  mark(result) {
    if (result !== 'correct') this.streak = 0;
    this.log.push({ word: this.card.word, result });
    this.nextCard();
  }
  buzz() { this.hush(); this.play('buzz'); this.go('argue'); }
  letGo() { this.resume(); }
  counts() { this.mark('buzz'); }
  pause() { if (this.screen === 'play' || this.screen === 'guard') { this.hush(); this.go('paused'); } }
  change(i) { this.log[i].result = NEXT_RESULT[this.log[i].result]; }
  bank() {
    this.hush();
    this.scores[this.team] += this.points;
    this.log = [];
    this.turn += 1;
    if (this.turn >= this.turns) { this.go('win'); this.play('win'); } else this.go('score');
  }

  // ---- the clock runs to a deadline, so a slow phone never gives extra time
  startClock(ms) { this.left = ms; this.lastTick = this.seconds; this.deadline = this.now() + ms; }
  stopClock() {
    if (this.deadline !== null) this.left = Math.max(0, this.deadline - this.now());
    this.deadline = null;
  }
  // Returns true when something on screen needs to change.
  tick() {
    if (this.deadline === null) return false;
    this.left = Math.max(0, this.deadline - this.now());
    if (this.left === 0) {
      this.deadline = null;
      if (this.screen === 'count') { this.left = this.time * 1000; this.nextCard(); } else { this.go('review'); this.play('time'); }
      return true;
    }
    if (this.seconds === this.lastTick) return false;
    this.lastTick = this.seconds;
    if (this.screen !== 'count' && this.seconds <= 3) this.play('last', 3 - this.seconds);
    return true;
  }
}
