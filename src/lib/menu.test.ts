import test from 'node:test';
import assert from 'node:assert/strict';
import { MENU, screenTitle, parentHash, sectionOf, groupOf } from './menu.ts';
import { parseHash, toHash } from './route.ts';

test('every menu entry is a real route that round-trips and belongs to its group', () => {
  const seen = new Set<string>();
  for (const g of MENU) for (const i of g.items) {
    const r = parseHash(i.hash);
    assert.equal(toHash(r), i.hash, i.label);
    assert.equal(groupOf(r)?.group, g.group);
    assert.equal(screenTitle(r), g.group);
    assert.equal(parentHash(r), '#more');
    assert.ok(sectionOf(r), `${i.label} opens one section`);
    assert.ok(!seen.has(i.hash), `duplicate ${i.hash}`); seen.add(i.hash);
  }
  assert.equal(MENU.length, 5);
});
test('main tabs have titles, no group and no back arrow', () => {
  assert.equal(screenTitle(parseHash('#today')), 'Today');
  assert.equal(screenTitle(parseHash('#calendar/2026-12-17')), 'Week');
  assert.equal(screenTitle(parseHash('#more/coach')), 'Coaching');
  assert.equal(parentHash(parseHash('#races')), undefined);
  assert.equal(groupOf(parseHash('#profile')), undefined);
  assert.equal(sectionOf(parseHash('#more/coach')), undefined);
});
