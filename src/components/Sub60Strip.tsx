import { sub60Summary, sub60Model } from '../seasonPlan';

// One line on Today: the three numbers sub-60 needs.
export function Sub60Line() {
  return <a className="sub60-line" href="#profile"><b>Sub-60</b>{sub60Summary.map(([part, target]) => <span key={part}>{part.toLowerCase()} <strong>{target.replace('/km', '')}</strong></span>)}<i aria-hidden="true">›</i></a>;
}

const seconds = (t: string) => { const m = t.match(/(?:(\d+):)?(\d{1,2}):(\d\d)/); return m ? Number(m[1] ?? 0) * 3600 + Number(m[2]) * 60 + Number(m[3]) : 0; };
// Each part of the race: the sub-60 target, the Guangzhou time, and a bar for how much of the time is already there.
export function Sub60Gaps() {
  return <div className="gap-list">{sub60Model.map(([part, target, now, how]) => {
    const t = seconds(target), n = seconds(now); const gap = n - t;
    return <div className={`gap${part === 'Total' ? ' total' : ''}`} key={part}>
      <div className="gap-head"><b>{part}</b><span><strong>{target.split(' ')[0]}</strong> from {now.split(' ')[0]}</span></div>
      <div className="gap-bar" role="img" aria-label={`${part}: target ${target}, Guangzhou ${now}, ${Math.floor(gap / 60)}:${String(gap % 60).padStart(2, '0')} to find`}><i style={{ width: `${n ? Math.round((t / n) * 100) : 0}%` }} /></div>
      <small>{gap > 0 ? `${Math.floor(gap / 60)}:${String(gap % 60).padStart(2, '0')} to find · ` : ''}{how}</small>
    </div>;
  })}</div>;
}
