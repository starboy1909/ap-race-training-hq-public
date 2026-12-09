import { DaySessions } from '../components/DaySessions.tsx';
import { Bar } from '../components/Header.tsx';
import { Sub60Link } from '../components/Sub60.tsx';
import { Icon, kindColour } from '../components/Icon.tsx';
import { weekSessions } from '../lib/sessions.ts';
import { adjustLocked, type AdjustKind } from '../lib/adjust.ts';
import { daysBetween, dateOf } from '../lib/dates.ts';
import type { Day, Week } from '../lib/types.ts';

type Props = { today: string; day?: Day; week?: Week; nextRace?: Day; completed: Record<string, boolean>; onToggle: (id: string) => void; adjust: AdjustKind[]; onAdjust: (kinds: AdjustKind[]) => void; raceIsos: string[] };

// Today: the next session large, the day's other session under it, then the week at a glance.
export function Today({ today, day, week, nextRace, completed, onToggle, adjust, onAdjust, raceIsos }: Props) {
  if (!day || !week) return <section><h2>Season complete</h2><p>No session is planned for {today}. Open the <a href="#calendar">week view</a> to browse the plan.</p></section>;
  const tally = weekSessions(week.days, completed);
  const toRace = nextRace?.iso ? daysBetween(today, nextRace.iso) : undefined;
  const race = nextRace?.title.split(' · ')[0].replace(/^(AIA|BYD) /, '').replace('HYROX ', '').replace('Standard Chartered ', '');
  return <section className="today">
    <Bar>{nextRace && toRace !== undefined && <a className="countdown" href="#races"><b>{toRace === 0 ? 'Today' : `${toRace} day${toRace === 1 ? '' : 's'}`}</b>{race}</a>}</Bar>
    <DaySessions day={day} view="today" completed={completed} onToggle={onToggle} adjust={adjust} onAdjust={onAdjust} locked={adjustLocked(day, raceIsos)} />
    <div className="sec"><h3>This week</h3><span>{tally.done} of {tally.total} done</span></div>
    <div className="wk">{week.days.map(d => { const iso = dateOf(d); const mark = (kind: string, done: boolean) => done ? <u><Icon name="check" /></u> : <i style={{ background: kindColour(kind) }} />;
      return <a key={d.id} href={`#calendar/${iso}`} className={iso === today ? 'now' : undefined} aria-label={`${d.dow} ${d.date}: ${d.title}${d.pm ? `, then ${d.pm.title}` : ''}`}>
        <small>{d.dow.slice(0, 1)}</small><b>{Number(d.date.split(' ')[0])}</b><span className="m">{mark(d.type, !!completed[d.id])}{d.pm && mark(d.pm.type, !!completed[d.id + '-secondary'])}</span></a>; })}</div>
    <Sub60Link />
  </section>;
}
