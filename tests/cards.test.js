import test from 'node:test';
import assert from 'node:assert/strict';
import { DECKS } from '../js/cards.js';

const cards = Object.entries(DECKS).flatMap(([deck, list]) => list.map((card) => ({ deck, word: card[0], bans: card.slice(1) })));
const squash = (s) => s.toLowerCase().replace(/[^a-z]/g, '');

test('every word appears once across all decks', () => {
  const words = cards.map((c) => c.word);
  assert.deepEqual(words.filter((w, i) => words.indexOf(w) !== i), []);
});
test('every card has at least five different bans that fit on screen', () => {
  const bad = cards.filter(({ word, bans }) => bans.length < 5 || new Set(bans).size !== bans.length || bans.some((b) => !b || b.length > 14) || word.length > 20);
  assert.deepEqual(bad, []);
});
test('no ban is the word itself or gives part of it away', () => {
  const bad = cards.flatMap(({ word, bans }) => bans.filter((b) => {
    const [w, x] = [squash(word), squash(b)];
    return w === x || (x.length > 3 && w.includes(x)) || (w.length > 3 && x.includes(w));
  }).map((b) => `${word}: ${b}`));
  assert.deepEqual(bad, []);
});
