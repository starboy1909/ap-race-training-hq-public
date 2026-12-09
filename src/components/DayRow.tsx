import type { ReactNode } from 'react';
import { dateOf } from '../lib/dates.ts';
import { typeColour } from './TypePill.tsx';
import type { Day } from '../lib/types.ts';

// One day of the week on one line: date, a dot per session, the titles, and what is done. Opens in place.
export function DayRow({ day, completed, selected, today, onSelect, children }: { day: Day; completed: Record<string, boolean>; selected: boolean; today?: boolean; onSelect: (iso: string) => void; children?: ReactNode }) {
  const rest = day.type === 'REST';
  const total = rest ? 0 : day.pm ? 2 : 1;
  const done = (completed[day.id] ? 1 : 0) + (day.pm && completed[day.id + '-secondary'] ? 1 : 0);
  const text = `${day.race ? day.title.split(' · ')[0] : day.title}${day.pm ? ` + ${day.pm.title.split(' · ')[0]}` : ''}`;
  return <div className={`day${selected ? ' open' : ''}${today ? ' is-today' : ''}${rest ? ' is-rest' : ''}`}>
    <button className="day-head" onClick={() => onSelect(dateOf(day))} aria-expanded={selected}>
      <span className="date">{day.dow}<b>{day.date.split(' ')[0]}</b></span>
      <span className="dots" aria-hidden="true"><i style={{ background: typeColour(day.type) }} />{day.pm && <i style={{ background: typeColour(day.pm.type) }} />}</span>
      <span className="day-name">{text}</span>
      <span className="state">{total > 0 && done === total ? '✓' : done > 0 ? `${done}/${total}` : ''}</span>
    </button>
    {children && <div className="day-body">{children}</div>}
  </div>;
}
