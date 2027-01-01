import { Game } from './game.js';
import { DECKS } from './cards.js';
import { screens } from './screens.js';
import * as sound from './sound.js';

const STORE = 'loudmouth';
const OLD_STORE = 'dont-say-it'; // the game's first name: keeps settings and seen cards from back then
const root = document.getElementById('app');
const app = { installed: matchMedia('(display-mode: standalone), (display-mode: fullscreen)').matches || navigator.standalone === true || 'Capacitor' in window };

function load() {
  try { return JSON.parse(localStorage.getItem(STORE) || localStorage.getItem(OLD_STORE)) || {}; } catch { return {}; }
}
function save() {
  try { localStorage.setItem(STORE, JSON.stringify(game.toSave())); } catch { /* Private mode: play on without saving. */ }
}

const game = new Game({
  decks: DECKS,
  now: () => performance.now(),
  play: (name, detail) => { if (game.sound) sound.play(name, detail); },
  hush: sound.hush,
  saved: load(),
});

// Updates the page in place, so a button never disappears under a finger and typing never loses focus.
function morph(from, to) {
  if (from.nodeType !== to.nodeType || from.nodeName !== to.nodeName) { from.replaceWith(to.cloneNode(true)); return; }
  if (from.nodeType === Node.TEXT_NODE) { if (from.data !== to.data) from.data = to.data; return; }
  if (from.nodeType !== Node.ELEMENT_NODE) return;
  for (const { name } of [...from.attributes]) if (!to.hasAttribute(name)) from.removeAttribute(name);
  for (const { name, value } of to.attributes) if (from.getAttribute(name) !== value) from.setAttribute(name, value);
  while (from.childNodes.length > to.childNodes.length) from.lastChild.remove();
  [...to.childNodes].forEach((child, i) => {
    if (from.childNodes[i]) morph(from.childNodes[i], child); else from.append(child.cloneNode(true));
  });
}

let shown = null;
function render() {
  const next = document.createElement('main');
  next.innerHTML = screens[game.screen](game, app);
  if (shown === game.screen) {
    next.id = 'app';
    next.className = root.className;
    morph(root, next);
  } else {
    root.replaceChildren(...next.childNodes);
    root.className = `screen-${game.screen}`;
    shown = game.screen;
  }
}

const actions = {
  go: (screen) => game.go(screen),
  toggle: (key) => { game.toggle(key); if (key === 'sound' && game.sound) sound.play('correct'); },
  step: (arg) => { const [key, dir, i] = arg.split(','); game.step(key, Number(dir), Number(i)); },
  change: (i) => game.change(Number(i)),
};

root.addEventListener('click', (event) => {
  const target = event.target.closest('[data-do]');
  if (!target) return;
  const { do: name, arg } = target.dataset;
  if (name === 'ready') keepAwake();
  if (actions[name]) actions[name](arg); else game[name](arg);
  render();
  save();
});
root.addEventListener('input', ({ target }) => {
  if (target.dataset.name === undefined) return;
  game.rename(Number(target.dataset.name), target.value);
  render();
  save();
});
root.addEventListener('keydown', (event) => { if (event.key === 'Enter' && event.target.matches('input')) event.target.blur(); });

setInterval(() => { if (game.tick()) { render(); if (game.screen === 'review') save(); } }, 50);

// Keep the screen on during a game, and pause if someone leaves the app.
let awake = null;
async function keepAwake() {
  try { if (!awake || awake.released) awake = await navigator.wakeLock.request('screen'); } catch { /* Not supported here. */ }
}
document.addEventListener('visibilitychange', () => {
  if (document.hidden) { game.pause(); sound.release(); render(); save(); } else if (awake) keepAwake();
});

render();
if ('serviceWorker' in navigator && !('Capacitor' in window)) navigator.serviceWorker.register('sw.js');
