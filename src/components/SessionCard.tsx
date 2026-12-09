import { Sheet } from './Sheet.tsx';
import { Icon, kindColour, kindIcon } from './Icon.tsx';
import { emphasise } from '../lib/emphasis.ts';
import { sessionStats, shortTitle } from '../lib/stats.ts';
import type { Session } from '../lib/sessions.ts';

type CardProps = { session: Session; label: string; done: boolean; adjusted?: boolean; onOpen: () => void };
const tone = (s: Session) => ({ '--c': kindColour(s.kind) } as React.CSSProperties);
// "8 × 1 km" and "5.5 km" as a large number with small units.
function Big({ stat }: { stat: string }) {
  const m = stat.match(/^(≤ )?([\d.:–-]+)(?: × ([\d.]+))? ?(.*)$/);
  if (!m || !/^\d/.test(m[2])) return <span className="big word">{stat}</span>;
  return <span className="big">{m[1]}{m[2]}{m[3] && <><small> × </small>{m[3]}</>}{m[4] && <small>{m[4]}</small>}</span>;
}
const Bold = ({ text }: { text: string }) => <>{emphasise(text).map((p, i) => p.strong ? <strong key={i}>{p.text}</strong> : p.text)}</>;
// A step that ends in a long comma list (the eight stations, say) shows the list as tiles.
function Step({ text }: { text: string }) {
  const m = text.match(/^(.{20,}?): ((?:[^,]+, ){3,}[^,]+)$/);
  if (!m) return <li><Bold text={text} /></li>;
  return <li><Bold text={`${m[1]}:`} /><ul className="tiles">{m[2].replace(/\.$/, '').split(', ').map((x, i) => <li key={i}><Bold text={x} /></li>)}</ul></li>;
}

// Today's next session: a solid card in its type colour, with the number that defines it and two buttons.
export function SessionHero({ session, label, done, adjusted, onOpen, onToggle }: CardProps & { onToggle: (id: string) => void }) {
  const stats = sessionStats(session);
  return <article className="hero" style={tone(session)}>
    <div className="hero-top"><span className="lab">{label} · up next{adjusted ? ' · adjusted' : ''}</span><span className="ic"><Icon name={kindIcon(session.kind)} /></span></div>
    <h2>{shortTitle(session.title)}</h2>
    {stats[0] && <Big stat={stats[0]} />}
    {stats.length > 1 && <div className="stat-chips">{stats.slice(1).map(x => <span key={x}>{x}</span>)}</div>}
    <div className="hero-acts"><button className="open" onClick={onOpen} aria-haspopup="dialog">Open</button>
      <button className="done" onClick={() => onToggle(session.id)} aria-pressed={done}><Icon name="check" />Done</button></div>
  </article>;
}

// A session as a compact card: the day's other session, or a finished one.
export function SessionCard({ session, label, done, adjusted, onOpen }: CardProps) {
  const rest = session.kind === 'REST';
  return <button className={`scard${done ? ' is-done' : ''}`} style={tone(session)} onClick={onOpen} aria-haspopup="dialog">
    <span className="ic"><Icon name={done ? 'check' : kindIcon(session.kind)} /></span>
    <span className="tx"><span className="lab">{done ? `Done · ${label}` : label}{adjusted ? ' · adjusted' : ''}</span><b>{shortTitle(session.title)}</b>{!rest && <span className="sub">{sessionStats(session).join(' · ')}</span>}</span>
    <span className="go" aria-hidden="true">›</span>
  </button>;
}

// A session as one coloured bar in the week list.
export function SessionPill({ session, done, onOpen }: { session: Session; done: boolean; onOpen: () => void }) {
  if (session.kind === 'REST') return <div className="spill rest"><span className="pi"><Icon name="moon" /></span><b>Rest</b></div>;
  return <button className={`spill${done ? ' is-done' : ''}`} style={tone(session)} onClick={onOpen} aria-haspopup="dialog" aria-label={`${session.title}${done ? ', done' : ''}`}>
    <span className="pi"><Icon name={done ? 'check' : kindIcon(session.kind)} /></span><b>{shortTitle(session.title)}</b><em>{sessionStats(session)[0] ?? ''}</em>
  </button>;
}

// The full session: a header in its colour with the key numbers, then one step per line with the numbers bold.
export function SessionSheet({ session, label, done, onToggle, onClose, onAdjust }: { session: Session; label: string; done: boolean; onToggle: (id: string) => void; onClose: () => void; onAdjust?: () => void }) {
  const rest = session.kind === 'REST';
  const stats = sessionStats(session);
  return <Sheet label={session.title} onClose={onClose} tone={kindColour(session.kind)}
    head={<div className="sheet-head"><span className="lab">{label}</span><h2>{shortTitle(session.title)}</h2>{stats.length > 0 && <div className="stat-chips">{stats.map(x => <span key={x}>{x}</span>)}</div>}</div>}
    footer={!rest && <button className={`sheet-done${done ? ' on' : ''}`} onClick={() => onToggle(session.id)} aria-pressed={done}><Icon name="check" />{done ? 'Done · tap to undo' : 'Mark as done'}</button>}>
    {session.note && <p className="coach-note">{session.note}</p>}
    {session.blocks.map((b, i) => <div className="steps" key={i}><h4>{b.label}</h4><ol>{b.items.map((item, j) => <Step key={j} text={item} />)}</ol></div>)}
    {onAdjust && <button className="quiet" onClick={onAdjust}>Adjust this day</button>}
  </Sheet>;
}
