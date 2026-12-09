import { useState } from 'react';
import { SessionHero, SessionCard, SessionPill, SessionSheet } from './SessionCard.tsx';
import { Sheet } from './Sheet.tsx';
import { Icon } from './Icon.tsx';
import { sessionsOf } from '../lib/sessions.ts';
import { ADJUSTMENTS, applyAdjust, type AdjustKind } from '../lib/adjust.ts';
import { hotelLibrary } from '../seasonPlan';
import type { Day } from '../lib/types.ts';

type Props = { day: Day; view: 'today' | 'week'; completed: Record<string, boolean>; onToggle: (id: string) => void; adjust?: AdjustKind[]; onAdjust?: (kinds: AdjustKind[]) => void; locked?: string };

// A day's sessions. Today: the next one large, the others as cards. Week: one coloured bar each.
// Tapping any of them opens the full session; the per-device "Adjust" choices open from there or from Today.
export function DaySessions({ day, view, completed, onToggle, adjust = [], onAdjust, locked }: Props) {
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
  const next = sessions.findIndex(s => s.kind !== 'REST' && !completed[s.id]);
  const working = sessions.filter(s => s.kind !== 'REST');
  return <div className={`day-sessions ${view}`}>
    {view === 'today' && <>
      {working.length === 0 && <article className="hero rest"><div className="hero-top"><span className="lab">Today</span><span className="ic"><Icon name="moon" /></span></div><h2>Rest day</h2><p>No training. Walk, eat well, sleep 7–9 hours.</p></article>}
      {working.length > 0 && next < 0 && <p className="all-done"><Icon name="check" />All done today</p>}
      {sessions.map((s, i) => s.kind === 'REST' ? null : i === next
        ? <SessionHero key={s.id} session={s} label={labelOf(i)} done={false} adjusted={active.length > 0} onOpen={() => setOpen(s.id)} onToggle={onToggle} />
        : <SessionCard key={s.id} session={s} label={labelOf(i)} done={!!completed[s.id]} adjusted={active.length > 0} onOpen={() => setOpen(s.id)} />)}
      {canAdjust && <button className="quiet" onClick={() => setOpen('adjust')} aria-haspopup="dialog">Adjust today{active.length ? ` · ${active.length} on` : ''}</button>}
    </>}
    {view === 'week' && sessions.map(s => <SessionPill key={s.id} session={s} done={!!completed[s.id]} onOpen={() => setOpen(s.id)} />)}
    {notes.map(n => <p className="adjust-note" key={n}>{n}</p>)}
    {optional && view === 'week' && <details className="optional"><summary>Optional · {optional.title.replace(/^Optional · /, '')}</summary><ul>{optional.items.map(x => <li key={x}>{x}</li>)}</ul>
      <label className="inline"><input type="checkbox" checked={!!completed[day.id + '-secondary']} onChange={() => onToggle(day.id + '-secondary')} />Optional session completed</label></details>}
    {shown >= 0 && <SessionSheet session={sessions[shown]} label={`${labelOf(shown)}${active.length ? ' · adjusted' : ''}`} done={!!completed[sessions[shown].id]} onToggle={onToggle} onClose={() => setOpen(null)} onAdjust={canAdjust && view === 'week' ? () => setOpen('adjust') : undefined} />}
    {open === 'adjust' && onAdjust && <Sheet label="Adjust this day" onClose={() => setOpen(null)} small>
      <h2>Adjust {view === 'today' ? 'today' : 'this day'}</h2>
      <p className="muted">For this day only, saved on this device. The plan and every other day stay as written.</p>
      <div className="adjust-list">{options.map(a => <button key={a.kind} className={adjust.includes(a.kind) ? 'active' : ''} aria-pressed={adjust.includes(a.kind)} onClick={() => flip(a.kind)}><b>{a.label}</b><span>{a.hint}</span></button>)}</div>
      {adjust.length > 0 && <button className="quiet" onClick={() => onAdjust([])}>Reset to plan</button>}
    </Sheet>}
  </div>;
}
