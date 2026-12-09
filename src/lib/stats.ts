import type { Session } from './sessions.ts';

// The two or three numbers that define a session, for its card: "5.5 km", "30–35 min", "≤ 5:55/km".
// Read from the session's own title and steps; nothing is invented.
type S = Pick<Session, 'title' | 'kind' | 'duration' | 'rpe' | 'blocks'>;

// "30m–35m" → "30–35 min", "2h10m–2h20m" → "2h10–2h20". Anything that is not a plain duration is returned as is.
export function tidyDuration(d: string): string {
  if (!/^~?\d+(h\d+)?m?([–-]\d+(h\d+)?m?)?( min)?$/.test(d)) return d;
  if (d.includes('h')) return d.replace(/(\d+)h(\d+)m?/g, (_, h, m) => `${h}h${String(m).padStart(2, '0')}`);
  return `${d.replace(/ min$/, '').replace(/(\d+)m/g, '$1')} min`;
}

// The name without its trailing detail: "Easy Run · 5.5 km" → "Easy Run".
export const shortTitle = (title: string): string => title.split(' · ')[0];

export function sessionStats(s: S): string[] {
  if (s.kind === 'REST') return [];
  const out: string[] = [];
  const reps = s.title.match(/\d+ × \d+(?:\.\d+)? ?(?:km|min|m)\b|\d+ rounds/)?.[0];
  const km = s.title.match(/(\d+(?:\.\d+)?) ?km/)?.[1];
  const run = ['EASY', 'LONG', 'QUALITY', 'RUN'].includes(s.kind);
  if (reps) out.push(reps); else if (km && run) out.push(`${km} km`);
  if (/\d/.test(s.duration) && tidyDuration(s.duration) !== out[0]) out.push(tidyDuration(s.duration));
  const text = s.blocks.map(b => b.items.join(' ')).join(' ');
  const cap = text.match(/no faster than (\d:\d\d)\/km/)?.[1];
  const range = text.match(/(\d:\d\d[–-]\d:\d\d)\/km/)?.[1];
  const at = text.match(/ at (\d:\d\d)\/km/)?.[1];
  if (s.kind === 'EASY' || s.kind === 'LONG' || s.kind === 'RUN') { if (cap) out.push(`≤ ${cap}/km`); else if (range) out.push(`${range}/km`); }
  else if (s.kind !== 'STRENGTH' && (at || range)) out.push(`${s.kind === 'QUALITY' ? at ?? range : range ?? at}/km`);
  if (out.length < 3 && s.rpe && /\d/.test(s.rpe)) out.push(`RPE ${s.rpe}`);
  if (!out.length && s.duration) out.push(s.duration);
  return out.slice(0, 3);
}
