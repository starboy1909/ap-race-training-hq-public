import test from 'node:test';
import assert from 'node:assert/strict';
import { sub60Gaps, seconds, clock } from './gaps.ts';

const model = [
  ['Runs · 8 × 1 km', '34:56 (4:22/km)', '39:23 (4:55/km)', 'a'], ['SkiErg · 1,000 m', '3:45', '4:12', 'b'],
  ['Sled push · 50 m at 202 kg', '1:55', '2:02 (Open load)', 'c'], ['Wall balls · 100', '3:05', '3:55', 'd'],
  ['Roxzone', '3:30', '4:19', 'e'], ['Total', '59:56', '1:08:42', 'f'],
];
test('seconds and clock', () => { assert.equal(seconds('1:08:42'), 4122); assert.equal(seconds('3:45'), 225); assert.equal(clock(526), '8:46'); assert.equal(clock(7), '0:07'); });
test('sub60Gaps ranks the parts by time to find and splits the total', () => {
  const g = sub60Gaps(model);
  assert.equal(clock(g.total.gap), '8:46'); assert.equal(clock(g.runs.gap), '4:27'); assert.equal(clock(g.roxzone.gap), '0:49');
  assert.equal(g.stationsGap, 27 + 7 + 50);
  assert.equal(g.drift, 267 + 84 + 49 - 526);
  assert.deepEqual(g.ranked.map(r => r.name), ['Wall balls', 'Roxzone', 'SkiErg', 'Sled push']);
  assert.equal(g.ranked[3].now, '2:02');
});
