import type { Day } from './types.ts';
import { isRun, type Block, type Session } from './sessions.ts';

// "Adjust today": a per-device view of one day's sessions. It never changes the plan or any other day.
export type AdjustKind = 'shorter' | 'hotel' | 'noSleds' | 'flat' | 'one' | 'swap';
export const ADJUSTMENTS: { kind: AdjustKind; label: string; hint: string }[] = [
  { kind: 'shorter', label: 'Shorter', hint: 'About 30% less volume; paces and loads stay' },
  { kind: 'hotel', label: 'Hotel gym', hint: 'Dumbbells, bench and treadmill only' },
  { kind: 'noSleds', label: 'No sleds', hint: 'Swaps for sled push and pull' },
  { kind: 'flat', label: 'Feeling flat', hint: 'Same sessions, effort capped at RPE 5' },
  { kind: 'one', label: 'One session', hint: 'Keeps the session that matters most' },
  { kind: 'swap', label: 'Swap order', hint: 'Afternoon session first' },
];
// Blocks that "Adjust" adds in front of a session; the target line skips them.
export const ADJUST_LABELS = ['SHORTER TODAY', 'FEELING FLAT', 'HOTEL GYM', 'NO SLEDS TODAY'];
export type HotelLibrary = Record<'lower' | 'upper' | 'hyrox' | 'light', Omit<Session, 'slot' | 'id'>>;

const HARD = /simulation|rounds|rehearsal|Sleds \+ ergs/i;
const scale = (n: number) => Math.max(1, Math.round(n * 0.7));
const mapItems = (s: Session, f: (item: string) => string): Session => ({ ...s, blocks: s.blocks.map(b => ({ ...b, items: b.items.map(f) })) });
const lead = (s: Session, block: Block): Session => ({ ...s, blocks: [block, ...s.blocks] });

function shorter(s: Session): Session {
  if (s.kind === 'REST' || s.kind === 'RACE') return s;
  let out = s;
  if (s.kind === 'EASY' || s.kind === 'LONG') {
    const km = s.title.match(/(\d+(?:\.\d+)?) ?km/)?.[1];
    if (km) {
      const next = String(Math.max(3, Math.round(Number(km) * 0.7 * 2) / 2));
      const swap = (t: string) => t.replace(new RegExp(`(^|[^\\d.])${km.replace('.', '\\.')}( ?km)`, 'g'), `$1${next}$2`);
      out = { ...mapItems(s, swap), title: swap(s.title) };
    }
  } else {
    // Sets and rounds come down; a load such as "2 × 32 kg" is left alone.
    const sets = (t: string) => t
      .replace(/(\d+) × (?!\d+(?:\.\d+)? ?kg)/g, (_, n) => `${scale(Number(n))} × `)
      .replace(/(\d+) (reps of|rounds|ROUNDS|sets of)/g, (_, n, w) => `${scale(Number(n))} ${w}`);
    out = { ...mapItems(s, sets), title: sets(s.title), blocks: mapItems(s, sets).blocks.map(b => ({ ...b, label: sets(b.label) })) };
  }
  const duration = s.duration.replace(/(\d+)h(\d+)m/g, (_, h, m) => `${Number(h) * 60 + Number(m)}m`).replace(/\d+/g, n => String(Math.max(10, Math.round(Number(n) * 0.7 / 5) * 5)));
  return lead({ ...out, duration }, { label: 'SHORTER TODAY', items: ['About 30% less volume. Paces and loads stay as written.'] });
}

function flat(s: Session): Session {
  if (s.kind === 'REST' || s.kind === 'RACE') return s;
  const line = s.kind === 'QUALITY' ? 'Run the same distance easy: no faster than 5:55/km and heart rate under 150. No fast reps today.'
    : isRun(s) ? 'Same run at the slow end of the range. Walk breaks are fine.'
    : s.kind === 'STRENGTH' ? 'Same exercises, 10% lighter. Stop every set 3 reps short.'
    : 'Half the rounds or reps at an easy pace. Sleds at half load; technique only.';
  return lead({ ...s, rpe: '5 or less' }, { label: 'FEELING FLAT', items: [line] });
}

function hotel(s: Session, lib: HotelLibrary): Session {
  if (s.kind === 'REST' || s.kind === 'RACE' || /^(Hotel|Treadmill)/.test(s.title)) return s;
  if (isRun(s)) return lead(s, { label: 'HOTEL GYM', items: ['Run it on the treadmill at 1% incline. Same distance and paces.'] });
  const pick = HARD.test(s.title) ? lib.hyrox : /touch|Roxzone|Taper/i.test(s.title) ? lib.light : /Lower|squat/i.test(s.title) ? lib.lower : lib.upper;
  return { ...s, ...pick, note: `Hotel version of: ${s.title}.` };
}

function noSleds(s: Session): Session {
  if (!s.blocks.some(b => b.items.some(i => /sled/i.test(i)))) return s;
  return lead(s, { label: 'NO SLEDS TODAY', items: [
    'For each sled push length: 20 m walking lunge with the heaviest dumbbells, or 30 sec pushing the treadmill belt with the power off.',
    'For each sled pull length: 12 heavy bent-over or seated cable rows.',
    'Everything else as written.',
  ] });
}

// Which session to keep when there is time for one: hard HYROX, then a key or long run, then strength, then an easy run.
const weight = (s: Session) => HARD.test(s.title) ? 4 : s.kind === 'QUALITY' || s.kind === 'LONG' ? 3 : s.kind === 'STRENGTH' || s.kind === 'HYROX' ? 2 : 1;

export function applyAdjust(sessions: Session[], kinds: AdjustKind[], lib: HotelLibrary): { sessions: Session[]; notes: string[] } {
  let out = sessions; const notes: string[] = [];
  const has = (k: AdjustKind) => kinds.includes(k);
  if (has('one') && out.length > 1) {
    const keep = [...out].sort((a, b) => weight(b) - weight(a))[0];
    notes.push(`One session today: ${keep.title}. Dropped: ${out.filter(s => s !== keep).map(s => s.title).join(', ')}.`);
    out = [keep];
  }
  if (has('hotel')) out = out.map(s => hotel(s, lib));
  if (has('noSleds')) {
    const next = out.map(noSleds);
    if (next.every((s, i) => s === out[i])) notes.push('No sleds in today’s sessions: nothing to swap.');
    out = next;
  }
  if (has('shorter')) out = out.map(shorter);
  if (has('flat')) out = out.map(flat);
  if (has('swap') && out.length > 1) {
    out = [...out].reverse();
    notes.push('Order swapped. Keep at least 6 hours and a full meal between the two.');
  }
  return { sessions: out, notes };
}

// Why this day cannot be adjusted, if it cannot.
export function adjustLocked(day: Day, raceIsos: string[]): string | undefined {
  if (day.race) return 'Race day: the race plan stays as written.';
  if (day.type === 'REST') return 'Rest day: nothing to adjust.';
  const t = Date.parse(`${day.iso}T12:00:00Z`);
  if (raceIsos.some(r => { const d = Math.round((Date.parse(`${r}T12:00:00Z`) - t) / 86400000); return d === 1 || d === 2; })) return 'Two days before a race: the plan stays as written.';
  return undefined;
}
