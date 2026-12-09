import { sub60Summary } from '../seasonPlan';

// The gap to sub-60 at a glance: target beside the Guangzhou race.
export function Sub60Strip({ race, days }: { race?: string; days?: number }) {
  return <div className="sub60">
    <div className="sub60-head"><p className="eyebrow">SUB-60 · PRO DOUBLES</p>{race && days !== undefined && <a className="chip accent" href="#races">{race} in {days} day{days === 1 ? '' : 's'}</a>}</div>
    <div className="sub60-tiles">{sub60Summary.map(([part, target, now]) => <div key={part}><small>{part.toUpperCase()}</small><b>{target}</b><span>Guangzhou {now}</span></div>)}</div>
    <p className="muted">Target 59:56 against 1:08:42 at Guangzhou (Open). <a href="#more/coach">Every station split</a></p>
  </div>;
}
