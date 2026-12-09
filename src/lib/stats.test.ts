import test from 'node:test';
import assert from 'node:assert/strict';
import { sessionStats, shortTitle, tidyDuration } from './stats.ts';

const s = (title: string, kind: string, duration: string, rpe: string, items: string[]) => ({ title, kind, duration, rpe, blocks: [{ label: 'X', items }] });

test('tidyDuration', () => {
  assert.equal(tidyDuration('30m–35m'), '30–35 min');
  assert.equal(tidyDuration('2h10m–2h20m'), '2h10–2h20');
  assert.equal(tidyDuration('1h0m–1h10m'), '1h00–1h10');
  assert.equal(tidyDuration('55 min'), '55 min');
  assert.equal(tidyDuration('50–55 min'), '50–55 min');
  assert.equal(tidyDuration('4:20–4:30 target'), '4:20–4:30 target');
  assert.equal(tidyDuration('Afternoon wave'), 'Afternoon wave');
});

test('shortTitle drops the trailing detail', () => {
  assert.equal(shortTitle('Easy Run · 5.5 km'), 'Easy Run');
  assert.equal(shortTitle('HYROX Doubles simulation · 8 × 1 km'), 'HYROX Doubles simulation');
  assert.equal(shortTitle('Lower strength · squat, lunge, hinge'), 'Lower strength');
  assert.equal(shortTitle('Taper strength touch'), 'Taper strength touch');
});

test('sessionStats reads the numbers from the session itself', () => {
  assert.deepEqual(sessionStats(s('Easy Run · 5.5 km', 'EASY', '30m–35m', '3–4', ['5.5km easy run at a conversational pace (no faster than 5:55/km).'])), ['5.5 km', '30–35 min', '≤ 5:55/km']);
  assert.deepEqual(sessionStats(s('HYROX Doubles simulation · 8 × 1 km', 'HYROX', '80–90 min', '9', ['8 × (1 km at 4:20–4:30/km + the next station'])), ['8 × 1 km', '80–90 min', '4:20–4:30/km']);
  assert.deepEqual(sessionStats(s('Treadmill HYROX · 5 rounds', 'HYROX', '55 min', '7–8', ['1 km treadmill at 11.1–11.8 kph (5:05–5:25/km), then straight into:'])), ['5 rounds', '55 min', '5:05–5:25/km']);
  assert.deepEqual(sessionStats(s('Mile Repeats · 5 km', 'QUALITY', '30m–35m', '7–8', ['1km warm up (no faster than 5:55/km)', '1.6km at 4:55/km (4:45-5:05/km), 120s walking rest'])), ['5 km', '30–35 min', '4:55/km']);
  assert.deepEqual(sessionStats(s('Lower strength · squat, lunge, hinge', 'STRENGTH', '50–55 min', '7–8', ['3 × 5 at your working load'])), ['50–55 min', 'RPE 7–8']);
  assert.deepEqual(sessionStats(s('Long Run · 23 km', 'LONG', '2h10m–2h20m', '3–5', ['23km at a conversational pace'])), ['23 km', '2h10–2h20', 'RPE 3–5']);
  assert.deepEqual(sessionStats(s('AIA HYROX Hong Kong · Pro Doubles · RACE', 'RACE', 'Afternoon wave', '9–10', ['A, sub-60: runs 34:56'])), ['RPE 9–10']);
  assert.deepEqual(sessionStats(s('Rest', 'REST', 'Rest', '0–1', ['No training.'])), []);
});
