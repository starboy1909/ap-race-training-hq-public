import type { Day, LoggedEntry } from './types.ts';
import { dateOf } from './dates.ts';
import { isKey } from './targets.ts';

export type Verdict = 'hit' | 'hold' | 'repeat' | 'logged';
export type Score = { date: string; title: string; target: string; actual: string; verdict: Verdict; reason: string };

const paceSec = (s: string) => { const m = s.match(/(\d):(\d\d)/); return m ? Number(m[1]) * 60 + Number(m[2]) : undefined; };
// "0.8@4:52 0.8@4:51" | "1.0@4:29 0.76@4:39 | 1.0@4:59" | "4:37 / 4:37 / 4:33"
export function repPaces(reps?: string): number[] {
  if (!reps) return [];
  return [...reps.matchAll(/(?:@|^|[\s/|])(\d:\d\d)(?=\s|$|\/|\|)/g)].map(m => paceSec(m[1])!).filter(Boolean);
}
export function targetRange(day: Pick<Day, 'blocks'>): [number, number] | undefined {
  const main = day.blocks?.find(b => /MAIN SET|ROUNDS|SIMULATION/.test(b.label))?.items.join(' ') ?? '';
  const m = main.match(/(\d:\d\d)[–-](\d:\d\d)\/km/); if (m) return [paceSec(m[1])!, paceSec(m[2])!];
  const one = main.match(/at (\d:\d\d)\/km/); if (one) { const p = paceSec(one[1])!; return [p - 5, p + 5]; }
  return undefined;
}

export type Target = { lo: number; hi: number; km?: number };
// Runna writes the main set as steps: "2km at 5:05/km", "1.6km at 4:55/km (4:45-5:05/km)", "6 reps of:", "Repeat the
// following 2x:". Where Runna gives a range it is always ±10 sec, so a single pace gets the same ±10.
export function runnaTargets(steps: string[]): Target[] {
  const out: Target[] = []; let group: Target[] = [], times = 1;
  const flush = () => { for (let i = 0; i < times; i++) out.push(...group); group = []; times = 1; };
  for (const step of steps) {
    const repeat = step.match(/^(\d+) reps of:|^Repeat the following (\d+)x:/i);
    if (repeat) { flush(); times = Number(repeat[1] ?? repeat[2]); continue; }
    if (/warm up|cool down|conversational/i.test(step)) { flush(); continue; }
    const m = step.match(/^([\d.]+)(km|m) at (\d:\d\d)\/km(?: \((\d:\d\d)[–-](\d:\d\d)\/km\))?/); if (!m) continue;
    const pace = paceSec(m[3])!;
    group.push({ km: Number(m[1]) / (m[2] === 'm' ? 1000 : 1), lo: m[4] ? paceSec(m[4])! : pace - 10, hi: m[5] ? paceSec(m[5])! : pace + 10 });
  }
  flush();
  return out;
}
export function targetsOf(day: Pick<Day, 'blocks'>): Target[] {
  const runna = day.blocks?.find(b => b.label.startsWith('RUNNA'));
  if (runna) return runnaTargets(runna.items);
  const r = targetRange(day); return r ? [{ lo: r[0], hi: r[1] }] : [];
}

// "1.6@4:45 1.6@4:38" -> 3.2 km; undefined when the reps carry no distance.
const repKms = (reps?: string): number[] => [...(reps ?? '').matchAll(/(\d+(?:\.\d+)?)@\d:\d\d/g)].map(m => Number(m[1]));
const sum = (a: number[]) => a.reduce((x, y) => x + y, 0);

// Which written rep each logged rep belongs to: one shared target, one to one, or by distance covered.
function assign(targets: Target[], paces: number[], kms: number[]): Target[] | undefined {
  if (targets.every(t => t.lo === targets[0].lo && t.hi === targets[0].hi)) return paces.map(() => targets[0]);
  if (targets.length === paces.length) return targets;
  if (kms.length !== paces.length || targets.some(t => !t.km)) return undefined;
  let at = 0;
  return kms.map(km => { const mid = at + km / 2; at += km; let end = 0; return targets.find(t => (end += t.km!) > mid) ?? targets[targets.length - 1]; });
}

const fmt = (s: number) => `${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, '0')}`;

export function scoreSession(day: Pick<Day, 'title' | 'blocks'>, entry: LoggedEntry): Score {
  const paces = repPaces(entry.reps), kms = repKms(entry.reps), targets = targetsOf(day);
  const avg = paces.length ? sum(paces) / paces.length : undefined;
  const actual = paces.length ? `${paces.map(fmt).join(' / ')} · avg ${fmt(avg!)}` : entry.pace ?? (entry.stations ? `stations ${entry.stations}` : entry.minutes ? `${Math.round(entry.minutes)} min` : 'logged');
  const bands = [...new Set(targets.map(t => `${fmt(t.lo)}–${fmt(t.hi)}`))].join(' · ');
  const base = { date: entry.date, title: day.title, target: bands ? `${bands}/km` : day.title, actual };
  // A whole-run average includes the warm-up and the rests, so without rep splits there is nothing to judge.
  if (!targets.length || !paces.length) return { ...base, verdict: 'logged', reason: 'No rep paces or no pace target to compare.' };
  // "1:49 / 1:51" is a 400 m time, not a pace per km.
  if (paces.some(p => p < 150)) return { ...base, verdict: 'logged', reason: 'Reps were logged as times, not paces.' };
  const plan = assign(targets, paces, kms);
  if (!plan) return { ...base, verdict: 'logged', reason: 'The logged splits do not line up with the written reps.' };
  const written = targets.every(t => t.km) ? sum(targets.map(t => t.km!)) : 0, done = sum(kms);
  if (written && done && done < written * 0.9) return { ...base, verdict: 'repeat', reason: `Stopped at ${Math.round(done * 10) / 10} of ${Math.round(written * 10) / 10} km of the main set; finish every rep before the pace moves.` };
  const off = paces.map((p, i) => p - (plan[i].lo + plan[i].hi) / 2);
  const fade = paces.length > 1 ? off[off.length - 1] - off[0] : 0;
  const fast = sum(paces.map((p, i) => p - plan[i].lo)) / paces.length < -3;
  const rpeOk = entry.rpe === undefined || entry.rpe <= 7;
  const allIn = paces.every((p, i) => p >= plan[i].lo - 3 && p <= plan[i].hi + 3);
  if (fade > 10) return { ...base, verdict: 'repeat', reason: fast ? `Rep 1 was faster than the band and the last rep was ${Math.round(fade)} sec/km slower: repeat the band with rep 1 at the slow end.` : `Last rep ${Math.round(fade)} sec/km slower than the first; repeat this pace.` };
  if (fast) return { ...base, verdict: 'hold', reason: `Faster than the target band${rpeOk ? '' : ' at RPE above 7'}; hold the band, race day confirms the next step.` };
  if (allIn && rpeOk) return { ...base, verdict: 'hit', reason: 'Every rep on target; next session of this type can be 5 sec/km faster after two weeks.' };
  return { ...base, verdict: 'hold', reason: allIn ? 'On target but RPE above 7; hold.' : 'Some reps outside the band; hold the pace.' };
}

// Newest first. Both sessions of a day count: a key run is judged on the run, a HYROX session on the HYROX log.
// The limit counts judged sessions, so days without rep splits never push a verdict off the list.
export function scorecard(days: Day[], index: Map<string, LoggedEntry[]>, limit = 8): Score[] {
  const out: Score[] = []; let judged = 0;
  const add = (s: Score) => { out.push(s); if (s.verdict !== 'logged') judged++; };
  for (const d of [...days].reverse()) {
    const logs = index.get(dateOf(d)); if (!logs) continue;
    const pick = (...kinds: string[]) => logs.find(x => kinds.includes(x.kind) && x.reps) ?? logs.find(x => kinds.includes(x.kind));
    if (d.pm?.type === 'HYROX') { const e = pick('hyrox'); if (e) add(scoreSession(d.pm, e)); }
    if (isKey(d)) { const e = d.type === 'QUALITY' ? pick('run') : pick('hyrox', 'run'); if (e) add(scoreSession(d, e)); }
    if (judged >= limit) break;
  }
  return out;
}
