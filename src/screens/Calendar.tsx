import { useEffect, useState } from 'react';
import { DaySessions } from '../components/DaySessions.tsx';
import { DayRow } from '../components/DayRow.tsx';
import { WeekStrip } from '../components/WeekStrip.tsx';
import { WeekHeader } from '../components/WeekHeader.tsx';
import { Logged } from '../components/Logged.tsx';
import { adjustLocked, type AdjustKind } from '../lib/adjust.ts';
import { dateOf } from '../lib/dates.ts';
import { findWeekForDate } from '../lib/calendar.ts';
import type { Week, LoggedEntry, Route } from '../lib/types.ts';

type Props = { weeks: Week[]; today: string; routeDate?: string; completed: Record<string, boolean>; index: Map<string, LoggedEntry[]>; onToggle: (id: string) => void; adjust: Record<string, AdjustKind[]>; onAdjust: (iso: string, kinds: AdjustKind[]) => void; raceIsos: string[]; navigate: (r: Route, opts?: { replace?: boolean }) => void };

// The week as one list of seven days. The selected day opens in place.
export function Calendar({ weeks, today, routeDate, completed, index, onToggle, adjust, onAdjust, raceIsos, navigate }: Props) {
  const first = dateOf(weeks[0].days[0]), last = dateOf(weeks[weeks.length - 1].days[6]);
  const initial = routeDate ?? (today >= first && today <= last ? today : last);
  const [selected, setSelected] = useState(initial);
  useEffect(() => { if (routeDate && routeDate !== selected) setSelected(routeDate); }, [routeDate]); // eslint-disable-line react-hooks/exhaustive-deps
  const week = findWeekForDate(weeks, selected) ?? weeks[weeks.length - 1];
  const i = weeks.indexOf(week);
  const select = (iso: string) => { setSelected(iso); navigate({ tab: 'calendar', date: iso }, { replace: true }); };
  const goWeek = (n: number) => { const w = weeks[i + n]; if (w) select(dateOf(w.days[0])); };
  return <section className="week-screen">
    <div className="section-head"><div><p className="eyebrow">WEEK</p><h2>{week.dates}</h2></div>
      <div className="week-tools"><button onClick={() => select(today)}>Today</button>
        <label className="jump"><span className="visually-hidden">Jump to week</span><select value={week.id} onChange={e => { const w = weeks.find(x => x.id === e.target.value); if (w) select(dateOf(w.days[0])); }}>{weeks.map(w => <option key={w.id} value={w.id}>{w.label} · {w.dates} · {w.phase}</option>)}</select></label></div></div>
    <WeekStrip week={week} today={today} selected={selected} completed={completed} index={index} onSelect={select} onPrev={() => goWeek(-1)} onNext={() => goWeek(1)} />
    <WeekHeader week={week} completed={completed} index={index} />
    <div className="day-list">{week.days.map(d => { const iso = dateOf(d); const open = iso === selected;
      return <DayRow key={d.id} day={d} completed={completed} index={index} selected={open} today={iso === today} onSelect={select}>
        {open && <><DaySessions day={d} completed={completed} onToggle={onToggle} adjust={adjust[iso]} onAdjust={iso >= today ? kinds => onAdjust(iso, kinds) : undefined} locked={adjustLocked(d, raceIsos)} />
          {(index.get(iso)?.length ?? 0) > 0 && <Logged entries={index.get(iso)!} title="Logged this day" />}</>}
      </DayRow>; })}</div>
    <p className="muted gate">{week.gate || 'Historical prescriptions and verified workout details are preserved. A tick is your own log; it does not prove a synced completion.'}</p>
  </section>;
}
