import { Fold } from '../components/Fold.tsx';
import { chronologicalRaces as races, procamEvents, type Race } from '../raceData';
import { daysBetween } from '../lib/dates.ts';

// One row per race: name, date, days to go. Status, notes and the source open on tap.
function RaceRow({ r, today }: { r: Race; today: string }) {
  const days = daysBetween(today, r.startIso);
  return <details className="race"><summary><span><b>{r.name}</b><small>{r.date}</small></span>{days >= 0 && <em>{days} d</em>}</summary>
    <div className="race-body"><span className="tag">{r.status}</span><p><b>{r.type}</b></p><p>{r.note}</p>{r.sourceUrl && <p><a href={r.sourceUrl} target="_blank" rel="noreferrer">{r.sourceLabel}</a></p>}<small>Reviewed {r.checked}</small></div></details>;
}

export function Races({ today }: { today: string }) {
  const confirmed = races.filter(r => r.category === 'campaign' && r.status !== 'DONE' && r.priority !== 'INACTIVE' && r.startIso >= today);
  const open = races.filter(r => r.category !== 'campaign' && r.startIso >= today);
  const inactive = races.filter(r => r.priority === 'INACTIVE');
  return <section>
    <div className="sec first"><h3>{confirmed.length} races entered</h3><span>days to go</span></div>
    <div className="race-list">{confirmed.map(r => <RaceRow key={r.name} r={r} today={today} />)}</div>
    {open.length > 0 && <Fold name="open" title={`Not entered · ${open.length} to watch`} open={false}><p className="muted">Dates alone do not mean registration is open. Nothing joins the plan until entry is paid and confirmed.</p><div className="race-list">{open.map(r => <RaceRow key={r.name} r={r} today={today} />)}</div>
      <p className="muted">Road-race scan: <a href="https://fitz.hk/hksports-timetable/" target="_blank" rel="noreferrer">Fitz calendar</a> · <a href="https://joymiles.hk/product/rac10k/" target="_blank" rel="noreferrer">RAC organizer</a>.</p></Fold>}
    {inactive.length > 0 && <Fold name="inactive" title="Inactive entries" open={false}><div className="race-list">{inactive.map(r => <RaceRow key={r.name} r={r} today={today} />)}</div></Fold>}
    <Fold name="procam" title="Optional Procam sequence" open={false}><div className="race-list">{procamEvents.map(r => <details className="race" key={r.name}><summary><span><b>{r.name}</b><small>{r.date}</small></span></summary><div className="race-body"><p>{r.registration} · {r.fit}</p><p><a href={r.sourceUrl} target="_blank" rel="noreferrer">Official information</a></p></div></details>)}</div></Fold>
    <p className="muted gate">Completed races are under More → Race results.</p>
  </section>;
}
