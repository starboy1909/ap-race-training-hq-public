import { TypePill, typeColour } from './TypePill.tsx';
import { targetLine } from '../lib/targets.ts';
import { ADJUST_LABELS } from '../lib/adjust.ts';
import type { Session } from '../lib/sessions.ts';
import type { Day } from '../lib/types.ts';

// One session of the day: what it is, the number to hit, a done button and the full detail.
export function SessionCard({ session, label, done, onToggle, open }: { session: Session; label: string; done: boolean; onToggle: (id: string) => void; open?: boolean }) {
  const rest = session.kind === 'REST';
  const full = targetLine({ title: session.title, type: session.kind, duration: session.duration, rpe: session.rpe ?? '', blocks: session.blocks.filter(b => !ADJUST_LABELS.includes(b.label)) } as Day);
  // A long first line is cut at its list of details; the full text is in the session below.
  const target = full.length > 120 ? full.split(/: (?=[a-z])/)[0] : full;
  return <article className={`session${done ? ' is-done' : ''}`} style={{ '--type': typeColour(session.kind) } as React.CSSProperties}>
    <header>
      <p className="slot"><span>{label}</span><TypePill type={session.kind} /></p>
      <h3>{session.title}</h3>
      {!rest && <p className="target">{target}</p>}
      <p className="muted">{session.duration}{session.rpe ? ` · RPE ${session.rpe}` : ''}</p>
    </header>
    {!rest && <button className={`done-button${done ? ' primary' : ''}`} onClick={() => onToggle(session.id)} aria-pressed={done}>{done ? 'Done ✓' : 'Mark as done'}</button>}
    {session.note && <p className="coach-note">{session.note}</p>}
    <details open={open ? true : undefined}><summary>Full session</summary>
      {session.blocks.map((b, i) => <div className="workout-block" key={i}><h4>{b.label}</h4><ul>{b.items.map((item, j) => <li key={j}>{item}</li>)}</ul></div>)}
    </details>
  </article>;
}
