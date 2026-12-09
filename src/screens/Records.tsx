import { useState, type FormEvent } from 'react';
import { Table } from '../components/Table.tsx';
import { Fold, Overview } from '../components/Fold.tsx';
import { topSetLabel } from '../lib/calendar.ts';
import { fmtDay } from '../lib/dates.ts';
import type { Completion, StrengthEntry, ManualLog, Snapshot, Day } from '../lib/types.ts';
import oldGarmin from '../data/garmin-weekly.json';

type Props = {
  today: string; completions: Completion[]; strength: StrengthEntry[]; logs: ManualLog[]; snapshot: Snapshot; archiveRows: Day[];
  onSession: (e: FormEvent<HTMLFormElement>) => void; onImport: (f?: File) => void; onExport: () => void;
};

export function Records({ today, completions, strength, logs, snapshot, archiveRows, onSession, onImport, onExport }: Props) {
  const [all, setAll] = useState(false);
  const byDate = [...completions].sort((a, b) => b.date.localeCompare(a.date));
  const latestRun = byDate.find(c => (c.type ?? 'run') === 'run' && c.distanceKm);
  const latestStrength = [...strength].sort((a, b) => b.date.localeCompare(a.date))[0]?.date;
  const shown = all ? byDate : byDate.slice(0, 10);
  return <section>
    <Overview><p className="eyebrow">RECORDS</p><h2 className="wide-only">One record centre</h2>
      <p className="muted">Latest sync {byDate[0] ? fmtDay(byDate[0].date) : '—'} · latest run {latestRun ? `${latestRun.distanceKm} km on ${fmtDay(latestRun.date)}` : '—'} · latest strength {latestStrength ? fmtDay(latestStrength) : '—'}.</p></Overview>
    <Fold name="log" title="Training log" open><p className="muted">{completions.length} activities since 29 Sep 2026. Runs, rides and HYROX come from Strava each Sunday.</p>
      {byDate.length ? <><Table heads={['Recorded', 'Summary', 'Planned', 'HR avg / max', 'Reps / stations', 'Note']} rows={shown.map(c => [c.title, [fmtDay(c.date), c.distanceKm !== undefined ? `${c.distanceKm} km` : c.type, c.time, c.pace, c.source === 'self-reported' ? 'self-reported' : ''].filter(Boolean).join(' · '), c.planned, c.avgHr ? `${c.avgHr} / ${c.maxHr ?? '—'}` : '—', c.reps || c.stations || '—', c.note || '—'])} />
        {byDate.length > 10 && <button onClick={() => setAll(!all)}>{all ? 'Show the latest 10' : `Show all ${byDate.length}`}</button>}</> : <p className="empty">The Sunday sync adds your Strava activities here each week.</p>}</Fold>
    <Fold name="strength" title="Strength log"><p className="muted">From your Strong screenshots.</p>{strength.length ? <Table heads={['Session', 'Date', 'Top sets', 'Working sets', 'Note']} rows={[...strength].reverse().map(e => [e.session, e.date, e.exercises.map(x => `${x.name} ${topSetLabel(x.sets)}`).join(' · '), e.exercises.reduce((n, x) => n + x.sets.length, 0), e.note || '—'])} /> : <p className="empty">Strength sessions appear here after you share your Strong screenshots.</p>}</Fold>
    <Fold name="add" title="Log a session">
      <form className="grid" onSubmit={onSession}><label>Date<input name="date" type="date" defaultValue={today} required /></label><label>Session<select name="slot"><option>Primary</option><option>Optional second</option><option>Unplanned</option></select></label><label>Duration, min<input name="minutes" type="number" min="1" max="600" required /></label><label>Session RPE 0–10<input name="rpe" type="number" min="0" max="10" required /></label><label className="wide">Exercise details / load / sets / pace / rest<textarea name="details" placeholder="Example: sled mass 42 kg + plates 110 kg = 152 kg total; 3 × 12.5 m; 24/25/25 sec; RPE 6" required /></label><button>Save session</button></form>
      <p className="muted">Load = minutes × session RPE. Do not add a synced activity and a manual entry for the same session.</p>
      {logs.length > 0 && <Table heads={['Session', 'Date', 'Minutes', 'RPE', 'Load', 'Details']} rows={[...logs].reverse().map(x => [x.slot, x.date, x.minutes, x.rpe, x.load, x.details])} />}</Fold>
    <Fold name="backup" title="Backup and import">
      <p>Ticks, manual entries and imported health data live only in this browser. Export a backup before changing phone or clearing browser data.</p>
      <div className="action-row"><button onClick={onExport}>Export private backup</button><label className="file-button">Import backup or snapshot<input type="file" accept="application/json,.json" onChange={e => onImport(e.target.files?.[0])} /></label></div>
      <p className="muted">Private entries are not encrypted and do not sync. Never use a shared device for sensitive notes.</p></Fold>
    <Fold name="health" title="Imported health">{snapshot.lastSuccessfulSnapshotAt && <p>Snapshot: {snapshot.lastSuccessfulSnapshotAt} · latest calendar day may be partial.</p>}
      {Object.keys(snapshot.healthByDate || {}).length > 0 ? <Table heads={['Date', 'Sleep h', 'Sleep score', 'RHR', 'HRV ms', 'Stress', 'BB high / low']} rows={Object.entries(snapshot.healthByDate || {}).sort(([a], [b]) => b.localeCompare(a)).map(([date, h]) => [date, h.sleepHours ?? '—', h.sleepScore ?? '—', h.restingHeartRate ?? '—', h.hrvAverageMs ?? '—', h.stressAverage ?? '—', `${h.bodyBatteryHigh ?? '—'} / ${h.bodyBatteryLow ?? '—'}`])} /> : <p className="empty">Import your private snapshot under Backup and import to see sleep, HRV, stress and Body Battery here. It stays on this device.</p>}
      {snapshot.supplementPurchases?.length ? <><h4>Private purchase inventory</h4><Table heads={['Product', 'Evidence date', 'Use status']} rows={snapshot.supplementPurchases.map(x => [x.product, x.purchased, x.use])} /></> : null}
      {(snapshot.activities?.length ?? 0) > 0 && <details><summary>Imported device activities ({snapshot.activities!.length})</summary><Table heads={['Date', 'Type', 'Distance km', 'Duration min']} rows={snapshot.activities!.map(a => [String(a.date || ''), String(a.type || ''), String(a.distanceKm ?? '—'), Math.round(Number(a.durationSeconds || 0) / 60)])} /></details>}</Fold>
    <Fold name="archive" title="Training archive · to 20 Sep 2026" open={false}><p className="muted">Prescriptions and corrections before the season plan stay in the Week view.</p><Table heads={['Session', 'Date', 'Evidence']} rows={archiveRows.map(d => [d.title, d.date, d.note || d.duration])} />
      <details><summary>Garmin aggregate · August 2026</summary><p>{oldGarmin.summary}</p><Table heads={['Historical metric', 'Value', 'Context']} rows={oldGarmin.metrics.map(m => [m.label, m.value, m.trend])} /></details></Fold>
  </section>;
}
