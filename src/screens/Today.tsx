import { DaySessions } from '../components/DaySessions.tsx';
import { Sub60Line } from '../components/Sub60Strip.tsx';
import { plannedKmRange, weekActualKm, weekRange } from '../lib/calendar.ts';
import { sessionsOf, weekSessions } from '../lib/sessions.ts';
import { adjustLocked, type AdjustKind } from '../lib/adjust.ts';
import type { Day, Week, LoggedEntry } from '../lib/types.ts';

type Props = { today: string; day?: Day; week?: Week; completed: Record<string, boolean>; index: Map<string, LoggedEntry[]>; onToggle: (id: string) => void; adjust: AdjustKind[]; onAdjust: (kinds: AdjustKind[]) => void; raceIsos: string[] };

// One question: what do I do today? Two rows, two ticks. Everything else is one tap away.
export function Today({ today, day, week, completed, index, onToggle, adjust, onAdjust, raceIsos }: Props) {
  if (!day || !week) return <section><p className="eyebrow">TODAY</p><h2>Season complete</h2><p>No session is planned for {today}. Open the <a href="#calendar">week view</a> to browse the plan.</p></section>;
  const range = plannedKmRange(week.volume); const actual = weekActualKm(index, weekRange(week));
  const count = sessionsOf(day).length; const tally = weekSessions(week.days, completed);
  const headline = day.race ? 'Race day' : day.type === 'REST' ? 'Rest day' : count > 1 ? 'Two sessions today' : 'One session today';
  const pct = tally.total ? Math.round((tally.done / tally.total) * 100) : 0;
  return <section className="today">
    <p className="dateline">{day.dow} {day.date} · {week.phase}{day.travel ? ' · away' : ''}</p>
    <h2>{headline}</h2>
    <DaySessions day={day} completed={completed} onToggle={onToggle} adjust={adjust} onAdjust={onAdjust} locked={adjustLocked(day, raceIsos)} adjustLabel="Adjust today" />
    <Sub60Line />
    <a className="week-row" href="#calendar">
      <span><b>This week</b>{tally.done} of {tally.total} sessions{range ? ` · ${actual} of ${range.min === range.max ? range.min : `${range.min}–${range.max}`} km` : ''}</span>
      <span className="week-meter" aria-hidden="true"><i style={{ width: `${pct}%` }} /></span>
      <i aria-hidden="true">›</i>
    </a>
    <p className="muted gate">Train as written. Only pain that changes how you move, illness or fever changes the session.</p>
  </section>;
}
