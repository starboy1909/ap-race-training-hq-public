import test from 'node:test';
import assert from 'node:assert/strict';
import { MENU, screenTitle, parentHash, sectionOf } from './menu.ts';
import { parseHash, toHash } from './route.ts';

test('every menu entry is a real route that round-trips and names itself', () => {
  const seen = new Set<string>();
  for (const g of MENU) for (const i of g.items) {
    const r = parseHash(i.hash);
    assert.equal(toHash(r), i.hash, i.label);
    assert.equal(screenTitle(r), i.label);
    assert.equal(parentHash(r), '#more');
    assert.ok(sectionOf(r), `${i.label} opens one section`);
    assert.ok(!seen.has(i.hash), `duplicate ${i.hash}`); seen.add(i.hash);
  }
});
test('main tabs have titles and no back arrow', () => {
  assert.equal(screenTitle(parseHash('#today')), 'Race HQ');
  assert.equal(screenTitle(parseHash('#calendar/2026-12-17')), 'Week');
  assert.equal(screenTitle(parseHash('#more/coach')), 'Coaching');
  assert.equal(parentHash(parseHash('#races')), undefined);
  assert.equal(sectionOf(parseHash('#more/coach')), undefined);
});
