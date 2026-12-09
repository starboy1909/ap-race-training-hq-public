import { useEffect, useState } from 'react';
import { DaySessions } from '../components/DaySessions.tsx';
import { Bar } from '../components/Header.tsx';
import { adjustLocked, type AdjustKind } from '../lib/adjust.ts';
import { weekSessions } from '../lib/sessions.ts';
import { dateOf } from '../lib/dates.ts';
import { findWeekForDate, plannedKmRange, weekActualKm, weekRange } from '../lib/calendar.ts';
import type { Week, LoggedEntry, Route } from '../lib/types.ts';

type Props = { weeks: Week[]; today: string; routeDate?: string; completed: Record<string, boolean>; index: Map<string, LoggedEntry[]>; onToggle: (id: string) => void; adjust: Record<string, AdjustKind[]>; onAdjust: (iso: string, kinds: AdjustKind[]) => void; raceIsos: string[]; navigate: (r: Route, opts?: { replace?: boolean }) => void };

const MONTH = (d: string) => d.split(' ')[1].charAt(0) + d.split(' ')[1].slice(1).toLowerCase();
// "14–20 Dec", or "28 Dec – 3 Jan" across a month end.
const rangeOf = (w: Week) => { const a = w.days[0].date, b = w.days[6].date; return MONTH(a) === MONTH(b) ? `${Number(a.split(' ')[0])}–${Number(b.split(' ')[0])} ${MONTH(b)}` : `${Number(a.split(' ')[0])} ${MONTH(a)} – ${Number(b.split(' ')[0])} ${MONTH(b)}`; };

// The week as one list: a row per day, a coloured bar per session. Tapping a bar opens the session.
export function Calendar({ weeks, today, routeDate, completed, index, onToggle, adjust, onAdjust, raceIsos, navigate }: Props) {
  const first = dateOf(weeks[0].days[0]), last = dateOf(weeks[weeks.length - 1].days[6]);
  const initial = routeDate ?? (today >= first && today <= last ? today : last);
  const [selected, setSelected] = useState(initial);
  useEffect(() => { if (routeDate && routeDate !== selected) setSelected(routeDate); }, [routeDate]); // eslint-disable-line react-hooks/exhaustive-deps
  const week = findWeekForDate(weeks, selected) ?? weeks[weeks.length - 1];
  const i = weeks.indexOf(week);
  const select = (iso: string) => { setSelected(iso); navigate({ tab: 'calendar', date: iso }, { replace: true }); };
  const goWeek = (n: number) => { const w = weeks[i + n]; if (w) select(dateOf(w.days[0])); };
  const tally = weekSessions(week.days, completed);
  const range = plannedKmRange(week.volume); const actual = weekActualKm(index, weekRange(week));
  const thisWeek = week.days.some(d => dateOf(d) === today);
  return <section className="week-screen">
    <Bar title={rangeOf(week)}>
      <button className="round" onClick={() => goWeek(-1)} disabled={i === 0} aria-label="Previous week">‹</button>
      <button className="round" onClick={() => goWeek(1)} disabled={i === weeks.length - 1} aria-label="Next week">›</button>
      <span className="ring" style={{ '--p': `${tally.total ? Math.round((tally.done / tally.total) * 100) : 0}%` } as React.CSSProperties} role="img" aria-label={`${tally.done} of ${tally.total} sessions done`}><span>{tally.done}/{tally.total}</span></span>
    </Bar>
    <details className="phase"><summary><span className="tag">{week.phase}</span>{range && <span>{actual} of {range.min === range.max ? range.min : `${range.min}–${range.max}`} km</span>}{!thisWeek && <a href={`#calendar/${today}`} onClick={e => { e.preventDefault(); select(today); }}>This week</a>}<i aria-hidden="true">ⓘ</i></summary><p>{week.focus}</p></details>
    <div className="agenda">{week.days.map(d => { const iso = dateOf(d); const logged = index.get(iso) ?? [];
      return <div className={`aday${iso === today ? ' now' : ''}`} key={d.id}>
        <div className="d"><small>{d.dow}</small><b>{Number(d.date.split(' ')[0])}</b></div>
        <div className="pills"><DaySessions day={d} view="week" completed={completed} onToggle={onToggle} adjust={adjust[iso]} onAdjust={iso >= today ? kinds => onAdjust(iso, kinds) : undefined} locked={adjustLocked(d, raceIsos)} />
          {logged.length > 0 && <p className="logged-line">Logged: {logged.map(e => [e.km !== undefined ? `${e.km} km` : e.title, e.pace].filter(Boolean).join(' · ')).join(' + ')}</p>}</div>
      </div>; })}</div>
  </section>;
}
