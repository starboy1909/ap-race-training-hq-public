import { sub60Model } from '../seasonPlan';
import { sub60Gaps, clock } from '../lib/gaps.ts';

const g = sub60Gaps(sub60Model);

// One line for Today: the whole gap, and where it is.
export function Sub60Link() {
  return <a className="link-card" href="#profile"><span><b>{clock(g.total.gap)} to find</b>Sub-60 · runs {clock(g.runs.gap)} · stations {clock(g.stationsGap)} · roxzone {clock(g.roxzone.gap)}</span><i aria-hidden="true">›</i></a>;
}

// The gap as a headline with one bar split into runs, stations and roxzone.
export function Sub60Hero() {
  const parts: [string, number, string][] = [['Runs', g.runs.gap, 'var(--type-quality)'], ['Stations', g.stationsGap, 'var(--type-hyrox)'], ['Roxzone', g.roxzone.gap, 'var(--type-strength)']];
  return <div className="gap-hero">
    <span className="lab">Gap to sub-60 · Pro Doubles</span>
    <p className="n">{clock(g.total.gap)}<small>to find</small></p>
    <p>Target {g.total.target} · Guangzhou {g.total.now} (Open loads)</p>
    <div className="stack" role="img" aria-label={parts.map(([n, v]) => `${n} ${clock(v)}`).join(', ')}>{parts.map(([n, v, c]) => <i key={n} style={{ flex: v, background: c }} />)}</div>
    <div className="legend">{parts.map(([n, v, c]) => <span key={n}><i style={{ background: c }} />{n} <b>{clock(v)}</b></span>)}</div>
    {g.drift !== 0 && <p className="drift">The parts add to {Math.abs(g.drift)} sec {g.drift > 0 ? 'more' : 'less'} than the total: Guangzhou’s splits do not sum exactly to its finish time.</p>}
  </div>;
}

// Every part of the race ranked by the time it has to give, biggest first. Bars are scaled to the gap.
export function Sub60Rank() {
  const max = g.ranked[0]?.gap || 1;
  return <div className="rank">
    <div className="rank-row"><b>Running</b><span className="track"><i style={{ width: '100%', background: 'var(--type-quality)' }} /></span><em>{clock(g.runs.gap)}</em><small>4:22/km needed · 4:55/km at Guangzhou</small></div>
    {g.ranked.map(r => <div className="rank-row" key={r.name}><b>{r.name}</b><span className="track"><i style={{ width: `${Math.max(4, Math.round((r.gap / max) * 100))}%`, background: r.name === 'Roxzone' ? 'var(--type-strength)' : 'var(--type-hyrox)' }} /></span><em>{clock(r.gap)}</em><small>{r.target} needed · {r.now} at Guangzhou</small></div>)}
  </div>;
}
