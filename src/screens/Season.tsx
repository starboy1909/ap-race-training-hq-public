import { useState } from 'react';
import { Table } from '../components/Table.tsx';
import { Fold, Overview } from '../components/Fold.tsx';
import { season } from '../trainingPlan';
import { seasonGoals, trackWindow, trackWindows, TRACK_EARLIEST } from '../seasonPlan';
import { fmtShort } from '../lib/dates.ts';
import track from '../data/track.json';
import type { Week } from '../lib/types.ts';

export function Season({ today, upcoming }: { today: string; upcoming: Week[] }) {
  const [all, setAll] = useState(false);
  const trackDates = Object.values(track.months).flatMap(m => Object.keys(m.days)).filter(d => d >= today).sort().slice(0, 21);
  const trackRows = trackDates.slice(0, all ? 21 : 7).map(d => [fmtShort(d), (trackWindows(d) ?? []).join(', ') || 'Closed or booked', trackWindow(d) ?? 'No']);
  return <section>
    <Overview><p className="eyebrow">SEASON</p><h2 className="wide-only">Ranked goals. One season.</h2></Overview>
    <Fold name="goals" title="Ranked goals" open><p>When two goals compete, the higher one wins. You race Hong Kong and Bangkok at 36.</p><Table heads={['Rank', 'Race', 'Target']} rows={seasonGoals} /></Fold>
    <Fold name="shape" title="Season shape"><Table heads={['Window', 'Focus', 'Detail']} rows={season} /></Fold>
    <Fold name="weeks" title="Next six weeks"><Table heads={['Week', 'Phase', 'Volume', 'Focus']} rows={upcoming.map(w => [`${w.label} · ${w.dates}`, w.phase, w.volume, w.focus])} /></Fold>
    <Fold name="track" title="Local track hours"><p>Key runs show a track option when the track is open from {TRACK_EARLIEST} for at least 90 minutes. The morning session stays the default. Bookings can change; check with the venue before you go.</p>
      {trackRows.length ? <><Table heads={['Date', 'Open for jogging', 'Usable from ' + TRACK_EARLIEST]} rows={trackRows} />{trackDates.length > 7 && <button onClick={() => setAll(!all)}>{all ? 'Show 7 days' : `Show ${trackDates.length} days`}</button>}</> : <p className="empty">No timetable loaded for the coming weeks yet. Send the next month’s timetable and it appears here.</p>}</Fold>
    <Fold name="review" title="Weekly review · Sunday"><ol><li>Compare each key session’s target with what you did: splits, loads, station and transition times.</li><li>Make one decision for next week: progress (all targets hit at RPE 7 or less), hold, or repeat.</li><li>Sleep, HRV and Body Battery are context for that decision, not a reason to change a single day.</li><li>Recheck race entries and partner plans before each taper.</li></ol></Fold>
  </section>;
}
