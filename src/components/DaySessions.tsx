import { SessionCard } from './SessionCard.tsx';
import { sessionsOf } from '../lib/sessions.ts';
import { ADJUSTMENTS, applyAdjust, type AdjustKind } from '../lib/adjust.ts';
import { hotelLibrary } from '../seasonPlan';
import type { Day } from '../lib/types.ts';

type Props = { day: Day; completed: Record<string, boolean>; onToggle: (id: string) => void; open?: boolean; adjust?: AdjustKind[]; onAdjust?: (kinds: AdjustKind[]) => void; locked?: string };

// The day as one or two session cards, with the per-device "Adjust today" controls above them.
export function DaySessions({ day, completed, onToggle, open, adjust = [], onAdjust, locked }: Props) {
  const planned = sessionsOf(day);
  const { sessions, notes } = applyAdjust(planned, locked ? [] : adjust, hotelLibrary);
  const optional = day.secondary && !day.pm && !day.secondary.title.startsWith('No second') ? day.secondary : undefined;
  const flip = (k: AdjustKind) => onAdjust?.(adjust.includes(k) ? adjust.filter(x => x !== k) : [...adjust, k]);
  const options = ADJUSTMENTS.filter(a => planned.length > 1 || (a.kind !== 'one' && a.kind !== 'swap'));
  return <div className="day-sessions">
    {onAdjust && <div className="adjust" role="group" aria-label="Adjust this day">
      <p className="eyebrow">ADJUST THIS DAY</p>
      {locked ? <p className="muted">{locked}</p> : <>
        <div className="adjust-row">{options.map(a => <button key={a.kind} className={adjust.includes(a.kind) ? 'active' : ''} aria-pressed={adjust.includes(a.kind)} title={a.hint} onClick={() => flip(a.kind)}>{a.label}</button>)}
          {adjust.length > 0 && <button className="ghost" onClick={() => onAdjust([])}>Reset to plan</button>}</div>
        <p className="muted">{adjust.length ? 'Adjusted on this device for this day only. The plan and every other day are unchanged.' : 'Small changes for this day only, saved on this device. The plan does not change.'}</p>
        {notes.map(n => <p className="adjust-note" key={n}>{n}</p>)}
      </>}
    </div>}
    <div className={`session-grid${sessions.length > 1 ? ' two' : ''}`}>
      {sessions.map((s, i) => <SessionCard key={s.id} session={s} label={sessions.length > 1 ? (i === 0 ? 'MORNING' : 'AFTERNOON · 6 H LATER') : day.type === 'REST' ? 'TODAY' : 'ONE SESSION'} done={!!completed[s.id]} onToggle={onToggle} open={open} />)}
    </div>
    {optional && <div className="secondary"><p className="eyebrow">OPTIONAL</p><h4>{optional.title}</h4><ul>{optional.items.map(x => <li key={x}>{x}</li>)}</ul>
      <label className="inline"><input type="checkbox" checked={!!completed[day.id + '-secondary']} onChange={() => onToggle(day.id + '-secondary')} />Optional session completed</label></div>}
  </div>;
}
