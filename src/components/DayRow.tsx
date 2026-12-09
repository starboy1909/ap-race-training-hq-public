import type { ReactNode } from 'react';
import { dateOf } from '../lib/dates.ts';
import { dayStatus } from '../lib/calendar.ts';
import { typeColour } from './TypePill.tsx';
import type { Day, LoggedEntry } from '../lib/types.ts';

// One day of the week: date, the morning and afternoon titles, and what is done. Opens in place.
export function DayRow({ day, completed, index, selected, today, onSelect, children }: { day: Day; completed: Record<string, boolean>; index: Map<string, LoggedEntry[]>; selected: boolean; today?: boolean; onSelect: (iso: string) => void; children?: ReactNode }) {
  const status = dayStatus(day, completed, index);
  const line = (title: string, type: string, done: boolean) => <span className="line"><i style={{ background: typeColour(type) }} aria-hidden="true" />{title}{done && <em> ✓</em>}</span>;
  return <div className={`day${selected ? ' open' : ''}${today ? ' is-today' : ''}`}>
    <button className="day-head" onClick={() => onSelect(dateOf(day))} aria-expanded={selected}>
      <span className="date">{day.dow}<b>{day.date.split(' ')[0]}</b></span>
      <span className="day-name">{line(day.title, day.type, !!completed[day.id])}{day.pm && line(day.pm.title, day.pm.type, !!completed[day.id + '-secondary'])}
        {(day.race || day.travel || status.includes('logged')) && <small>{[day.race ? 'Race' : '', day.travel ? 'Away' : '', status.includes('logged') ? 'Logged' : ''].filter(Boolean).join(' · ')}</small>}</span>
      <span className="chev" aria-hidden="true">{selected ? '−' : '+'}</span>
    </button>
    {children && <div className="day-body">{children}</div>}
  </div>;
}
