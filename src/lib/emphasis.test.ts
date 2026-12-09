import test from 'node:test';
import assert from 'node:assert/strict';
import { emphasise } from './emphasis.ts';

const strong = (t: string) => emphasise(t).filter(p => p.strong).map(p => p.text);

test('emphasise picks out sets, loads, distances and paces', () => {
  assert.deepEqual(strong('Sled push 4 × 25 m at 202 kg total, rest 2 min. Each 25 m unbroken in 55 sec or less.'), ['4 × 25 m', '202 kg', '2 min', '25 m', '55 sec']);
  assert.deepEqual(strong('SkiErg 4 × 500 m at 1:50/500 m or faster, rest 90 sec.'), ['4 × 500 m', '1:50/500 m', '90 sec']);
  assert.deepEqual(strong('A1 chest press 3 × 6–8 · A2 row 3 × 8–10.'), ['3 × 6–8', '3 × 8–10']);
  assert.deepEqual(strong('1.6km at 4:55/km (4:45-5:05/km), 120s walking rest'), ['1.6km', '4:55/km', '4:45-5:05/km', '120s']);
  assert.deepEqual(strong('Farmers carry with 2 × 32 kg at RPE 7–8'), ['2 × 32 kg', 'RPE 7–8']);
});

test('emphasise keeps the full text and leaves plain sentences alone', () => {
  const t = 'Run 1 at 4:30. No rest except Roxzone.';
  assert.equal(emphasise(t).map(p => p.text).join(''), t);
  assert.deepEqual(emphasise('Finish fresh.'), [{ text: 'Finish fresh.', strong: false }]);
  assert.deepEqual(emphasise(''), []);
});
