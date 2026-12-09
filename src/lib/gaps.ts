// The gap to sub-60 from the split table: how much time each part has to give, biggest first.
// Rows are [part, target, Guangzhou, how]; "Runs" and "Total" are handled apart from the stations.
export type Gap = { name: string; target: string; now: string; gap: number; how: string };
export const seconds = (t: string): number => { const m = t.match(/(?:(\d+):)?(\d{1,2}):(\d\d)/); return m ? Number(m[1] ?? 0) * 3600 + Number(m[2]) * 60 + Number(m[3]) : 0; };
export const clock = (n: number): string => `${Math.floor(n / 60)}:${String(n % 60).padStart(2, '0')}`;

// `stationsGap` is the sum of the eight stations. `drift` is how far the parts overshoot the official total
// (race splits rarely add up exactly to the finish time).
export function sub60Gaps(model: string[][]): { total: Gap; runs: Gap; roxzone: Gap; stationsGap: number; drift: number; ranked: Gap[] } {
  const rows: Gap[] = model.map(([part, target, now, how]) => ({ name: part.split(' · ')[0], target: target.split(' ')[0], now: now.split(' ')[0], gap: seconds(now) - seconds(target), how }));
  const find = (n: string) => rows.find(r => r.name === n)!;
  const total = find('Total'), runs = find('Runs'), roxzone = find('Roxzone');
  const ranked = rows.filter(r => r.name !== 'Total' && r.name !== 'Runs').sort((a, b) => b.gap - a.gap);
  const stationsGap = ranked.filter(r => r.name !== 'Roxzone').reduce((n, r) => n + r.gap, 0);
  return { total, runs, roxzone, stationsGap, drift: runs.gap + stationsGap + roxzone.gap - total.gap, ranked };
}
