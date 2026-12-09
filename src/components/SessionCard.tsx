import { Sheet } from './Sheet.tsx';
import { TypePill, typeColour } from './TypePill.tsx';
import { targetLine } from '../lib/targets.ts';
import { emphasise } from '../lib/emphasis.ts';
import { ADJUST_LABELS } from '../lib/adjust.ts';
import type { Session } from '../lib/sessions.ts';
import type { Day } from '../lib/types.ts';

// The one number to hit. A long first line is cut at its list of details; the sheet has the full text.
function targetOf(session: Session): string {
  const full = targetLine({ title: session.title, type: session.kind, duration: session.duration, rpe: session.rpe ?? '', blocks: session.blocks.filter(b => !ADJUST_LABELS.includes(b.label)) } as Day);
  return full.length > 120 ? full.split(/: (?=[a-z])/)[0] : full;
}
const meta = (s: Session) => [s.duration, s.rpe ? `RPE ${s.rpe}` : ''].filter(Boolean).join(' · ');
const Bold = ({ text }: { text: string }) => <>{emphasise(text).map((p, i) => p.strong ? <strong key={i}>{p.text}</strong> : p.text)}</>;
// A step that ends in a long comma list (the eight stations, say) shows the list one item per line.
function Rich({ text }: { text: string }) {
  const m = text.match(/^(.{20,}?): ((?:[^,]+, ){3,}[^,]+)$/);
  if (!m) return <Bold text={text} />;
  return <><Bold text={`${m[1]}:`} /><ul className="sub">{m[2].replace(/\.$/, '').split(', ').map((x, i) => <li key={i}><Bold text={x} /></li>)}</ul></>;
}

// A session at a glance: what it is and the number to hit. Tapping it opens the full session.
export function SessionRow({ session, label, done, adjusted, onOpen, onToggle }: { session: Session; label: string; done: boolean; adjusted?: boolean; onOpen: () => void; onToggle: (id: string) => void }) {
  const rest = session.kind === 'REST';
  return <div className={`session-row${done ? ' is-done' : ''}`} style={{ '--type': typeColour(session.kind) } as React.CSSProperties}>
    <button className="session-main" onClick={onOpen} aria-haspopup="dialog">
      <span className="slot"><i aria-hidden="true" />{label}{adjusted && <em>Adjusted</em>}</span>
      <b>{session.title}</b>
      {!rest && <span className="target">{targetOf(session)}</span>}
      <span className="meta">{meta(session)}</span>
    </button>
    {!rest && <button className={`tick${done ? ' on' : ''}`} onClick={() => onToggle(session.id)} aria-pressed={done} aria-label={`${done ? 'Done' : 'Mark as done'}: ${session.title}`}>{done ? '✓' : ''}</button>}
  </div>;
}

// Today's next session, large: the one thing to do now.
export function SessionHero({ session, label, done, adjusted, onOpen, onToggle }: { session: Session; label: string; done: boolean; adjusted?: boolean; onOpen: () => void; onToggle: (id: string) => void }) {
  return <div className="hero" style={{ '--type': typeColour(session.kind) } as React.CSSProperties}>
    <span className="slot"><i aria-hidden="true" />{label}{adjusted && <em>Adjusted</em>}</span>
    <b>{session.title}</b>
    <span className="target">{targetOf(session)}</span>
    <span className="meta">{meta(session)}</span>
    <div className="hero-actions"><button className="primary" onClick={onOpen} aria-haspopup="dialog">Open session</button>
      <button className={`tick${done ? ' on' : ''}`} onClick={() => onToggle(session.id)} aria-pressed={done} aria-label={`${done ? 'Done' : 'Mark as done'}: ${session.title}`}>{done ? '✓' : ''}</button></div>
  </div>;
}
// The day's other session, as one line.
export function SessionLine({ session, label, done, onOpen }: { session: Session; label: string; done: boolean; onOpen: () => void }) {
  return <button className={`mini${done ? ' is-done' : ''}`} onClick={onOpen} aria-haspopup="dialog" style={{ '--type': typeColour(session.kind) } as React.CSSProperties}>
    <i aria-hidden="true" /><span><small>{done ? 'Done' : label}</small>{session.title}</span><em aria-hidden="true">{done ? '✓' : '›'}</em></button>;
}

// The full session, one step per line, with the numbers picked out.
export function SessionSheet({ session, label, done, onToggle, onClose }: { session: Session; label: string; done: boolean; onToggle: (id: string) => void; onClose: () => void }) {
  const rest = session.kind === 'REST';
  return <Sheet label={session.title} onClose={onClose} footer={!rest && <button className={`done-button${done ? ' primary' : ''}`} onClick={() => onToggle(session.id)} aria-pressed={done}>{done ? 'Done ✓' : 'Mark as done'}</button>}>
    <p className="slot"><span>{label}</span><TypePill type={session.kind} /></p>
    <h2>{session.title}</h2>
    {!rest && <p className="target">{targetOf(session)}</p>}
    <p className="muted">{meta(session)}</p>
    {session.note && <p className="coach-note">{session.note}</p>}
    {session.blocks.map((b, i) => <div className="steps" key={i}><h4>{b.label}</h4><ol>{b.items.map((item, j) => <li key={j}><Rich text={item} /></li>)}</ol></div>)}
  </Sheet>;
}
