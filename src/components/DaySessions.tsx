import { useState, type ReactNode } from 'react';
import { SessionRow, SessionSheet, SessionHero, SessionLine } from './SessionCard.tsx';
import { Sheet } from './Sheet.tsx';
import { sessionsOf } from '../lib/sessions.ts';
import { ADJUSTMENTS, applyAdjust, type AdjustKind } from '../lib/adjust.ts';
import { hotelLibrary } from '../seasonPlan';
import type { Day } from '../lib/types.ts';

type Props = { day: Day; completed: Record<string, boolean>; onToggle: (id: string) => void; adjust?: AdjustKind[]; onAdjust?: (kinds: AdjustKind[]) => void; locked?: string; adjustLabel?: string; extra?: ReactNode; focus?: boolean };

// The day as one or two session rows. Detail and the per-device "Adjust" choices open in a sheet.
export function DaySessions({ day, completed, onToggle, adjust = [], onAdjust, locked, adjustLabel = 'Adjust this day', extra, focus }: Props) {
  const [open, setOpen] = useState<string | null>(null);
  const planned = sessionsOf(day);
  const active = locked ? [] : adjust;
  const { sessions, notes } = applyAdjust(planned, active, hotelLibrary);
  const optional = day.secondary && !day.pm && !day.secondary.title.startsWith('No second') ? day.secondary : undefined;
  const flip = (k: AdjustKind) => onAdjust?.(adjust.includes(k) ? adjust.filter(x => x !== k) : [...adjust, k]);
  const options = ADJUSTMENTS.filter(a => planned.length > 1 || (a.kind !== 'one' && a.kind !== 'swap'));
  const labelOf = (i: number) => sessions.length > 1 ? (i === 0 ? 'Morning' : 'Afternoon') : day.race ? 'Race' : day.type === 'REST' ? 'Rest' : 'Session';
  const shown = sessions.findIndex(s => s.id === open);
  const canAdjust = !!onAdjust && !locked;
  // Focus (Today): the next unticked session is large; the other is one line. All done: every session is a line.
  const next = focus ? sessions.findIndex(s => s.kind !== 'REST' && !completed[s.id]) : -1;
  const working = sessions.filter(s => s.kind !== 'REST');
  return <div className="day-sessions">
    {focus && working.length > 0 && next < 0 && <p className="all-done">All done today ✓</p>}
    <div className="session-list">{sessions.map((s, i) => !focus || s.kind === 'REST' ? <SessionRow key={s.id} session={s} label={labelOf(i)} done={!!completed[s.id]} adjusted={active.length > 0} onOpen={() => setOpen(s.id)} onToggle={onToggle} />
      : i === next ? <SessionHero key={s.id} session={s} label={labelOf(i)} done={false} adjusted={active.length > 0} onOpen={() => setOpen(s.id)} onToggle={onToggle} />
      : <SessionLine key={s.id} session={s} label={next >= 0 && i > next ? `Later · ${labelOf(i)}` : labelOf(i)} done={!!completed[s.id]} onOpen={() => setOpen(s.id)} />)}</div>
    {notes.map(n => <p className="adjust-note" key={n}>{n}</p>)}
    {(canAdjust || extra) && <div className="action-row">
      {canAdjust && <button onClick={() => setOpen('adjust')} aria-haspopup="dialog">{adjustLabel}{active.length ? ` · ${active.length} on` : ''}</button>}
      {extra}
    </div>}
    {optional && <details className="optional"><summary>Optional · {optional.title.replace(/^Optional · /, '')}</summary><ul>{optional.items.map(x => <li key={x}>{x}</li>)}</ul>
      <label className="inline"><input type="checkbox" checked={!!completed[day.id + '-secondary']} onChange={() => onToggle(day.id + '-secondary')} />Optional session completed</label></details>}
    {shown >= 0 && <SessionSheet session={sessions[shown]} label={labelOf(shown)} done={!!completed[sessions[shown].id]} onToggle={onToggle} onClose={() => setOpen(null)} />}
    {open === 'adjust' && onAdjust && <Sheet label={adjustLabel} onClose={() => setOpen(null)} small>
      <h2>{adjustLabel}</h2>
      <p className="muted">For this day only, saved on this device. The plan and every other day stay as written.</p>
      <div className="adjust-list">{options.map(a => <button key={a.kind} className={adjust.includes(a.kind) ? 'active' : ''} aria-pressed={adjust.includes(a.kind)} onClick={() => flip(a.kind)}><b>{a.label}</b><span>{a.hint}</span></button>)}</div>
      {adjust.length > 0 && <button className="ghost reset" onClick={() => onAdjust([])}>Reset to plan</button>}
    </Sheet>}
  </div>;
}
