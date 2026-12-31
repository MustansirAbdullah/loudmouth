import test from 'node:test';
import assert from 'node:assert/strict';
import { Game } from '../js/game.js';
import { DECKS } from '../js/cards.js';

function setUp(options = {}) {
  const clock = { ms: 0 };
  const heard = [];
  const game = new Game({ decks: DECKS, now: () => clock.ms, play: (name, detail) => heard.push(name === 'last' ? `last${detail}` : name), ...options });
  const wait = (ms) => { for (let t = 0; t < ms; t += 50) { clock.ms += 50; game.tick(); } };
  return { game, wait, heard };
}

for (const mode of ['open', 'blind']) {
  test(`a full ${mode} game: screens, clock, points and sounds`, () => {
    const { game, wait, heard } = setUp();
    const live = mode === 'blind' ? 'guard' : 'play';
    const reveal = () => { if (mode === 'blind') { assert.equal(game.screen, 'show'); wait(5000); game.resume(); } assert.equal(game.screen, live); };
    game.pickMode(mode);
    game.start();
    for (let turn = 0; turn < 6; turn++) {
      assert.equal(game.screen, 'seats');
      heard.length = 0;
      game.ready();
      wait(3000);
      reveal();
      assert.equal(game.left, 60000);
      for (const result of ['correct', 'correct', 'skip', 'skip', 'skip', 'skip']) { game[result](); reveal(); }
      wait(10000);
      const { word } = game.card;
      game.buzz();
      wait(20000); // arguing takes no time off the clock
      game.letGo();
      assert.equal(game.card.word, word);
      assert.equal(game.left, 50000);
      game.buzz(); game.counts(); reveal();
      game.pause();
      wait(20000);
      game.resume();
      assert.equal(game.left, 50000);
      wait(49950);
      assert.equal(game.screen, live);
      wait(50);
      assert.equal(game.screen, 'review');
      assert.deepEqual(heard, ['count', 'correct', 'correct', 'skip', 'skip', 'skip', 'skip', 'buzz', 'buzz', 'last0', 'last1', 'last2', 'time']);
      assert.equal(game.points, 2 - 1 - (mode === 'blind' ? 0 : 1));
      game.bank();
      if (turn < 5) { assert.equal(game.screen, 'score'); game.go('seats'); }
    }
    assert.equal(game.screen, 'win');
    assert.equal(heard.at(-1), 'win');
    assert.deepEqual(game.scores, mode === 'blind' ? [3, 3] : [0, 0]);
  });
}

test('no card repeats until the chosen decks run out, even after closing the app', () => {
  let { game } = setUp({ saved: { picked: ['Food'] } });
  const total = DECKS.Food.length;
  const words = [];
  for (let i = 0; i < total; i++) {
    if (i === 20) game = setUp({ saved: JSON.parse(JSON.stringify(game.toSave())) }).game;
    game.draw();
    words.push(game.card.word);
    assert.equal(game.card.bans.length, 5);
  }
  assert.equal(new Set(words).size, total);
  game.draw();
  assert.notEqual(game.card.word, words.at(-1));
});

test('a changed result changes the points', () => {
  const { game, wait } = setUp();
  game.start(); game.ready(); wait(3000); game.correct();
  assert.equal(game.points, 1);
  game.change(0); assert.equal(game.points, 0);
  game.change(0); assert.equal(game.points, -1);
});

test('the turns setting is even, saved, and Auto follows the players', () => {
  const { game } = setUp();
  assert.equal(game.turns, 6);
  game.step('turnLimit', 1); game.step('turnLimit', 1);
  assert.equal(game.turns, 4);
  const again = setUp({ saved: game.toSave() }).game;
  assert.equal(again.turns, 4);
  again.start(); again.turn = 3; again.bank();
  assert.equal(again.screen, 'win');
  for (let i = 0; i < 40; i++) again.step('turnLimit', 1);
  assert.equal(again.turns, 30);
  for (let i = 0; i < 40; i++) again.step('turnLimit', -1);
  assert.equal(again.turns, 6);
});

test('settings stay in range and one deck is always picked', () => {
  const { game } = setUp();
  for (let i = 0; i < 20; i++) { game.step('time', 1); game.step('skips', -1); game.step('players', 1, 0); }
  assert.deepEqual([game.time, game.skips, game.players[0], game.turns], [120, 0, 8, 16]);
  Object.keys(DECKS).forEach((d) => { if (game.picked.includes(d)) game.toggleDeck(d); });
  assert.equal(game.picked.length, 1);
});
