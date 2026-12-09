import { DaySessions } from '../components/DaySessions.tsx';
import { Sub60Strip } from '../components/Sub60Strip.tsx';
import { Logged } from '../components/Logged.tsx';
import { nextKeySession, trackOptionLine, daysToRace } from '../lib/targets.ts';
import { plannedKmRange, weekActualKm, weekRange } from '../lib/calendar.ts';
import { sessionsOf, weekSessions } from '../lib/sessions.ts';
import { adjustLocked, type AdjustKind } from '../lib/adjust.ts';
import { shiftIso, fmtShort } from '../lib/dates.ts';
import type { Day, Week, LoggedEntry } from '../lib/types.ts';

type Props = { today: string; day?: Day; week?: Week; days: Day[]; nextRace?: Day; completed: Record<string, boolean>; index: Map<string, LoggedEntry[]>; onToggle: (id: string) => void; adjust: AdjustKind[]; onAdjust: (kinds: AdjustKind[]) => void; raceIsos: string[] };

export function Today({ today, day, week, days, nextRace, completed, index, onToggle, adjust, onAdjust, raceIsos }: Props) {
  if (!day || !week) return <section><p className="eyebrow">TODAY</p><h2>Season complete</h2><p>No session is planned for {today}. Open the <a href="#calendar">calendar</a> to browse the plan.</p></section>;
  const next = nextKeySession(days, today); const toRace = daysToRace(today, nextRace); const track = trackOptionLine(day);
  const range = plannedKmRange(week.volume); const actual = weekActualKm(index, weekRange(week));
  const logged = [...(index.get(today) ?? []), ...(index.get(shiftIso(today, -1)) ?? [])];
  const count = sessionsOf(day).length; const tally = weekSessions(week.days, completed);
  const headline = day.race ? 'Race day' : day.type === 'REST' ? 'Rest day' : count > 1 ? 'Two sessions today' : 'One session today';
  return <section className="today">
    <div className="today-head"><div className="dateline"><span>{day.dow} {day.date}</span><span>·</span><span>{week.phase}</span>{day.travel && <span className="tag">AWAY</span>}</div>
      <h2>{headline}</h2></div>
    <Sub60Strip race={nextRace?.title.split(' · ')[0]} days={toRace} />
    <DaySessions day={day} completed={completed} onToggle={onToggle} open adjust={adjust} onAdjust={onAdjust} locked={adjustLocked(day, raceIsos)} />
    {(next || track) && <div className="chips">
      {next && <a className="chip" href={`#calendar/${next.iso}`}>Next key: {fmtShort(next.iso!)} · {next.title}</a>}
      {track && <span className="chip">{track}</span>}
    </div>}
    <Logged entries={logged} title="Logged · today and yesterday" />
    <div className="callout"><b>{week.label} · {week.dates}</b><p>{week.focus}</p><p className="muted">{tally.done} of {tally.total} sessions marked{range ? ` · ${actual} km logged of ${range.min === range.max ? range.min : `${range.min}–${range.max}`} km` : ''} · <a href="#calendar">open the week</a></p></div>
    <p className="muted">{week.gate || 'Train as written. Only pain that changes how you move, illness or fever changes the session.'}</p>
  </section>;
}
