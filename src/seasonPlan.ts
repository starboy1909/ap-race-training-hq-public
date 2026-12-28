import type { Day } from './trainingHistory';
import track from './data/track.json';
import runna from './data/runna.json';

// Performance season from 6 October 2026. Every future day is generated here from one
// ranked race calendar and one week table, so season-level rules (tapers, long-run spacing,
// travel minimums) live in one place instead of date patches.
export const CUTOVER = '2026-10-06';

export const RACE_DATES = {
  jpm: '2026-11-05',
  rmac: '2026-11-08',
  guangzhou: '2026-11-22',
  hongKong: '2027-01-09',
  schkm: '2027-01-17',
  bangkok: '2027-02-13',
  osaka: '2027-02-28',
  taipei: '2027-03-13',
  nagoya: '2027-04-17',
} as const;

// A races get a taper and long-run spacing check in scripts/verify-training-plan.mjs.
// Taipei (13 days after Osaka) is a finish-strong race, not an A race: Osaka comes first.
// Nagoya (17 Apr) is an A race with its own taper (approved 29 Oct).
export const A_RACES: string[] = [RACE_DATES.jpm, RACE_DATES.hongKong, RACE_DATES.schkm, RACE_DATES.bangkok, RACE_DATES.osaka, RACE_DATES.nagoya];

export const travelWindows: [string, string][] = [
  ['2026-09-25', '2026-09-27'], ['2026-10-09', '2026-10-12'],
  ['2026-11-28', '2026-12-14'], ['2026-12-24', '2026-12-28'], ['2027-03-12', '2027-03-15'],
  ['2027-04-16', '2027-04-19'],
];
export const isTravel = (iso: string) => travelWindows.some(([a, b]) => iso >= a && iso <= b);

export const seasonGoals = [
  ['1', '9 Jan · AIA HYROX Hong Kong Pro Doubles', 'Sub-60 (Amar, 9 Dec). Guangzhou on 22 Nov was 1:08:42 in Open Doubles, so this needs 8:46 off at heavier loads: runs at 4:22/km, stations 21:30, roxzone 3:30. Simulations so far: runs 38:08 on 17 Dec, then 36:48 on 22 Dec off longer rests, against 34:56; your half of the stations 16:40 and 16:30 against 10:45. Honest read: sub-60 is unlikely on 9 Jan, and planned as a real attempt anyway. The 31 Dec rehearsal picks the race plan: A sub-60, B sub-1:03, C sub-1:06.'],
  ['2', '13 Feb · BYD HYROX Bangkok Pro Doubles', 'Second sub-60 attempt with its own taper. Heat costs 5–10 sec/km, so the stations have to carry more of it.'],
  ['3', '17 Apr · HYROX Nagoya Pro Doubles', 'Third sub-60 attempt, with a four-week two-a-day build after Taipei. The most likely of the three.'],
  ['4', '17 Jan · Standard Chartered Hong Kong Marathon', 'Raced 8 days after HYROX Hong Kong (Amar, 21 Nov). Target 4:20–4:30 on a hilly course; stretch is beating the 4:23:56 PB. HYROX training comes back first afterwards.'],
  ['5', '28 Feb · Osaka Marathon', 'Finish strong, six weeks after the Hong Kong Marathon. Target 4:15–4:25; stretch is beating the 4:23:56 PB. Runs follow Runna as written.'],
  ['6', '13 Mar · HYROX Taipei Pro Doubles', 'Finish strong 13 days after Osaka. No time target; Osaka comes first.'],
];

export const performanceMarkers = [
  ['Back squat', '70 kg × 4 and × 5 on 23 Dec (60 kg × 5 in October)', '80 kg × 5 by Hong Kong', 'Working sets 4 × 5 from 60 kg; +2.5 kg a week when every set is clean with 2 reps in reserve'],
  ['Romanian deadlift', '50 kg × 5 × 2 on 23 Dec; 40 kg × 10 / 8 / 8 on 15 Dec', '60 kg × 8 by Hong Kong', 'Build 40 kg to 3 × 8, then +2.5 kg a week'],
  ['Sandbag lunge, 30 kg', '50 m in 2:45 (17 Dec) and 2:40 (22 Dec) in the simulations. Run 8 after them: 5:48/km, then 4:46/km', '50 m unbroken in 1:10', 'Lower-strength day and every simulation'],
  ['Wall balls, 9 kg', 'Sets of 50 and 32 on 16 Dec: December target met. 50 in 2:32 (17 Dec) and 2:22 (22 Dec) in the simulations', '2 × 50 unbroken', '30 + 20, then 5 more reps in the first part each week'],
  ['Roxzone', '4:19 at Guangzhou (22 Nov, Open Doubles). In the simulations, about 12 min (17 Dec) and 18 min (22 Dec) passed between runs and stations', '3:30 in Pro Doubles', 'Friday roxzone drills; timed transitions in every HYROX session'],
  ['Threshold pace', '4:53–5:04/km for four of five km (14 Dec tempo)', '4:45–4:50/km by March', '5 sec/km faster every two weeks when all reps land at RPE 7 or less'],
  ['5K', '27:05 for 5.6K at JPM on 5 Nov 2026, in heat (25:27 in 2025); 21 Oct 5 × 1 km averaged 4:26 at RPE 8', 'Sub-21 by spring 2027, back toward the 20:55 PB', 'October 5K block, then a time trial after Osaka'],
];

export const paceGuide = [
  ['Recovery', '6:30–7:10/km', 'RPE 2–3 · full sentences'],
  ['Easy / long', 'Heart rate under 150. Runs the site plans: no faster than 5:40. Runna runs, to Osaka: the limit on the session, now no faster than 5:50/km', 'RPE 3–4 · a limit, not a target. Runna moves its limit to 5:45 on 20 Jan and 5:40 on 8 Feb. Heart rate decides: 11 km at 5:35 on the treadmill held 132 on 21 Dec, while a hilly 11 km on 15 Dec went over 170'],
  ['Marathon', 'Runs follow Runna: 12 km at 5:20/km on 26 Dec, 3 × 1.6 km at 5:35/km on 12 Jan', 'Back off to 5:45–6:00/km if effort goes above RPE 7. Your real marathons were 6:15–6:28/km, so the 17 Jan race plan stays 4:20–4:30'],
  ['Threshold / tempo', '4:55–5:05/km (11.8–12.2 kph)', 'RPE 7 · from your Sep 2026 reps (4:54–5:07). 5 sec/km faster every two weeks when all reps land at RPE 7 or less'],
  ['Intervals / 5K pace', '4:35–4:45/km (12.6–13.1 kph)', 'RPE 8 · 400 m–1.6 km reps, walking recoveries as in Runna. 21 Oct benchmark 4:26 avg at RPE 8, but JPM on 5 Nov was 4:51/km, so the band stays'],
  ['Compromised HYROX km', '4:20–4:30/km for sub-60 (Guangzhou averaged 4:55, the simulations 4:46 and 4:36)', 'RPE 8 · run 1 at 4:30. First 200 m controlled after sleds, then settle'],
];

// Sub-60 Pro Doubles model (Amar, 9 Dec) beside the Guangzhou Open Doubles splits of 22 Nov.
// Team times. Columns: part, sub-60 target, Guangzhou, where the time comes from.
export const sub60Model = [
  ['Runs · 8 × 1 km', '34:56 (4:22/km)', '39:23 (4:55/km)', 'The biggest gap: 4:27. Thursday simulations and rounds run at 4:20–4:30 off every station'],
  ['SkiErg · 1,000 m', '3:45', '4:12', '500 m reps at 1:50 or faster on sled-and-erg day'],
  ['Sled push · 50 m at 202 kg', '1:55', '2:02 (Open load)', '25 m lengths unbroken in 55 sec'],
  ['Sled pull · 50 m at 153 kg', '2:55', '3:39 (Open load)', '25 m lengths in 85 sec; the largest station gap'],
  ['Burpee broad jump · 80 m', '2:15', '2:43', '20 m in 34 sec, steady jumps, no standing rest'],
  ['Row · 1,000 m', '3:55', '4:24', '500 m reps at 1:55 or faster'],
  ['Farmers carry · 200 m', '1:20', '1:32', '100 m unbroken in 40 sec with 2 × 32 kg'],
  ['Sandbag lunge · 100 m', '2:20', '2:40', '50 m unbroken at 30 kg on lower day'],
  ['Wall balls · 100', '3:05', '3:55', 'Your 50 in two sets, then unbroken'],
  ['Roxzone', '3:30', '4:19', 'Run end to first rep in 20 sec or less, every transition'],
  ['Total', '59:56', '1:08:42', 'Runs 4:27 · stations 3:37 · roxzone 0:49'],
];

export const runnaLessons = [
  ['Kept', 'Runna session library', 'Tempo 3-2-1, Broken Miles, Drop Set, Over/Unders, On/Off Ks and Mile Repeats rotate on Wednesdays.'],
  ['Kept', 'Pace ranges with a ceiling', 'Every rep has a target and a ±10 sec range; easy runs say “no faster than 5:50/km”.'],
  ['Kept', 'Walking recoveries', '60–180 sec walking rest between reps, as Runna prescribed.'],
  ['Kept', 'Taper 400s', 'Short 400 m reps just faster than goal pace before JPM, Hong Kong and Bangkok.'],
  ['Kept', 'Race-practice long runs', 'Marathon-pace blocks inside Osaka long runs (22 Nov, 24 Jan).'],
  ['Changed', 'Long-run peak', 'Runna planned 28–34 km runs that stopped at 9–22 km. The Osaka peak is 24 km, which you can complete.'],
  ['Changed', 'Marathon pace', 'Runna set 5:05–5:30/km; Kerry was 6:28/km. Osaka pace is 6:00–6:10/km.'],
  ['Changed', 'Rep pacing', 'You ran Runna reps 20–30 sec/km faster than prescribed and faded late. Rep 1 now starts at the slow end of the range.'],
];

export const scheduleChangePolicy = [
  ['Train as written', 'Do the published session and aim for its target numbers. Log loads, splits and RPE. Optional extras stay optional; the primary session does not.'],
  ['One gate', 'Pain that changes how you move, illness or fever: stop, swap to easy bike if comfortable, and reassess the next day. Anything else: train.'],
  ['Sleep, HRV, Body Battery', 'From the private Garmin import. They feed the weekly review. They do not change today’s session on their own.'],
  ['Weekly review', 'Every Sunday: compare targets with actuals and make one decision for next week (progress, hold or repeat). No mid-week patching.'],
];

const block = (label: string, items: string[]) => ({ label, items });
type Spec = Partial<Day>;

const gate = 'Train as written. Only pain that changes how you move, illness or fever changes the session.';

// ---------- session builders ----------
type Level = 'full' | 'reduced' | 'taper';
function lower(level: Level, note?: string): Spec {
  if (level === 'taper') return { title: 'Taper strength touch', type: 'STRENGTH', duration: '30 min', rpe: '5', blocks: [block('FAMILIAR LOADS ONLY', ['Warm-up 8 min bike + 2 ramp sets.', 'Back squat 3 × 3 at your current working load, fast and crisp.', 'RDL 2 × 5 · bent-knee calf raise 2 × 12 · tibialis raise 2 × 20.', 'Leave 3–4 reps in reserve. No lunges, no new exercises.'])] };
  const s = level === 'full' ? 4 : 3, a = level === 'full' ? 3 : 2;
  return { title: 'Lower strength · squat, lunge, hinge', type: 'STRENGTH', duration: level === 'full' ? '65–75 min' : '50–55 min', rpe: '7–8', note, blocks: [
    block('WARM-UP · 8 MIN', ['Easy bike 5 min, then ankle rocks, bodyweight squats and hinges × 8.', '2–3 ramp sets before the first squat set; they do not count as work sets.']),
    block('A · BACK SQUAT', [`${s} × 5 at your working load, rest 2½–3 min, 2 reps in reserve.`, 'Working sets at 60 kg (your 5 Oct top set was 70 kg × 3). Ramp 40 × 5, 50 × 3 first. Every week all sets are clean with 2 in reserve, add 2.5 kg. Target: 80 kg × 5 by Hong Kong.', 'Straight sets at one load, not a ramp to a top set. No extra front-squat sets: the lunges cover that work.']),
    block('B · SANDBAG WALKING LUNGE · RACE IMPLEMENT', [`${a} × 25 m with the 30 kg sandbag (or 2 × 15 kg dumbbells), rest 90 sec.`, 'Legal reps: back knee touches, full lockout. Progress to 2 × 50 m unbroken by December.', 'Your 5 Oct split squat used 2 × 15 kg = 30 kg total, the same as the race sandbag, so the load is right.']),
    block('C · HINGE', [`Romanian deadlift ${a} × 8, rest 2 min. Start at 40 kg; once all sets reach 8 clean reps, +2.5 kg a week. Target 60 kg × 8.`, `Lying leg curl ${a} × 10–12 at about 46 kg. Same load every set; 53 kg dropped off by set 3 on 5 Oct.`]),
    block('D · CALF & SHIN', [`Bent-knee calf raise ${a} × 15 at 25 kg · standing calf raise ${a} × 15 at 50 kg (20 reps at 20 kg and 40 kg was too light) · tibialis raise 2 × 25–30.`, 'Dead bug 2 × 8/side.']),
  ] };
}

function upper(level: Level): Spec {
  const s = level === 'full' ? 4 : 2;
  return { title: 'Upper strength + wall balls', type: 'STRENGTH', duration: level === 'full' ? '60–70 min' : '40 min', rpe: level === 'full' ? '7–8' : '5–6', blocks: [
    block('A · PUSH / PULL', [`A1 chest press ${s} × 6–8 · A2 chest-supported row ${s} × 8–10. Rest 90 sec after each exercise; 2 reps in reserve.`, `B1 lat pulldown ${level === 'full' ? 3 : 2} × 10 · B2 seated shoulder press ${level === 'full' ? 3 : 2} × 8.`]),
    block('B · WALL BALLS · 9 KG TO 3 M', [level === 'full' ? 'Race-format sets at the end of the session: Oct 4 × 20 · Nov 3 × 25 · Dec 25 + 25 + 15 · then 35 + 15. Rest 60 sec.' : 'Wall balls 2 × 15, smooth and legal.', 'Every rep must hit the target with full squat depth. Breathe on the throw, never hold a rep at the bottom.']),
    block('C · GRIP & TRUNK', [level === 'full' ? 'Farmers carry 3 × 50 m with 2 × 32 kg, rest 60 sec.' : 'Farmers carry 2 × 50 m with 2 × 32 kg.', 'Pallof press 2 × 10/side · side plank 2 × 30 sec/side.']),
  ] };
}

function easy(km: number, extra?: string): Spec {
  return { title: `Easy run · ${km} km`, type: 'EASY', duration: `${Math.round(km * 6)}–${Math.round(km * 6.7)} min`, rpe: '3–4', blocks: [block('RUN', [`${km} km at a conversational pace, no faster than 5:50/km. This is a limit, not a target.`, extra ?? 'Finish with 4 × 20 sec relaxed strides, 60 sec walk between.'])] };
}

// Runna-style finishes for the Tuesday easy run in build weeks.
const easyRolling = (km: number) => easy(km, 'Finish with Rolling 400s: 4 × (400 m at 5:00/km + 400 m at 5:50/km), continuous.');
const easyProgressive = (km: number) => ({ ...easy(km, 'Progressive finish: the last 3 km at 5:40, 5:25 and 5:10/km. Stop the build if breathing gets ragged.'), title: `Progressive run · ${km} km` });

function racePractice(km: number, blocks: string): Spec {
  return { ...long(km, 'Race-practice long run, Runna-style. Fuel 30–60 g carbohydrate an hour from 45 min, exactly as in Osaka.'), title: `Race-practice long run · ${km} km`, blocks: [block('LONG RUN', [blocks, 'Marathon pace 6:00–6:10/km (9.8–10.0 kph). Everything else at a conversational pace, no faster than 5:50/km.', 'Counts as done at 80% of the distance. If you stop short, repeat this run next week rather than moving up.'])] };
}

function long(km: number, note?: string): Spec {
  return { title: `Long run · ${km} km`, type: 'LONG', duration: `${Math.round(km * 6)}–${Math.round(km * 6.6)} min`, rpe: '3–4', note: note ?? 'Osaka build. Fuel 30–60 g carbohydrate an hour from 60 min onwards, the same products you will use in Osaka.', blocks: [block('LONG RUN', [`${km} km at 6:00–6:40/km. Keep the first 3 km at the slow end.`, km >= 20 ? 'Cap at 2 h 40 min. If you get there before the distance, stop: time on feet is the point.' : 'Even effort throughout; no fast finish.'])] };
}

const keyRuns = {
  jpm800: { title: '5K pace · 6 × 800 m', duration: '50 min', main: ['6 × 800 m at 4:40–4:50/km, 2 min easy jog between.', 'Aim for even reps. If the last two are faster than the first two, next week starts 5 sec/km faster.'] },
  jpm1k: { title: '5K pace · 5 × 1 km · JPM benchmark', duration: '55 min', main: ['5 × 1 km at 4:35–4:45/km, 2 min easy jog between. Rep 1 at 4:45; bring the others down only if it felt controlled.', 'Benchmark for JPM. Record every rep and the average. Average 4:35 or faster at RPE 8 or less: race at 4:30/km. Average 4:36–4:42: race at 4:32/km. Slower: race at 4:35 and close hard.'] },
  jpmRace: { title: 'JPM race pace · 4 × 1.2 km', duration: '55 min', main: ['4 × 1.2 km at 4:30/km, your JPM race pace from the 21 Oct benchmark (4:26 average at RPE 8), 2 min easy jog between.', 'Run it on the road or the track, not the treadmill: JPM is on the road. Rehearse the start: the first 400 m of rep 1 no faster than 4:30. 4.8 km at race pace in total. If rep 4 is more than 5 sec/km slower than rep 1, race at 4:32.'] },
  thr3x10: { title: 'Threshold · 3 × 10 min', duration: '60 min', main: ['3 × 10 min at 4:55–5:05/km (11.8–12.2 kph), 2 min walking rest between.', 'Even splits. Progress 5 sec/km every two weeks when all reps land at RPE 7 or less.'] },
  thr2x15: { title: 'Threshold · 2 × 15 min', duration: '60 min', main: ['2 × 15 min at threshold, 3 min easy jog between.', 'Same pace rule as 3 × 10. Second rep no slower than the first.'] },
  thr4x8: { title: 'Threshold · 4 × 8 min', duration: '60 min', main: ['4 × 8 min at threshold, 90 sec easy jog between.', 'Short recoveries are the progression; keep the pace from the last 3 × 10.'] },
  thr3x8: { title: 'Threshold · 3 × 8 min', duration: '50 min', main: ['3 × 8 min at threshold, 2 min easy jog between. Sharp, not heavy.'] },
  thrDeload: { title: 'Threshold · 2 × 8 min', duration: '45 min', main: ['2 × 8 min at threshold, 3 min easy jog between. Deload: hold pace, cut volume.'] },
  mp: { title: 'Marathon pace · 3 × 3 km', duration: '75 min', main: ['3 × 3 km at 6:00–6:10/km, 1 km easy between.', 'Practise race fuelling: one gel before the first block.'] },
  thrMp: { title: 'Threshold + marathon pace', duration: '70 min', main: ['2 × 10 min at threshold, then 4 km at 6:00–6:10/km.', 'Run the marathon-pace block on tired legs; that is the point.'] },
  tempo321: { title: 'Tempo 3-2-1', duration: '55 min', main: ['3 km at 5:05/km (4:55–5:15), 3 min walking rest.', '2 km at 4:55/km (4:45–5:05), 2 min walking rest.', '1 km at 4:50/km (4:40–5:00).', 'Each block a little faster than the last; never faster than the bottom of its range.'] },
  brokenMiles: { title: 'Broken Miles', duration: '55 min', main: ['3 × (1.2 km at 4:45/km (4:35–4:55), 2 min walking rest + 400 m at 4:30/km (4:20–4:40), 60 sec walking rest).', 'Rep 1 at the slow end of the range.'] },
  dropSet: { title: 'Drop Set', duration: '55 min', main: ['2 × 1 km at 4:50/km · 2 × 800 m at 4:45 · 2 × 600 m at 4:35 · 2 × 400 m at 4:30. 90 sec walking rest after each.', 'Each step gets shorter and slightly faster. Do not run the 1 km reps faster than 4:45.'] },
  overUnders: { title: 'Over and Unders · 1 km', duration: '50 min', main: ['3 × (1 km at 5:30/km + 1 km at 4:55/km), continuous, then 90 sec walking rest between sets.', 'The 5:30 km is still work. Do not jog it.'] },
  onOffKs: { title: 'On/Off Ks', duration: '50 min', main: ['3 × (1 km at 5:25/km + 1 km at 4:50/km), continuous, 90 sec walking rest between sets.', 'Smooth and controlled; a gentle return to faster running.'] },
  mileRepeats: { title: 'Mile Repeats · 3 × 1.6 km', duration: '55 min', main: ['3 × 1.6 km at 4:45/km (4:35–4:55), 2 min walking rest.', 'Your 2025 mile reps started at 4:14 against a 4:50 target and faded. Rep 1 at 4:50 this time.'] },
  taper400s: { title: 'Taper 400s', duration: '35 min', main: ['6 × 400 m at 4:30/km, just faster than goal pace, 90 sec walking rest.', 'Snappy, relaxed, finish fresh. Nothing extra.'] },
  vo2: { title: 'Speed · 6 × 3 min', duration: '55 min', main: ['6 × 3 min at 5K pace (4:40–4:50/km to start), 2 min easy jog between.', 'Keeps 5K speed alive between HYROX blocks.'] },
} as const;
type KeyRun = keyof typeof keyRuns;
function key(kind: KeyRun): Spec {
  const k = keyRuns[kind];
  return { title: k.title, type: 'QUALITY', duration: k.duration, rpe: kind === 'thrDeload' || kind === 'taper400s' ? '6–7' : '7–8', blocks: [block('WARM-UP', ['2 km at a conversational pace (no faster than 5:50/km), then 4 × 20 sec strides and 90 sec walking rest.']), block('MAIN SET', [...k.main, 'Rep 1 starts at the slow end of its range. If your last rep is more than 10 sec/km slower than your first, repeat this pace next time.']), block('COOL-DOWN', ['1.5 km at a conversational pace (or slower). Log each rep split and RPE.'])] };
}

// HYROX Pro Doubles stations at your share (half the team volume) and full race loads.
// Logged best sets of 253 kg push and 215 kg pull already exceed race loads (202 / 153 kg).
const STATION_PAIRS = [
  'SkiErg 500 m + sled push 2 × 12.5 m at 202 kg total',
  'Sled pull 2 × 12.5 m at 153 kg total + burpee broad jump 40 m',
  'Row 500 m + farmers carry 100 m with 2 × 32 kg',
  'Sandbag lunge 50 m at 30 kg + wall balls 50 at 9 kg (split as needed: 25 + 25)',
  'Sandbag lunge 25 m + wall balls 25 (late-race durability round)',
  'Burpee broad jump 20 m + wall balls 25',
];
type HyroxMode = 'build' | 'sim' | 'rehearsal' | 'touch';
function hyrox(mode: HyroxMode, rounds = 4, rest = '2 min'): Spec {
  if (mode === 'touch') return { title: 'HYROX touch · race pace, short', type: 'HYROX', duration: '35 min', rpe: '6', blocks: [block('SHARPEN', ['10 min easy jog + drills.', '2 × (500 m at race pace + sled push 12.5 m at 202 kg + 10 wall balls). Rest 3 min.', 'Finish fresh. This is a reminder for the legs, not training.'])] };
  if (mode === 'rehearsal') return { title: 'HYROX race-pace rehearsal · 4 rounds', type: 'HYROX', duration: '50 min', rpe: '7', blocks: [block('PREP', ['10 min easy + 2 light sled lengths.']), block('4 ROUNDS · FULL RECOVERY', ['Each round: 1 km at planned race pace + one station at race load and your race share: push 25 m, pull 25 m, lunges 50 m, wall balls 50.', 'Rest 3 min between rounds. Practise the exact changeovers and Roxzone lines you will use.']), block('FINISH', ['Cool-down 8 min. Confirm the race station split with your partner.'])] };
  if (mode === 'sim') return { title: 'HYROX Doubles simulation · 8 × 1 km', type: 'HYROX', duration: '85–95 min', rpe: '8', note: 'Partner session if possible; solo works too (do your race share of each station).', blocks: [block('PREP', ['15 min easy + one light length of each sled.']), block('FULL SIMULATION · CONTINUOUS', ['8 × (1 km at 5:10–5:30/km + the next station in race order at your Doubles share and race load): ski 500 m, push 25 m, pull 25 m, BBJ 40 m, row 500 m, farmers 100 m, lunges 50 m, wall balls 50.', 'No rest except Roxzone. Time every run, station and transition.']), block('AFTER', ['Cool-down 10 min. Compare with Delhi (1:27:54): where did the minutes go? That sets next week’s focus.'])] };
  const pairs = STATION_PAIRS.slice(0, rounds);
  return { title: `HYROX · ${rounds} rounds, race loads`, type: 'HYROX', duration: `${45 + rounds * 7}–${55 + rounds * 7} min`, rpe: '7–8', blocks: [
    block('PREP', ['10 min easy jog + one light length of each sled.']),
    block(`${rounds} ROUNDS · REST ${rest.toUpperCase()}`, [
      `Each round: 1 km run at 5:10–5:30/km, then the station pair. ${rounds} km of running in total.`,
      ...pairs.map((p, i) => `Round ${i + 1}: ${p}.`),
      'Roxzone drill every round: from the end of the run to the first station rep in 20 sec or less. Time it.',
    ]),
    block('PROGRESSION', ['Next week cuts the rest by 30 sec or adds a round, never both. Unbroken sled lengths and legal reps come first.', 'Log run splits, station times and transition times.']),
  ] };
}

// Sub-60 sessions (approved 9 Dec). Runs off the stations at 4:20–4:30/km; loads are Pro Doubles.
const SUB60_PACE = '4:20–4:30/km';
const atSub60 = (spec: Spec): Spec => ({ ...spec, rpe: '8–9', blocks: (spec.blocks ?? []).map(b => ({ ...b, items: b.items.map(i => i.replace('5:10–5:30/km', `${SUB60_PACE} (run 1 at 4:30)`)) })) });
const rounds60 = (rounds: number, restTime: string) => atSub60(hyrox('build', rounds, restTime));
function sim60(note: string): Spec {
  return { title: 'HYROX Doubles simulation · 8 × 1 km', type: 'HYROX', duration: '80–90 min', rpe: '9', note, blocks: [
    block('PREP', ['15 min easy + one light length of each sled.']),
    block('FULL SIMULATION · CONTINUOUS', [
      `8 × (1 km at ${SUB60_PACE} + the next station in race order at your Doubles share and Pro load): ski 500 m, push 25 m at 202 kg, pull 25 m at 153 kg, burpee broad jump 40 m, row 500 m, farmers 100 m with 2 × 32 kg, lunges 50 m at 30 kg, wall balls 50 at 9 kg.`,
      'Run 1 at 4:30. No rest except Roxzone. Time every run, station and transition.',
      'If you cannot hold 4:30 by run 4, hold your best even pace to the end. Finish the session.',
    ]),
    block('AFTER', ['Cool-down 10 min. Double your station times and set them beside the sub-60 table: runs 34:56, stations 21:30, roxzone 3:30. The biggest gap is next week’s focus.']),
  ] };
}
function sledErg(): Spec {
  return { title: 'Sleds + ergs · race loads', type: 'HYROX', duration: '60 min', rpe: '8', blocks: [
    block('PREP', ['10 min easy bike or jog + one light length of each sled.']),
    block('A · SLEDS · PRO LOADS', ['Sled push 4 × 25 m at 202 kg total, rest 2 min. Each 25 m unbroken in 55 sec or less.', 'Sled pull 4 × 25 m at 153 kg total, rest 2 min. Each 25 m in 85 sec or less.']),
    block('B · ERGS · RACE SPLIT', ['SkiErg 4 × 500 m at 1:50/500 m or faster, rest 90 sec.', 'Row 4 × 500 m at 1:55/500 m or faster, rest 90 sec.']),
    block('C · RUN OFF THE ROW', ['Straight off the last row: 1 km at 4:25/km. Log every sled length, every 500 m and the km.']),
  ] };
}
function wallBallCarry(level: 'full' | 'reduced'): Spec {
  const s = level === 'full' ? 3 : 2;
  return { title: 'Upper + wall balls + carry', type: 'STRENGTH', duration: level === 'full' ? '60 min' : '40 min', rpe: level === 'full' ? '7–8' : '5–6', blocks: [
    block('A · PUSH / PULL', [`A1 chest press ${s} × 6–8 · A2 chest-supported row ${s} × 8–10. Rest 90 sec; 2 reps in reserve.`, `B1 lat pulldown ${s} × 10 · B2 seated shoulder press ${s} × 8.`]),
    block('B · WALL BALLS · 9 KG TO 3 M', [level === 'full' ? '2 sets of 50: start as 30 + 20 with 20 sec between, rest 2 min between sets. Each week move 5 reps into the first part until both sets are 50 unbroken.' : 'Wall balls 2 × 25, smooth and legal.', 'Every rep hits the target with full squat depth. Target: 50 in 1:30.']),
    block('C · CARRY + BURPEES', [level === 'full' ? 'Farmers carry 4 × 100 m with 2 × 32 kg, unbroken in 40 sec or less, rest 60 sec.' : 'Farmers carry 2 × 100 m with 2 × 32 kg.', level === 'full' ? 'Burpee broad jump 4 × 20 m in 34 sec or less, rest 60 sec.' : 'Burpee broad jump 2 × 20 m, steady.', 'Pallof press 2 × 10/side · side plank 2 × 30 sec/side.']),
  ] };
}
function transitions(): Spec {
  return { title: 'Roxzone drills + erg technique', type: 'HYROX', duration: '30 min', rpe: '4', blocks: [
    block('ROXZONE · 6 REPS', ['200 m at 4:25/km straight into the first 5 reps of a station: SkiErg, light sled push, row, wall balls, lunges, burpee broad jump. Walk 90 sec between reps.', 'Run end to first rep in 20 sec or less. Time each one.']),
    block('ERG TECHNIQUE', ['SkiErg 3 × 2 min and row 3 × 2 min at RPE 4. Long strokes, steady rate. No hard efforts.']),
    block('TRUNK + MOBILITY', ['Dead bug 2 × 8/side · side plank 2 × 30 sec/side. 5 min hips and ankles.', 'Finish fresh: the long run is tomorrow.']),
  ] };
}
function sledTouch(): Spec {
  return { title: 'Sled touch · race load, short', type: 'HYROX', duration: '25 min', rpe: '5', blocks: [
    block('SHARPEN', ['10 min easy bike.', 'Sled push 2 × 12.5 m at 202 kg and sled pull 2 × 12.5 m at 153 kg, rest 2 min.', 'Wall balls 2 × 10. Finish fresh.']),
  ] };
}

const rest = (note?: string): Spec => ({ title: 'Rest', type: 'REST', duration: 'Rest', rpe: '0–1', note, blocks: [block('RECOVERY', ['No training. Optional 20 min walk and 5 min ankle and hip mobility.', 'Eat well and protect 7–9 hours of sleep.'])] });
const travelRest = (): Spec => ({ ...rest(), title: 'Travel day · rest', blocks: [block('TRAVEL', ['No training. Walk, hydrate, and keep meals regular.', 'Pack shoes and kit for the hotel sessions.'])] });

// Hotel template: basic dumbbells, bench and treadmill. Outdoor running is not assumed.
const hotel = {
  strengthA: (): Spec => ({ title: 'Hotel strength A · legs + push', type: 'STRENGTH', duration: '45 min', rpe: '7', blocks: [block('DUMBBELLS + BENCH', ['Warm-up 5 min treadmill walk/jog.', 'Goblet squat 4 × 10 (heaviest dumbbell, 3-sec lowering) · rest 90 sec.', 'Dumbbell walking lunge 3 × 20 steps · rest 90 sec.', 'Dumbbell RDL 3 × 10 · dumbbell bench press 3 × 10.', 'Calf raise 3 × 15 on a step + heel walks 2 × 30 sec.']), block('WALL-BALL SUBSTITUTE', ['Dumbbell thrusters 4 × 15, rest 60 sec.'])] }),
  strengthB: (): Spec => ({ title: 'Hotel strength B · single leg + pull', type: 'STRENGTH', duration: '45 min', rpe: '7', blocks: [block('DUMBBELLS + BENCH', ['Warm-up 5 min treadmill walk/jog.', 'Rear-foot-elevated split squat 3 × 10/side · step-up 3 × 10/side.', 'One-arm dumbbell row 4 × 10/side · push-ups 3 × 12–20 · dumbbell shoulder press 3 × 10.']), block('GRIP + ENGINE', ['Farmers hold with the heaviest dumbbells 3 × 45 sec.', 'Burpees 3 × 10, rest 60 sec. Dead bug 2 × 8/side.'])] }),
  upper: (): Spec => ({ title: 'Hotel upper + trunk', type: 'STRENGTH', duration: '40 min', rpe: '7', blocks: [block('DUMBBELLS + BENCH', ['Dumbbell bench press 4 × 8–10 · one-arm dumbbell row 4 × 10/side. Rest 90 sec; 2 reps in reserve.', 'Dumbbell shoulder press 3 × 10 · dumbbell thrusters 3 × 15 (stands in for wall balls).', 'Farmers hold with the heaviest dumbbells 3 × 45 sec.', 'Dead bug 2 × 8/side · side plank 2 × 30 sec/side.'])] }),
  easy: (min: number): Spec => ({ title: `Treadmill easy · ${min} min`, type: 'EASY', duration: `${min} min`, rpe: '3–4', blocks: [block('TREADMILL', [`${min} min at 9.0–10.0 kph (6:00–6:40/km), 1% incline.`, 'Finish with 4 × 20 sec strides, 60 sec walk between.'])] }),
  threshold: (): Spec => ({ title: 'Treadmill threshold · 3 × 10 min', type: 'QUALITY', duration: '60 min', rpe: '7–8', blocks: [block('TREADMILL · 1% INCLINE', ['12 min easy warm-up.', '3 × 10 min at 11.8–12.2 kph (4:55–5:05/km), 2 min walking rest between.', '10 min easy cool-down. Log speed settings.'])] }),
  hyrox: (): Spec => ({ title: 'Treadmill HYROX · 5 rounds', type: 'HYROX', duration: '55 min', rpe: '7–8', blocks: [block('5 ROUNDS', ['1 km treadmill at 11.1–11.8 kph (5:05–5:25/km), then straight into:', 'Dumbbell thrusters 15 · dumbbell walking lunge 20 steps · burpees 10 · farmers hold 40 sec.', 'Rest 60 sec, then repeat. Time each round; keep the last within 10% of the first.'])] }),
  long: (min: number): Spec => ({ title: `Treadmill long run · ${min} min`, type: 'LONG', duration: `${min} min`, rpe: '3–4', note: 'Osaka build continues on the treadmill. Fuel from 60 min.', blocks: [block('TREADMILL', [`${min} min at 9.0–10.0 kph, 1% incline. Change the speed by 0.2 km/h every 15 min to keep your stride relaxed.`, 'Practise 30–60 g carbohydrate an hour.'])] }),
};

function hotelDay(iso: string, dow: number): Spec {
  const window = travelWindows.find(([a, b]) => iso >= a && iso <= b)!;
  if (iso === window[0] || iso === window[1]) return travelRest();
  return [hotel.strengthA(), hotel.easy(45), hotel.threshold(), hotel.strengthB(), hotel.hyrox(), rest(), hotel.long(90)][dow];
}

// ---------- week table ----------
type WeekPlan = { phase: string; km: string; focus: string; days: (Spec | null)[] };
// null = use the hotel template on travel days, otherwise rest.
const guangzhouTouch: Spec = { title: 'HYROX touch · Open loads', type: 'HYROX', duration: '45 min', rpe: '6–7', note: 'Six days before Guangzhou (approved 14 Nov). Ideally with your partner: rehearse changeovers.', blocks: [
  block('WARM-UP · 10 MIN', ['Easy jog or bike 6 min, ankle rocks, leg swings, 2 × 10 wall balls.']),
  block('3 ROUNDS · 2 MIN REST', ['200 m run at 4:50/km · 25 m sled push · 25 m sled pull · 15 wall balls.', 'Open race loads. Smooth and fast, not all out; ankle taped.']),
  block('FINISH', ['Goblet squat 2 × 8, light. Easy walk 5 min.']),
] };

const W: Record<string, WeekPlan> = {
  '2026-10-05': { phase: 'DELOAD · TRAVEL', km: '25–30 km', focus: 'Absorb September. Short treadmill and dumbbell work while away.', days: [null, easy(6), key('thrDeload'), upper('reduced'), null, hotel.strengthA(), hotel.long(70)] },
  '2026-10-12': { phase: 'BUILD · JPM', km: '38–42 km', focus: 'Shanghai is postponed, so JPM on 5 Nov is the next race. First 5K-pace session, race loads on the sleds. Monday is a travel day, so the key run moves to Tuesday and legs to Wednesday.', days: [null, key('jpm800'), lower('full'), upper('full'), hyrox('build', 4, '2 min'), easy(8), long(16)] },
  '2026-10-19': { phase: 'BUILD · JPM PEAK', km: '38–42 km', focus: 'Wednesday is the JPM benchmark: run it on the track if you can. The HYROX simulation becomes a 4-round build to keep Hong Kong ticking without tiring the legs.', days: [lower('full'), easy(8), key('jpm1k'), upper('full'), hyrox('build', 4, '2 min'), rest(), long(14, 'Easy. Last long run before JPM; no fast finish.')] },
  '2026-10-26': { phase: 'SHARPEN · JPM', km: '30–34 km', focus: 'One race-pace rehearsal on Tuesday, lighter lifting, last HYROX session a week out.', days: [lower('reduced'), key('jpmRace'), upper('reduced'), hyrox('build', 3, '2 min'), easy(6), rest(), long(12, 'Easy. JPM is Thursday; no fast finish.')] },
  '2026-11-02': { phase: 'RACE WEEK · JPM + RMAC', km: '22–25 km incl. races', focus: 'Short and sharp to Thursday, race JPM all out, then run RMAC easy as the long run.', days: [lower('taper'), key('taper400s'), null, null, rest(), null, null] },
  '2026-11-09': { phase: 'BUILD · HONG KONG 1', km: '40–44 km', focus: 'Back to full HYROX training after JPM and RMAC. Monday loads 10% under your last working loads, then normal. Wednesday is easy this week (approved 9 Nov): JPM and RMAC were two hard efforts in four days. Quality returns next week with the broken miles.', days: [lower('reduced', 'First lifting after the race block: 10% under your last working loads.'), easyRolling(8), easy(8, 'Replaces the tempo 3-2-1 this week only (approved 9 Nov). Heart rate under 150.'), upper('full'), hyrox('build', 4, '2 min'), rest(), easy(10, 'First run back after the ankle week (physio cleared 14 Nov). 5:50–6:20/km, heart rate under 150, ankle taped. Replaces the 18 km long run (approved 14 Nov). Stop if pain goes above 2/10.')] },
  '2026-11-16': { phase: 'BUILD · HONG KONG 2 + GUANGZHOU', km: '28–32 km incl. race', focus: 'HYROX Guangzhou (Men\'s Doubles Open) on Sunday, raced inside the Hong Kong build. Monday is a short HYROX touch at Open loads, six days out, then no HYROX session in the five days before. One key run, light lifting (race week approved 3 Nov, updated 14 Nov after the physio cleared the ankle).', days: [guangzhouTouch, easy(8, 'Finish with 3 × 1 min at 4:50/km (Guangzhou race pace), 1 min easy jog between (approved 16 Nov).'), key('brokenMiles'), { ...upper('reduced'), note: 'Add 10 min ankle work: calf raises 2 × 15, banded eversion 2 × 15, single-leg balance 2 × 30 sec.' }, easy(5), null, null] },
  '2026-11-23': { phase: 'BUILD · HONG KONG 3', km: '35–40 km', focus: 'Rest the day after Guangzhou, then the full Doubles simulation before travel. Ideal partner session.', days: [rest('Day after Guangzhou. Walk only.'), easyRolling(10), key('dropSet'), upper('full'), hyrox('sim'), null, hotel.long(80)] },
  '2026-11-30': { phase: 'HOTEL BLOCK 1', km: '35–40 km (treadmill)', focus: 'Required minimum while away: 2 dumbbell sessions, 3 treadmill runs and a treadmill HYROX circuit.', days: [null, null, null, null, null, null, null] },
  '2026-12-07': { phase: 'HOTEL BLOCK 2', km: '35–40 km (treadmill)', focus: 'Same template, longer Sunday run. Monday 14 Dec is the travel home.', days: [null, null, null, null, null, null, hotel.long(100)] },
  '2026-12-14': { phase: 'RE-ENTRY · HONG KONG 4', km: '38–42 km', focus: 'Back on the sleds at race load. Monday is the travel day, so legs move to Tuesday.', days: [null, lower('reduced', 'Back from travel: 10% under your last gym loads.'), key('onOffKs'), upper('full'), hyrox('build', 5, '90 sec'), rest(), long(18)] },
  '2026-12-21': { phase: 'BUILD · HONG KONG 5', km: '25–30 km', focus: 'The last big HYROX day before Hong Kong, 18 days out. Then the holiday trip.', days: [lower('full'), hyrox('sim'), easy(8), null, null, hotel.strengthA(), hotel.long(75)] },
  '2026-12-28': { phase: 'PRE-TAPER · HONG KONG', km: '30–34 km', focus: 'Sharp, moderate volume. Friday is the last race-pace rehearsal, 8 days out.', days: [null, lower('reduced'), key('thr3x8'), upper('reduced'), hyrox('rehearsal'), rest(), easy(12, 'Easy long-ish run. No strides.')] },
  '2027-01-04': { phase: 'TAPER · HONG KONG', km: '15–18 km', focus: 'Fresh legs for the qualification attempt.', days: [lower('taper'), key('taper400s'), hyrox('touch'), easy(4), rest(), null, null] },
  '2027-01-11': { phase: 'RECOVER → HONG KONG MARATHON', km: '15–20 km + marathon', focus: 'Recover from HYROX Hong Kong, then arrive fresh for the marathon on Sunday (race it, approved 21 Nov).', days: [rest(), { title: 'Easy bike · 30 min', type: 'RECOVERY', duration: '30 min', rpe: '2–3', blocks: [block('FLUSH', ['30 min easy bike + 10 min mobility.'])] }, easy(6, 'Easy. No strides.'), upper('reduced'), easy(6, 'Include 2 × 1 km at 6:05–6:10/km, 2 min easy jog between.'), null, null] },
  '2027-01-18': { phase: 'RECOVER · AFTER THE MARATHON', km: '20–25 km', focus: 'Two easy days, then HYROX comes back first for Bangkok.', days: [null, { title: 'Easy bike · 30 min', type: 'RECOVERY', duration: '30 min', rpe: '2–3', blocks: [block('FLUSH', ['30 min easy bike + 10 min mobility.'])] }, easy(6, 'Easy. No strides.'), upper('reduced'), hyrox('build', 3, '2 min'), rest(), easy(10, 'Easy. One week after the marathon. No strides.')] },
  '2027-01-25': { phase: 'BUILD · BANGKOK + OSAKA', km: '38–42 km', focus: 'Back to full HYROX loads for Bangkok; long run trimmed two weeks after the marathon.', days: [lower('reduced'), easy(10, 'Medium run. No strides.'), key('mp'), upper('full'), hyrox('build', 5, '90 sec'), rest(), long(18, 'Easy. Two weeks after the marathon.')] },
  '2027-02-01': { phase: 'BUILD · BANGKOK', km: '38–42 km', focus: 'Race-pace HYROX rehearsal 8 days before Bangkok; long run trimmed to keep the legs fresh.', days: [lower('reduced'), easy(10), key('overUnders'), upper('reduced'), hyrox('rehearsal'), rest(), long(14, 'Easy. Bangkok is 6 days away.')] },
  '2027-02-08': { phase: 'TAPER · BANGKOK', km: '15–18 km', focus: 'Second qualification attempt. Short taper; Osaka training resumes after.', days: [lower('taper'), key('taper400s'), hyrox('touch'), easy(4), rest(), null, rest('Day after Bangkok. Walk only.')] },
  '2027-02-15': { phase: 'BRIDGE · OSAKA', km: '30–35 km', focus: 'Recover from Bangkok, rehearse marathon pace, one last moderate long run.', days: [rest(), easy(6, 'Easy. No strides.'), easy(10, 'Include 2 × 2 km at 6:00–6:10/km.'), upper('reduced'), easy(6), rest(), long(14, 'Final long run. Practise race-morning breakfast and fuelling.')] },
  '2027-02-22': { phase: 'TAPER · OSAKA', km: '18 km + race', focus: 'Arrive fresh. Finish strong.', days: [rest(), easy(6, 'Include 3 × 1 km at 6:00–6:10/km.'), easy(5), easy(4), rest(), rest('Travel or rest. 10 min shakeout jog if you feel flat.'), null] },
  '2027-03-22': { phase: 'BUILD · NAGOYA 1', km: '42–46 km', focus: 'Third sub-60 attempt is four weeks away. Two sessions a day from Monday to Friday: run in the morning, strength or HYROX in the afternoon. Long run Saturday, rest Sunday (approved 9 Dec).', days: [easy(6), key('tempo321'), easy(6), easy(5), easy(5), long(14, 'Aerobic support for HYROX; no marathon fuelling needed.'), rest()] },
  '2027-03-29': { phase: 'BUILD · NAGOYA 2', km: '46–50 km', focus: 'The big week: full Doubles simulation at sub-60 pace on Thursday afternoon, 16 days before Nagoya.', days: [easy(8), key('brokenMiles'), easy(8), easy(5), easy(5), long(16, 'Aerobic support for HYROX; no marathon fuelling needed.'), rest()] },
  '2027-04-05': { phase: 'PRE-TAPER · NAGOYA', km: '38–42 km', focus: 'Sharp, moderate volume. Thursday afternoon is the last race-pace rehearsal, 9 days out.', days: [easy(6), key('thr3x8'), easy(6), easy(5), easy(5), easy(12, 'Easy long-ish run, 7 days before Nagoya. No strides.'), rest()] },
  '2027-04-12': { phase: 'TAPER · NAGOYA', km: '18–22 km + race', focus: 'Fresh legs for Nagoya. Strength touch Monday, sled touch Tuesday, HYROX touch Wednesday. Travel Friday, race Saturday evening.', days: [easy(5, 'Easy. No strides.'), key('taper400s'), easy(5, 'Easy. No strides.'), easy(4), null, null, null] },
  '2027-04-19': { phase: 'RECOVER · AFTER NAGOYA', km: '20–25 km', focus: 'Travel home Monday, then a gentle return to lifting and running.', days: [{ ...travelRest(), note: 'Travel home, or rest if you are already back.' }, easy(5, 'Easy. No strides.'), lower('reduced', 'First lifting after Nagoya: 10% under your last working loads.'), upper('reduced'), easy(6), rest(), long(10, 'Easy. Back to normal training next week.')] },
};

const races: Record<string, Spec> = {
  '2026-11-21': { title: 'Shakeout 15–20 min', type: 'EASY', duration: '15–20 min', rpe: '2–3', note: 'At home; travel moves to race morning (approved 19 Nov).', blocks: [block('PRE-RACE', ['15–20 min easy jog + 3 strides. Rest instead if your legs feel flat.', 'Pack race kit, physical ID and the race-ticket QR code tonight.', 'Carbohydrate-rich dinner, no new foods. Station split and changeover cues confirmed with your partner.'])] },
  [RACE_DATES.guangzhou]: { title: 'HYROX Guangzhou · Doubles Men (Open) · RACE', type: 'RACE', race: true, duration: 'Sunday wave', rpe: '8–9', blocks: [block('TARGET · SUB-1:10, STRETCH SUB-1:05', ['Raced inside the Hong Kong build, seven weeks out: full effort, not a peak.', 'Sub-1:10: 8 × 1 km at 5:00/km (40 min) + stations 24 min + roxzone under 4 min. Sub-1:05 needs runs near 4:40 and stations under 23 min.', 'Runs: run 1 at 5:00, hold 4:55–5:05 together. Go to 4:40 only if runs 1–4 averaged 4:50 or faster and both of you feel controlled. Push runs 7–8.']),
    block('STATIONS · SHARED TARGETS', ['SkiErg 3:40 · sled push 2:15 · sled pull 3:15 · burpee broad jumps 3:00 · row 3:45 · farmers carry 1:20 · lunges 3:20 · wall balls 3:30.', 'Short alternating turns: ski and row 250 m each, wall balls 10 each, one sled length each. Roxzone under 20 sec per transition.']),
    block('RACE DAY · 3:40 P.M. WAVE', ['Travel morning: breakfast by 9:30 a.m., in the city by 12:00–1:00 p.m. Sip water and electrolytes on the way.', 'Arrive 60–90 min before with physical ID and the race-ticket QR code. At the start line by 3:30 p.m.', 'Normal breakfast. Main carbohydrate meal 12:30–1:00 p.m.; 20–30 g carbohydrate at 3:20 p.m. Ankle tape optional (physio approved).', 'Warm-up finished by 3:25 p.m.: 10 min jog, 3 strides, 10 wall balls, 2 short sled pushes if the venue allows.']), block('AFTER', ['Record official splits and station times; they set the Hong Kong targets. Walk, eat, sleep; rest on Monday.'])] },
  '2026-11-04': { title: 'Pre-race shakeout · 20 min', type: 'EASY', duration: '20 min', rpe: '2–3', blocks: [block('OPENERS', ['20 min easy jog + 4 × 20 sec strides at race pace, full walk back.', 'Carbohydrate-rich dinner, no new foods. Lay out kit and race bib.'])] },
  [RACE_DATES.jpm]: { title: 'JPMorganChase Corporate Challenge · 5.6K · RACE', type: 'RACE', race: true, duration: '~25 min', rpe: '9', blocks: [block('RACE PLAN · BEAT 25:27', ['Race pace 4:30/km = 25:12, set by the 21 Oct benchmark (4:26 average at RPE 8) and confirmed on 27 Oct. If the 27 Oct rehearsal faded, 4:32/km = 25:23. Stretch: sub-25:00 needs 4:27/km.', 'Km 1: race pace, no faster. Last year km 1 was 4:19 and km 5 was 4:52; that fade cost the time. Km 2–4: hold race pace, even effort. Last 1.6 km: everything you have.', 'Start near the front of your wave so you do not weave. Watch on km splits.']), block('EVENING RACE · 6:30 P.M.', ['Normal breakfast and lunch. Carbohydrate snack 2–3 h before; water to thirst.', 'Warm-up: 15 min easy jog, 4 strides, then 2 × 1 min at race pace with 1 min walk. Finish 10 min before the start.'])] },
  '2026-11-06': rest(),
  '2026-11-07': { title: 'Easy bike or rest', type: 'RECOVERY', duration: '0–30 min', rpe: '2', blocks: [block('OPTIONAL', ['20–30 min easy bike, or full rest.'])] },
  [RACE_DATES.rmac]: { title: 'RMAC Gold Coast 15K · easy long run', type: 'RACE', race: true, duration: '90–100 min', rpe: '4', blocks: [block('RUN IT AS TRAINING', ['6:00–6:30/km, conversational. This is your Osaka long run this week, not a race.', 'Practise race fuelling: one gel at 45 min.'])] },
  '2027-01-08': { title: 'Shakeout · 15 min', type: 'EASY', duration: '15 min', rpe: '2–3', blocks: [block('PRE-RACE', ['15 min easy jog + 3 strides. Final station split and changeover cues with your partner.'])] },
  [RACE_DATES.hongKong]: { title: 'AIA HYROX Hong Kong · Pro Doubles · RACE', type: 'RACE', race: true, duration: 'Afternoon wave', rpe: '9–10', blocks: [block('RACE PLAN · SUB-60 ATTEMPT', ['A, sub-60: runs 34:56 (8 × 1 km at 4:22/km), stations 21:30, roxzone 3:30. B, sub-1:03: runs at 4:35/km, stations 22:30. C, sub-1:06: runs at 4:45/km, stations 23:45.', 'The 31 Dec rehearsal picks the plan: runs at 4:25/km or faster with the stations on target means A. Otherwise start on B.', 'Run 1 no faster than 4:25 on A (4:35 on B). Run together. Check at the end of run 5: 30 sec or more behind, move to the next plan’s pace and keep it even.', 'Station targets, team time: SkiErg 3:45 · sled push 1:55 · sled pull 2:55 · burpee broad jumps 2:15 · row 3:55 · farmers carry 1:20 · lunges 2:20 · wall balls 3:05.', 'Agreed split, short wall-ball and lunge sets, sled lengths unbroken. Run end to first rep in 20 sec or less at every station.', 'Carbohydrate meal 2–3 h before; 20–30 g carbohydrate 15 min before start.']), block('AFTER', ['Record official splits and age-group place. Check the Worlds slot allocation the same evening; you have 48 hours to accept.'])] },
  '2027-01-10': rest('Day after Hong Kong. Walk only.'),
  '2027-01-16': { title: 'Shakeout · 15 min', type: 'EASY', duration: '15 min', rpe: '2–3', blocks: [block('PRE-RACE', ['15 min easy jog + 3 strides.', 'Carbohydrate-rich dinner, no new foods. Kit, bib and gels out; early night for a 6:25 a.m. start.'])] },
  [RACE_DATES.schkm]: { title: 'Standard Chartered Hong Kong Marathon · 42.2 km · RACE', type: 'RACE', race: true, duration: '4:20–4:30 target', rpe: '8–9', blocks: [block('RACE PLAN · 8 DAYS AFTER HYROX HK', ['Target 4:20–4:30; stretch is beating the 4:23:56 PB.', 'Km 1: no faster than 6:20. Km 1–10: 6:15–6:20/km. Km 10–30: 6:05–6:15/km. Km 30 onwards: hold, or push if you feel good.', 'Bridges and tunnels: run them by effort, not pace, and let the watch drift on the climbs.', 'Stop if you have pain that changes how you move.']), block('RACE MORNING · 6:25 A.M. START', ['Breakfast 3:45–4:15 a.m.: 80–100 g carbohydrate, the same foods as your long runs.', 'In the start pen early. Warm-up: 5 min walk + leg swings and drills.', '45–60 g carbohydrate an hour, starting at 30 min. Drink to thirst.']), block('AFTER', ['Record splits. Walk, eat, sleep; rest on Monday. HYROX comes back first for Bangkok.'])] },
  '2027-01-18': rest('Day after the marathon. Walk only.'),
  '2027-02-11': { ...easy(4), note: 'Travel to Bangkok if needed; run on arrival or skip.' },
  '2027-02-12': { title: 'Shakeout · 15 min', type: 'EASY', duration: '15 min', rpe: '2–3', blocks: [block('PRE-RACE', ['15 min easy jog + 3 strides. Station split and changeover cues confirmed.'])] },
  [RACE_DATES.bangkok]: { title: 'BYD HYROX Bangkok · Pro Doubles · RACE', type: 'RACE', race: true, duration: 'Afternoon wave', rpe: '9–10', blocks: [block('RACE PLAN', ['Second sub-60 attempt, and a Worlds qualification attempt if Hong Kong did not qualify. Use the Hong Kong split table: runs 4:22/km, stations 21:30, roxzone 3:30.', 'Same execution as Hong Kong. Adjust run pace for heat: start 5–10 sec/km slower and keep drinking.', 'Osaka is 15 days later. No extra training on race weekend.'])] },
  '2027-03-12': { title: 'Travel · shakeout 15 min', type: 'EASY', duration: '15 min', rpe: '2–3', blocks: [block('PRE-RACE', ['Travel day. 15 min easy jog + 3 strides.', 'Carbohydrate-rich dinner, no new foods. Station split and changeover cues confirmed with your partner.'])] },
  [RACE_DATES.taipei]: { title: 'HYROX Taipei · Pro Doubles · RACE', type: 'RACE', race: true, duration: 'Saturday wave', rpe: '8–9', blocks: [block('RACE PLAN · FINISH STRONG', ['13 days after Osaka. The goal is a strong, even race, not a PB.', 'Runs: start 10 sec/km slower than your Bangkok compromised pace, then settle. Run together.', 'Stations: agreed split, short wall-ball and lunge sets, sled lengths unbroken. Roxzone under 20 sec per transition.', 'Carbohydrate meal 2–3 h before; 20–30 g carbohydrate 15 min before the start.']), block('AFTER', ['Record official splits. Walk, eat, sleep; no training the next day.'])] },
  '2027-03-14': rest('Day after Taipei. Walk only.'),
  '2027-04-16': { title: 'Travel · shakeout 15 min', type: 'EASY', duration: '15 min', rpe: '2–3', blocks: [block('PRE-RACE', ['Travel day. 15 min easy jog + 3 strides.', 'Carbohydrate-rich dinner, no new foods. Station split and changeover cues confirmed with your partner.'])] },
  [RACE_DATES.nagoya]: { title: 'HYROX Nagoya · Pro Doubles · RACE', type: 'RACE', race: true, duration: 'Saturday evening wave', rpe: '9–10', blocks: [block('RACE PLAN', ['Third sub-60 attempt, and a Worlds qualification attempt if Hong Kong and Bangkok did not qualify. Use the Hong Kong split table: runs 4:22/km, stations 21:30, roxzone 3:30.', 'Same execution as Hong Kong: start at the compromised pace from the 1 Apr simulation, then settle. Run together.', 'Stations: agreed split, short wall-ball and lunge sets, sled lengths unbroken. Roxzone under 20 sec per transition.', 'Evening start: normal breakfast and lunch, carbohydrate meal 3 h before, 20–30 g carbohydrate 15 min before the start.']), block('AFTER', ['Record official splits and age-group place. Check the Worlds slot allocation the same evening; you have 48 hours to accept.'])] },
  '2027-04-18': rest('Day after Nagoya. Walk only.'),
  [RACE_DATES.osaka]: { title: 'Osaka Marathon · RACE', type: 'RACE', race: true, duration: '4:15–4:25 target', rpe: '7–9', blocks: [block('RACE PLAN · FINISH STRONG', ['Km 0–10: 6:15–6:20/km. Km 10–30: 6:05–6:15/km. Km 30 onwards: hold, or push if you feel good.', '45–60 g carbohydrate an hour, starting at 30 min. Drink to thirst plus heat.', 'Stretch goal: beat 4:23:56. Main goal: a strong, even finish.'])] },
};

function postOsaka(iso: string, dow: number): Spec | null {
  const days = Math.round((Date.parse(iso) - Date.parse(RACE_DATES.osaka)) / 86400000);
  if (days < 1 || days > 21) return null;
  if (days <= 7) return rest(days === 1 ? 'Day after Osaka. Walk only.' : 'Marathon recovery week 1: walking and sleep. Optional 20 min easy bike from day 4.');
  // Week 2 bridges to HYROX Taipei on day 13 (12–14 Mar come from the races map).
  if (days <= 14) return [{ title: 'Easy bike · 30 min', type: 'RECOVERY', duration: '30 min', rpe: '2–3', blocks: [block('RECOVER', ['30 min easy bike + mobility.'])] }, easy(5, 'Run/walk if needed. No strides.'), hyrox('touch'), rest('Two days before Taipei.'), rest(), rest(), rest()][dow];
  // Week 3: back from Taipei. Monday is the travel day home.
  return [{ ...rest('Travel or rest.'), title: 'Travel day · rest' }, easy(5, 'Easy. No strides.'), lower('reduced', 'First lifting after Osaka and Taipei: 10% under your last working loads.'), upper('reduced'), easy(6), rest(), long(10, 'Easy. Back to normal training next week.')][dow];
}

// Generic two-a-day template after the Nagoya recovery week (from 26 April 2027). Deload every 4th week.
function generic(dow: number, n: number): Spec {
  const deload = n % 4 === 3;
  const keyCycle: KeyRun[] = ['tempo321', 'brokenMiles', 'dropSet'];
  return [easy(deload ? 5 : 8), key(deload ? 'thrDeload' : keyCycle[n % 3]), easy(6), easy(5), easy(5), long(deload ? 12 : 16, 'Aerobic support for HYROX; no marathon fuelling needed.'), rest()][dow];
}
// Afternoons for the generic weeks: five double days, three in a deload week.
function genericPM(dow: number, n: number): Spec | undefined {
  if (n % 4 === 3) return [lower('reduced'), undefined, wallBallCarry('reduced'), hyrox('build', 3, '2 min')][dow];
  return [lower('full'), sledErg(), wallBallCarry('full'), n % 2 ? rounds60(5, '90 sec') : sim60('Full simulation at sub-60 pace.'), transitions()][dow];
}


// ---------- local track ----------
// Monthly jogging timetable from src/data/track.json. Key runs get an optional evening track
// line when the track is open from 19:00 (Amar's earliest arrival) for at least 90 minutes.
// The morning session stays the default; nothing is moved or added. Only dates after the
// timetable's checked date get the line, so published days stay as they were.
export const TRACK_EARLIEST = '19:00';
const trackMonths = track.months as Record<string, { checked: string; days: Record<string, string[]> }>;
const mins = (t: string) => Number(t.slice(0, 2)) * 60 + Number(t.slice(3, 5));
const hhmm = (m: number) => `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
export function trackWindows(iso: string): string[] | null {
  return trackMonths[iso.slice(0, 7)]?.days[iso] ?? null;
}
export function trackWindow(iso: string): string | null {
  for (const w of trackWindows(iso) ?? []) {
    const [a, b] = w.split('–').map(mins);
    const from = Math.max(a, mins(TRACK_EARLIEST));
    if (b - from >= 90) return `${hhmm(from)}–${hhmm(b)}`;
  }
  return null;
}
function withTrack(iso: string, spec: Spec): Spec {
  const checked = trackMonths[iso.slice(0, 7)]?.checked ?? '9999';
  const w = spec.type === 'QUALITY' && !isTravel(iso) && iso > checked ? trackWindow(iso) : null;
  if (!w) return spec;
  return { ...spec, blocks: [...(spec.blocks ?? []), block('TRACK OPTION', [
    `Local track open ${w} tonight. Optional: run this session on the track this evening instead of this morning. One run today, not both.`,
    'Lane 1, watch in Track Run mode. Splits per 400 m: 4:30/km = 1:48 · 4:40 = 1:52 · 4:45 = 1:54 · 4:50 = 1:56 · 5:00 = 2:00 · 5:05 = 2:02.',
  ])] };
}

// Easy ceiling: 5:50/km until 8 Nov 2026. From the Hong Kong block (9 Nov) easy runs are no faster than
// 5:40/km and long runs 5:40–6:20/km, both with heart rate under 150, from October's easy and long runs
// at 5:30–5:45 with average heart rate 123–145 (approved 25 Oct).
// Applied by date so published days keep their text. Runna's own steps are never rewritten: they carry Runna's limit.
export const EASY_CEILING_FROM = '2026-11-09';
const EASY_RULES: [string, string][] = [
  ['no faster than 5:50/km', 'no faster than 5:40/km (heart rate under 150)'],
  ['km at 6:00–6:40/km. Keep the first 3 km at the slow end.', 'km at 5:40–6:20/km, heart rate under 150. Keep the first 3 km at the slow end.'],
];
function withEasyCeiling(iso: string, spec: Spec): Spec {
  if (iso < EASY_CEILING_FROM || !spec.blocks?.some(b => b.items.some(i => EASY_RULES.some(([from]) => i.includes(from))))) return spec;
  return { ...spec, blocks: spec.blocks.map(b => b.label.startsWith('RUNNA') ? b : { ...b, items: b.items.map(i => EASY_RULES.reduce((t, [from, to]) => t.replace(from, to), i)) }) };
}

export function seasonDay(iso: string, dow: number, monday: string, n: number): Spec {
  return withEasyCeiling(iso, withTrack(iso, baseDay(iso, dow, monday, n)));
}

// Runs from 23 Nov 2026 to Osaka come from Amar's Runna plan (approved 21 Nov), mirrored in
// src/data/runna.json. The site adds the afternoon strength and HYROX sessions and changes a
// Runna run only by the rules in AGENTS.md; every change carries what Runna had and why.
type RunnaRun = { kind: string; label: string; title: string; km: number; duration: string; steps: string[]; changed?: { was: string; why: string; drop?: boolean } };
export const runnaPlan = runna as { from: string; to: string; checked: string; runs: Record<string, RunnaRun> };
const inRunna = (iso: string) => iso >= runnaPlan.from && iso <= runnaPlan.to;
// Heart-rate cap on Runna's easy and long runs (Amar, 14 Dec). Runna's pace limit stays as written.
export const HR_CAP_FROM = '2026-12-15';
export const HR_CAP_LINE = 'Heart rate under 150 on the easy running. If it climbs, slow down (approved 14 Dec).';
// Rep pacing on Runna's key runs (Amar, 14 Dec). Runna's paces and reps stay as written.
export const REP_PACE_FROM = '2026-12-15';
export const REP_PACE_LINE = 'Every rep at the written pace: not faster, and finish them all. Rep 1 at the slow end of its range (approved 14 Dec).';
const easyBike = (): Spec => ({ title: 'Easy bike · 30 min', type: 'RECOVERY', duration: '30 min', rpe: '2–3', blocks: [block('FLUSH', ['30 min easy bike + 10 min mobility.'])] });

// Afternoon sessions (approved 9 Dec): up to five double days a week, Monday to Friday. Saturday is the
// long run only and Sunday is rest. None on race days, flight days, rest days or the two days before a race.
export const REFRESH_FROM = '2026-12-10';
const GENERIC_FROM = '2027-04-26';
export const PM: Record<string, Spec> = {
  '2026-11-24': lower('reduced'), '2026-11-26': hyrox('sim'),
  '2026-12-10': hotel.upper(), '2026-12-11': hotel.strengthB(),
  '2026-12-15': lower('reduced', 'Back from travel: 10% under your last gym loads.'), '2026-12-16': wallBallCarry('full'),
  '2026-12-17': sim60('The baseline for sub-60, first day back on the sleds at Pro loads. Partner session if possible; solo works too. Pacing (approved 14 Dec): run 1 at 4:30/km, no faster, and all eight runs within 10 sec/km of each other.'), '2026-12-18': transitions(),
  '2026-12-21': sledErg(), '2026-12-22': sim60('Second simulation, 18 days out. Beat the 17 Dec run average.'), '2026-12-23': lower('reduced'),
  '2026-12-25': hotel.strengthA(),
  '2026-12-29': lower('reduced'), '2026-12-30': sledErg(),
  '2026-12-31': { ...hyrox('rehearsal'), note: 'Checkpoint, 9 days out. All four runs at 4:25/km or faster with the stations on target: race the sub-60 plan. Otherwise race the sub-1:03 plan.' }, '2027-01-01': transitions(),
  '2027-01-04': lower('taper'), '2027-01-05': sledTouch(), '2027-01-06': hyrox('touch'),
  '2027-01-12': transitions(), '2027-01-13': sledTouch(),
  '2027-01-20': upper('reduced'), '2027-01-21': hyrox('build', 3, '2 min'),
  '2027-01-25': lower('full'), '2027-01-26': sledErg(), '2027-01-27': wallBallCarry('full'), '2027-01-28': sim60('First simulation of the Bangkok build. Compare with Hong Kong.'), '2027-01-29': transitions(),
  '2027-02-01': sledErg(), '2027-02-02': lower('reduced'), '2027-02-03': wallBallCarry('full'), '2027-02-04': hyrox('rehearsal'), '2027-02-05': transitions(),
  '2027-02-08': lower('taper'), '2027-02-09': sledTouch(), '2027-02-10': hyrox('touch'),
  '2027-02-16': wallBallCarry('reduced'), '2027-02-17': transitions(), '2027-02-19': sledTouch(),
  '2027-03-22': lower('full'), '2027-03-23': sledErg(), '2027-03-24': wallBallCarry('full'), '2027-03-25': rounds60(4, '2 min'), '2027-03-26': transitions(),
  '2027-03-29': lower('full'), '2027-03-30': sledErg(), '2027-03-31': wallBallCarry('full'), '2027-04-01': sim60('The last full simulation, 16 days before Nagoya.'), '2027-04-02': transitions(),
  '2027-04-05': lower('reduced'), '2027-04-06': sledErg(), '2027-04-07': wallBallCarry('reduced'), '2027-04-08': hyrox('rehearsal'), '2027-04-09': transitions(),
  '2027-04-12': lower('taper'), '2027-04-13': sledTouch(), '2027-04-14': hyrox('touch'),
};
// Days with no Runna run: one session of mine, or rest (the default).
const NO_RUN: Record<string, Spec> = {
  '2026-11-23': rest('Day after Guangzhou. Walk only.'),
  '2026-12-10': hotel.hyrox(),
  '2027-01-14': upper('reduced'), '2027-01-19': easyBike(), '2027-01-22': lower('reduced', 'First squats after the marathon: 10% under your last working loads.'),
  '2027-02-18': lower('reduced'),
  '2027-02-27': rest('Travel or rest. 10 min shakeout jog if you feel flat.'),
};
// To 9 Dec, hotel strength went straight after an easy run. From 10 Dec it is an afternoon session (PM).
const HOTEL_ADD: Record<string, Spec> = {
  '2026-12-01': hotel.strengthA(), '2026-12-04': hotel.strengthB(),
  '2026-12-09': hotel.strengthA(),
};
const withMark = (spec: Spec, r?: RunnaRun): Spec => r?.changed ? { ...spec, note: [spec.note, `Runna had: ${r.changed.was}. Changed: ${r.changed.why}`].filter(Boolean).join(' ') } : spec;
function runnaDay(iso: string): Spec {
  const r = runnaPlan.runs[iso];
  if (races[iso]) return withMark(races[iso], r);
  if (!r || r.changed?.drop) return withMark(NO_RUN[iso] ?? rest(), r);
  const name = r.title.startsWith(`${r.km}km `) ? r.title.slice(`${r.km}km `.length) : r.title;
  const mp = r.steps.some(x => /marathon pace/i.test(x)) ? ['Back off to 5:45–6:00/km if effort goes above RPE 7.'] : [];
  const hr = iso >= HR_CAP_FROM && (r.kind === 'EASY' || r.kind === 'LONG') ? [HR_CAP_LINE] : [];
  const reps = iso >= REP_PACE_FROM && r.kind === 'QUALITY' ? [REP_PACE_LINE] : [];
  const steps = [...r.steps, ...mp, ...hr, ...reps];
  const add = HOTEL_ADD[iso];
  return withMark({
    title: `${name} · ${r.km} km`, type: r.kind, duration: r.duration, rpe: r.kind === 'QUALITY' ? '7–8' : r.kind === 'LONG' ? '3–5' : '3–4',
    blocks: [block(`RUNNA · ${r.label.toUpperCase()}`, steps), ...(add ? (add.blocks ?? []).map(b => block(`AFTER THE RUN · ${add.title!.toUpperCase()}`, b.items)) : [])],
  }, r);
}
const RUNNA_FOCUS: Record<string, string> = {
  '2026-11-23': 'Rest the day after Guangzhou. Runs follow Runna from this week; lower strength on Tuesday afternoon and the Doubles simulation on Thursday afternoon, before travel.',
  '2026-11-30': 'Travel: one session a day. Runna runs first; hotel strength straight after the easy run on Tuesday and Friday.',
  '2026-12-07': 'Travel. From Thursday 10 Dec, two sessions on hotel days: the run or circuit in the morning, hotel strength in the afternoon (approved 9 Dec). Long run Saturday, rest Sunday. Monday 14 Dec is the flight home: one session.',
  '2026-12-14': 'Back on the sleds at Pro loads. Four double days, Tuesday to Friday. Thursday afternoon is the full Doubles simulation at sub-60 pace: the baseline.',
  '2026-12-21': 'Three double days before the trip: sleds and ergs Monday, the second simulation Tuesday, lower strength Wednesday. Thursday is the flight. Hotel strength on Friday afternoon.',
  '2026-12-28': 'Monday is the flight home. Four double days, Tuesday to Friday. Thursday afternoon is the checkpoint rehearsal, 9 days out: it picks the Hong Kong race plan. Saturday long run capped at 20 km.',
  '2027-01-04': 'Fresh legs for the sub-60 attempt. Strength touch Monday, sled touch Tuesday, HYROX touch Wednesday. One easy session after that; shakeout Friday.',
  '2027-01-11': 'Recover from HYROX Hong Kong, then arrive fresh for the marathon on Sunday. Two light afternoons: roxzone drills Tuesday, sled touch Wednesday.',
  '2027-01-18': 'Two easy days after the marathon. Upper strength Wednesday afternoon, HYROX back on Thursday afternoon for Bangkok, squats on Friday.',
  '2027-01-25': 'Five double days toward Bangkok: lower Monday, sleds and ergs Tuesday, wall balls Wednesday, full simulation Thursday, roxzone drills Friday.',
  '2027-02-01': 'Five double days. Thursday afternoon is the race-pace rehearsal, 9 days before Bangkok. Saturday long run capped at 20 km because Bangkok comes first.',
  '2027-02-08': 'Second sub-60 attempt on Saturday. Strength touch Monday, sled touch Tuesday, HYROX touch Wednesday, 4 km Thursday, shakeout Friday.',
  '2027-02-15': 'Recover from Bangkok. Runna leads into the Osaka taper. Three light afternoons keep the stations alive for Taipei: wall balls Tuesday, roxzone drills Wednesday, sled touch Friday.',
  '2027-02-22': 'Arrive fresh for Osaka. Runs only. Finish strong.',
};
function runnaWeekKm(monday: string): number {
  let km = 0;
  for (let i = 0; i < 7; i++) {
    const iso = new Date(Date.parse(`${monday}T12:00:00Z`) + i * 86400000).toISOString().slice(0, 10);
    const r = runnaPlan.runs[iso];
    if (r && !r.changed?.drop && !races[iso]) km += r.km;
  }
  return Math.round(km);
}
const RACE_SUFFIX: Record<string, string> = { '2027-01-04': ' + race', '2027-01-11': ' + marathon', '2027-02-08': ' + race', '2027-02-22': ' + marathon' };

function baseDay(iso: string, dow: number, monday: string, n: number): Spec {
  if (inRunna(iso)) return runnaDay(iso);
  if (races[iso]) return races[iso];
  const p = postOsaka(iso, dow); if (p) return p;
  const week = W[monday];
  if (week) {
    const d = week.days[dow];
    if (d) return d;
    return isTravel(iso) ? hotelDay(iso, dow) : rest();
  }
  if (isTravel(iso)) return hotelDay(iso, dow);
  return generic(dow, n);
}

export function seasonWeek(monday: string, n: number): { phase: string; volume: string; focus: string; gate: string } | null {
  const w = W[monday];
  if (w && RUNNA_FOCUS[monday]) return { phase: w.phase, volume: `Target ${runnaWeekKm(monday)} km${RACE_SUFFIX[monday] ?? ''}`, focus: RUNNA_FOCUS[monday], gate };
  if (w) return { phase: w.phase, volume: `Target ${w.km}`, focus: w.focus, gate };
  if (monday === '2027-03-08') return { phase: 'BRIDGE · TAIPEI', volume: 'Target 10–15 km + race', focus: 'Second week after Osaka: easy legs, one short HYROX touch, then HYROX Taipei on Saturday. Finish strong; Osaka came first.', gate };
  if (monday === '2027-03-15') return { phase: 'RECOVER · AFTER TAIPEI', volume: 'Target 20–25 km', focus: 'Travel home Monday, then a gentle return to lifting and running.', gate };
  if (monday >= '2027-03-01' && monday < '2027-03-22') return { phase: 'RECOVERY · OSAKA', volume: 'Target 0–30 km', focus: 'Marathon recovery first, then a gradual return.', gate };
  if (monday < CUTOVER) return null;
  const deload = n % 4 === 3;
  return { phase: deload ? 'DELOAD' : 'BUILD · HYBRID', volume: deload ? 'Target 33 km' : 'Target 45–50 km', focus: deload ? 'Deload: three double days, shorter runs.' : 'Two sessions a day, Monday to Friday: run in the morning, strength or HYROX in the afternoon. Long run Saturday, rest Sunday. Worlds training only with a confirmed slot.', gate };
}

export const isFlightDay = (iso: string) => travelWindows.some(([a, b]) => iso === a || iso === b);
const DOWS = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'];
function afternoon(day: Day): Spec | undefined {
  const iso = day.iso!;
  if (PM[iso]) return PM[iso];
  if (iso < GENERIC_FROM) return undefined;
  const n = Math.floor((Date.parse(`${iso}T12:00:00Z`) - Date.parse('2026-09-14T12:00:00Z')) / (7 * 86400000));
  return genericPM(DOWS.indexOf(day.dow), n);
}
// The planned afternoon session for a day, or undefined when the day has one session.
// To 9 Dec no travel day had a second session; from 10 Dec only flight days are single.
function plannedAfternoon(day: Day): Spec | undefined {
  const pm = day.iso ? afternoon(day) : undefined;
  if (!pm) return undefined;
  const away = day.iso! < REFRESH_FROM ? day.travel : isFlightDay(day.iso!);
  return day.race || away || ['REST', 'RECOVERY'].includes(day.type) ? undefined : pm;
}
export function seasonAfternoon(day: Day): Day['pm'] {
  const pm = plannedAfternoon(day);
  return pm && { title: pm.title!, type: pm.type!, duration: pm.duration!, rpe: pm.rpe, note: pm.note, blocks: pm.blocks ?? [] };
}
// Hotel versions for the site's "Adjust today" (a per-device view; the plan does not change).
const asLib = (s: Spec) => ({ title: s.title!, kind: s.type!, duration: s.duration!, rpe: s.rpe, blocks: s.blocks ?? [] });
export const hotelLibrary = {
  lower: asLib(hotel.strengthA()), upper: asLib(hotel.upper()), hyrox: asLib(hotel.hyrox()),
  light: asLib({ title: 'Hotel light · bike + trunk', type: 'HYROX', duration: '25 min', rpe: '4', blocks: [block('EASY', ['Easy bike or treadmill walk 10 min.', 'Goblet squat 2 × 10, light · dumbbell thrusters 2 × 10, light.', 'Dead bug 2 × 8/side · side plank 2 × 30 sec/side. 5 min hips and ankles.'])] }),
};
// Headline numbers for the sub-60 strip: part, target, Guangzhou.
export const sub60Summary = [
  ['Runs', '4:22/km', '4:55/km'],
  ['Stations', '21:30', '25:07'],
  ['Roxzone', '3:30', '4:19'],
];
export function seasonSecondary(day: Day): Day['secondary'] {
  const single = { title: 'No second workout today', items: ['One session today. Rest, food and sleep are the work.'] };
  const has = day.iso ? afternoon(day) : undefined;
  const pm = plannedAfternoon(day);
  if (has) {
    if (!pm) return single;
    const after = ['EASY', 'QUALITY', 'LONG'].includes(day.type) ? 'the run' : 'the morning session';
    return { title: `Afternoon · ${pm.title} · ${pm.duration}`, items: [`At least 6 hours after ${after}, with a full meal in between.`, ...(pm.note ? [pm.note] : []), ...(pm.blocks ?? []).map(b => `${b.label}: ${b.items.join(' ')}`)] };
  }
  if (day.iso && inRunna(day.iso)) return single;
  if (day.race || day.travel || ['REST', 'RECOVERY'].includes(day.type) || /TAPER|RECOVER/.test(day.title)) return { title: 'No second workout today', items: ['One session today. Rest, food and sleep are the work.'] };
  if (day.type === 'EASY' && day.dow === 'TUE') return { title: 'Optional · upper muscle · 30 min', items: ['At least 6 hours after the run. Incline dumbbell press 3 × 10 · cable row 3 × 12 · lateral raise 2 × 15 · curl 2 × 12.', 'Leave 2 reps in reserve. Skip it when sleep was short.'] };
  return { title: 'Optional · mobility · 15 min', items: ['Hips, ankles and thoracic spine. Dead bug and side plank 2 sets each.'] };
}

// Next-weeks outlook for the Season tab is derived from the week table itself.
export const weekTable = W;
