import test from 'node:test';
import assert from 'node:assert/strict';
import { applyAdjust, adjustLocked, type HotelLibrary } from './adjust.ts';
import { sessionsOf, weekSessions, type Session } from './sessions.ts';

const lib: HotelLibrary = {
  lower: { title: 'Hotel strength A', kind: 'STRENGTH', duration: '45 min', blocks: [{ label: 'DUMBBELLS', items: ['Goblet squat 4 × 10'] }] },
  upper: { title: 'Hotel upper', kind: 'STRENGTH', duration: '40 min', blocks: [{ label: 'DUMBBELLS', items: ['Bench 4 × 8'] }] },
  hyrox: { title: 'Treadmill HYROX · 5 rounds', kind: 'HYROX', duration: '55 min', blocks: [{ label: '5 ROUNDS', items: ['1 km treadmill'] }] },
  light: { title: 'Hotel light', kind: 'HYROX', duration: '25 min', blocks: [{ label: 'EASY', items: ['Bike 10 min'] }] },
};
const run: Session = { slot: 'am', id: 'd', title: 'Easy Run · 11 km', kind: 'EASY', duration: '1h05m–1h10m', rpe: '3–4', blocks: [{ label: 'RUNNA · EASY RUN', items: ['11km easy run at a conversational pace'] }] };
const sleds: Session = { slot: 'pm', id: 'd-secondary', title: 'Sleds + ergs · race loads', kind: 'HYROX', duration: '60 min', rpe: '8', blocks: [{ label: 'A · SLEDS', items: ['Sled push 4 × 25 m at 202 kg total, rest 2 min.', 'Farmers carry 4 × 100 m with 2 × 32 kg.'] }] };
const lower: Session = { slot: 'pm', id: 'd-secondary', title: 'Lower strength · squat, lunge, hinge', kind: 'STRENGTH', duration: '50–55 min', blocks: [{ label: 'A · BACK SQUAT', items: ['3 × 5 at your working load'] }] };

test('no adjustment returns the plan untouched', () => {
  const r = applyAdjust([run, sleds], [], lib);
  assert.deepEqual(r.sessions, [run, sleds]); assert.deepEqual(r.notes, []);
});

test('shorter cuts run distance and sets but not loads', () => {
  const [a, b] = applyAdjust([run, sleds], ['shorter'], lib).sessions;
  assert.equal(a.title, 'Easy Run · 7.5 km');
  assert.ok(a.blocks[1].items[0].startsWith('7.5km easy run'));
  assert.equal(a.duration, '45m–50m');
  assert.equal(b.blocks[1].items[0], 'Sled push 3 × 25 m at 202 kg total, rest 2 min.');
  assert.equal(b.blocks[1].items[1], 'Farmers carry 3 × 100 m with 2 × 32 kg.');
  assert.equal(b.blocks[0].label, 'SHORTER TODAY');
});

test('hotel swaps gym sessions and keeps the run on the treadmill', () => {
  const [a, b] = applyAdjust([run, sleds], ['hotel'], lib).sessions;
  assert.equal(a.title, run.title); assert.equal(a.blocks[0].label, 'HOTEL GYM');
  assert.equal(b.title, 'Treadmill HYROX · 5 rounds'); assert.equal(b.id, 'd-secondary');
  assert.equal(applyAdjust([lower], ['hotel'], lib).sessions[0].title, 'Hotel strength A');
});

test('no sleds adds swaps only where sleds appear', () => {
  const r = applyAdjust([run, sleds], ['noSleds'], lib);
  assert.equal(r.sessions[0], run); assert.equal(r.sessions[1].blocks[0].label, 'NO SLEDS TODAY');
  assert.match(applyAdjust([run, lower], ['noSleds'], lib).notes[0], /nothing to swap/);
});

test('one session keeps hard HYROX over an easy run, and a key run over strength', () => {
  assert.equal(applyAdjust([run, sleds], ['one'], lib).sessions[0].title, sleds.title);
  const key: Session = { ...run, title: 'Mile Repeats · 5 km', kind: 'QUALITY' };
  assert.equal(applyAdjust([key, lower], ['one'], lib).sessions[0].title, key.title);
  assert.equal(applyAdjust([run, lower], ['one'], lib).sessions[0].title, lower.title);
});

test('flat caps effort; swap reverses the order', () => {
  const r = applyAdjust([run, lower], ['flat', 'swap'], lib);
  assert.equal(r.sessions[0].title, lower.title); assert.equal(r.sessions[0].rpe, '5 or less');
  assert.match(r.sessions[0].blocks[0].items[0], /10% lighter/);
});

test('adjustLocked on race days, rest days and the two days before a race', () => {
  const day = (iso: string, over = {}) => ({ id: 'x', iso, date: '', dow: 'THU', title: 'Easy', type: 'EASY', duration: '', rpe: '', ...over }) as never;
  assert.match(adjustLocked(day('2027-01-09', { race: true }), ['2027-01-09'])!, /Race day/);
  assert.match(adjustLocked(day('2027-01-07'), ['2027-01-09'])!, /Two days/);
  assert.match(adjustLocked(day('2027-01-08'), ['2027-01-09'])!, /Two days/);
  assert.equal(adjustLocked(day('2027-01-06'), ['2027-01-09']), undefined);
  assert.match(adjustLocked(day('2026-12-13', { type: 'REST' }), [])!, /Rest day/);
});

test('sessionsOf and weekSessions count afternoons', () => {
  const d = { id: 'a', iso: '2026-12-15', date: '', dow: 'TUE', title: 'Easy Run · 11 km', type: 'EASY', duration: '60 min', rpe: '3', blocks: [], pm: { title: 'Lower', type: 'STRENGTH', duration: '50 min', blocks: [] } } as never;
  const r = { id: 'b', iso: '2026-12-13', date: '', dow: 'SUN', title: 'Rest', type: 'REST', duration: 'Rest', rpe: '0' } as never;
  assert.equal(sessionsOf(d).length, 2); assert.equal(sessionsOf(d)[1].id, 'a-secondary');
  assert.deepEqual(weekSessions([d, r], { a: true }), { done: 1, total: 2 });
});
