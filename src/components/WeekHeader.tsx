import { plannedKmRange, weekActualKm, weekRange } from '../lib/calendar.ts';
import { weekSessions } from '../lib/sessions.ts';
import type { Week, LoggedEntry } from '../lib/types.ts';

// The week in two lines: phase and progress. The focus text opens on tap.
export function WeekHeader({ week, completed, index }: { week: Week; completed: Record<string, boolean>; index: Map<string, LoggedEntry[]> }) {
  const range = plannedKmRange(week.volume); const actual = weekActualKm(index, weekRange(week));
  const tally = weekSessions(week.days, completed);
  const pct = tally.total ? Math.round((tally.done / tally.total) * 100) : 0;
  const km = range ? `${actual} of ${range.min === range.max ? range.min : `${range.min}–${range.max}`} km${range.note ? ` ${range.note}` : ''}` : '';
  return <div className="week-summary">
    <p className="phase"><span className="tag">{week.phase}</span><span>{tally.done} of {tally.total} sessions{km ? ` · ${km}` : ''}</span></p>
    <div className="week-meter" role="img" aria-label={`${tally.done} of ${tally.total} sessions done`}><i style={{ width: `${pct}%` }} /></div>
    <details className="focus"><summary>This week’s focus</summary><p>{week.focus}</p></details>
  </div>;
}
