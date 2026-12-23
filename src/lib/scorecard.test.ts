import test from 'node:test';
import assert from 'node:assert/strict';
import { repPaces, targetRange, runnaTargets, scoreSession, scorecard } from './scorecard.ts';

const day = (main: string) => ({ id: 'x', iso: '2026-10-21', date: '21 OCT', dow: 'WED', title: '5K pace · 5 × 1 km', type: 'QUALITY', duration: '', rpe: '7–8', blocks: [{ label: 'MAIN SET', items: [main] }] }) as never;
const entry = (o: Record<string, unknown>) => ({ date: '2026-10-21', kind: 'run', source: 'Strava', title: 'r', ...o }) as never;

test('repPaces reads the three rep formats', () => {
  assert.deepEqual(repPaces('0.8@4:52 0.8@4:51 0.8@5:16'), [292, 291, 316]);
  assert.deepEqual(repPaces('1.0@4:29 0.76@4:39 | 1.0@4:59'), [269, 279, 299]);
  assert.deepEqual(repPaces('4:37 / 4:37 / 4:33'), [277, 277, 273]);
});
test('targetRange from the main set', () => {
  assert.deepEqual(targetRange(day('5 × 1 km at 4:35–4:45/km, 2 min easy')), [275, 285]);
  assert.deepEqual(targetRange(day('4 × 1.2 km at 4:30/km, your JPM race pace')), [265, 275]);
});
test('verdicts', () => {
  const d = day('5 × 1 km at 4:35–4:45/km');
  assert.equal(scoreSession(d, entry({ reps: '1.0@4:17 1.0@4:38 1.0@4:15 1.0@4:26 1.0@4:36', rpe: 8 })).verdict, 'repeat');
  assert.equal(scoreSession(d, entry({ reps: '4:25 / 4:28 / 4:26 / 4:27 / 4:26', rpe: 8 })).verdict, 'hold');
  assert.equal(scoreSession(d, entry({ reps: '4:40 / 4:40 / 4:38 / 4:41 / 4:39' })).verdict, 'hit');
  assert.equal(scoreSession(d, entry({ reps: '4:35 / 4:40 / 4:45 / 4:50 / 4:55' })).verdict, 'repeat');
  assert.equal(scoreSession(d, entry({ stations: '4:03 · 1:57' })).verdict, 'logged');
});

const runna = (...items: string[]) => ({ title: 'Key run', blocks: [{ label: 'RUNNA · TEMPO', items: ['1.5km warm up at a conversational pace (no faster than 5:55/km)', ...items, '1.5km cool down at a conversational pace (or slower!)', 'Every rep at the written pace: not faster, and finish them all.'] }] }) as never;

test('runnaTargets reads single paces, ranges, repeats and mixed blocks; warm-up and cool-down are ignored', () => {
  assert.deepEqual(runnaTargets(['1.5km warm up at a conversational pace (no faster than 5:55/km)', '5km at 5:05/km (4:55-5:15/km), 150s walking rest']), [{ km: 5, lo: 295, hi: 315 }]);
  assert.equal(runnaTargets(['6 reps of:', '800m at 4:40/km (4:30-4:50/km), 90s walking rest', '1.2km cool down at a conversational pace (or slower!)']).length, 6);
  assert.deepEqual(runnaTargets(['Repeat the following 2x:', '1km at 5:20/km', '1km at 5:00/km', '90s walking rest']).map(t => (t.lo + t.hi) / 2), [320, 300, 320, 300]);
  assert.deepEqual(runnaTargets(['2 reps of:', '1.2km at 4:35/km, 120s walking rest', '400m at 4:15/km, 60s walking rest', '800m cool down at a conversational pace (or slower!)']).map(t => t.km), [1.2, 0.4, 1.2, 0.4]);
  assert.deepEqual(runnaTargets(['11km easy run at a conversational pace (no faster than 5:55/km). This is a limit, not a target']), []);
});
test('Runna key runs are judged rep by rep', () => {
  const tempo = runna('5km at 5:05/km (4:55-5:15/km), 150s walking rest');
  assert.equal(scoreSession(tempo, entry({ reps: '1@5:02 1@5:04 1@5:05 1@5:03 1@5:06' })).verdict, 'hit');
  assert.equal(scoreSession(tempo, entry({ reps: '1@5:02 1@5:04 1@5:05' })).verdict, 'repeat', 'cut short');
  assert.equal(scoreSession(runna('2 reps of:', '1.6km at 4:55/km (4:45-5:05/km), 120s walking rest'), entry({ reps: '1.6@4:45 1.6@4:38' })).verdict, 'hold', 'faster than written');
  // 2-1-1: each rep against its own pace, whether logged per rep or per km
  const mixed = runna('2km at 5:05/km, 120s walking rest', '1km at 4:50/km, 90s walking rest', '1km at 4:50/km, 90s walking rest');
  assert.equal(scoreSession(mixed, entry({ reps: '2@5:06 1@4:52 1@4:50' })).verdict, 'hit');
  assert.equal(scoreSession(mixed, entry({ reps: '1@5:06 1@5:04 1@4:52 1@4:50' })).verdict, 'hit');
  assert.equal(scoreSession(mixed, entry({ reps: '2@4:50 1@4:50 1@5:05' })).verdict, 'repeat');
});
test('without rep splits a session is logged, never judged on the whole-run average', () => {
  assert.equal(scoreSession(day('5 × 1 km at 4:35–4:45/km'), entry({ pace: '5:36/km' })).verdict, 'logged');
});
test('the afternoon simulation is judged on the HYROX log, the morning run on the run', () => {
  const pm = { title: 'HYROX Doubles simulation · 8 × 1 km', type: 'HYROX', duration: '', blocks: [{ label: 'FULL SIMULATION · CONTINUOUS', items: ['8 × (1 km at 4:20–4:30/km + the next station)'] }] };
  const am = { id: 'a', iso: '2026-12-22', date: '22 DEC', dow: 'TUE', title: 'Tempo 2-1-1 · 7 km', type: 'QUALITY', duration: '', rpe: '', blocks: [{ label: 'RUNNA · TEMPO', items: ['2km at 5:05/km'] }], pm };
  const logs = new Map([['2026-12-22', [entry({ date: '2026-12-22', kind: 'hyrox', reps: '1@4:33 1@4:19 1@4:51 1@4:46' }), entry({ date: '2026-12-22', kind: 'run', pace: '6:10/km' })]]]);
  const out = scorecard([am as never], logs);
  assert.deepEqual(out.map(s => [s.title, s.verdict]), [['HYROX Doubles simulation · 8 × 1 km', 'repeat'], ['Tempo 2-1-1 · 7 km', 'logged']]);
});
test('rep times are not read as paces', () => {
  assert.equal(scoreSession(day('6 × 400 m at 4:25–4:35/km'), entry({ reps: '1:49 / 1:51 / 1:52' })).verdict, 'logged');
});
