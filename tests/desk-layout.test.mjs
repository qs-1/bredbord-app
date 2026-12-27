// Where the card and the buttons on it stand. The scope's card had grown longer than the screen: Delete, Duplicate and
// Rotate stood off the top of it, so a scope couldn't be taken off the desk.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  CARD_ASIDE,
  cardGoes,
  cardStops,
  isAside,
  isSideways,
  RAIL_BUTTON,
  roomUnderRail,
} from '../src/desk-layout.ts';

/** A phone's desk between its bar and its tools, and how tall a card can be on it, as Workbench.tsx has them. */
function phone(width, height, running = false) {
  const desk = height - 52 - 60;
  const sideways = isSideways(width, height);
  const strip = running ? 54 : 0;
  const under = roomUnderRail(desk, 4, sideways);
  const top = (card) => 12 + card + strip + (sideways ? 1 : 4) * RAIL_BUTTON;
  return { desk, sideways, top, most: desk - 12 - (running ? 62 : 8), room: under - strip };
}

const cards = {
  resistor: { usual: 226, whole: 226, least: 126 },
  chip: { usual: 174, whole: 380, least: 126 },
  'scope with four channels': { usual: 690, whole: 700, least: 106 },
};

test('the buttons are on the desk with any card part open, upright and on its side', () => {
  for (const [name, card] of Object.entries(cards))
    for (const [w, h] of [
      [375, 812],
      [812, 375],
      [360, 640],
    ])
      for (const running of [false, true]) {
        const at = phone(w, h, running);
        const [shut, rest, full = rest] = cardStops({ ...card, ...at });
        const said = `${name}, ${w} × ${h}${running ? ', running' : ''}`;
        assert.equal(shut, 0, said);
        assert.ok(at.top(rest) <= at.desk, said);
        // The rest of it is a drag away.
        assert.equal(full, Math.min(card.whole, at.most), said);
      }
});

test('a card that fits stops where it did', () => {
  const at = phone(375, 812);
  assert.deepEqual(cardStops({ ...cards.resistor, ...at }), [0, 226]);
  assert.deepEqual(cardStops({ ...cards.chip, ...at }), [0, 174, 380]);
  // A little taller as drawn than was reckoned: one stop, with all of it.
  assert.deepEqual(cardStops({ ...at, usual: 200, whole: 215, least: 126 }), [0, 215]);
  // And one that was reckoned taller than it is.
  assert.deepEqual(cardStops({ ...at, usual: 200, whole: 190, least: 126 }), [0, 200]);
});

test('with hardly any room, a card still shows a setting', () => {
  assert.deepEqual(cardStops({ usual: 226, whole: 226, least: 126, most: 180, room: 40 }), [0, 126, 180]);
});

test('with no buttons on it, as when a circuit is played, a card has the room they’d take', () => {
  assert.equal(roomUnderRail(600, 0, false), 576);
  assert.equal(roomUnderRail(263, 0, true), 239);
});

test('an upright phone with its keyboard up isn’t on its side', () => {
  assert.equal(isSideways(812, 375), true);
  assert.equal(isSideways(375, 812), false);
  assert.equal(isSideways(375, 360), false);
});

test('on its side the card stands beside the desk, and only where that leaves the desk room', () => {
  for (const [w, h] of [
    [812, 375],
    [640, 360],
    [915, 412],
  ]) {
    assert.ok(isAside(w, h), `${w} × ${h}`);
    assert.ok(w - CARD_ASIDE >= 240, `${w} × ${h}`);
  }
  for (const [w, h] of [
    [375, 812],
    [568, 320],
    // An upright phone with its keyboard up.
    [375, 400],
  ])
    assert.ok(!isAside(w, h), `${w} × ${h}`);
});

// A resistor that had just been put down was let go of a moment later, and its card never came up: the hint about
// putting it down was still fading, so the card was shut, and shutting it lets go.
test('a part that has just been put down keeps its card', () => {
  assert.equal(cardGoes(false, 0, 1), null, 'selected, with the hint still there');
  assert.equal(cardGoes(true, 0, 1), 1, 'the hint is gone');
});

test('the card makes way for the parts list and for something being put down', () => {
  assert.equal(cardGoes(false, 1, 1), 0);
  assert.equal(cardGoes(false, 2, 2), 0);
});
