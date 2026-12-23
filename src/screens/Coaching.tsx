import { Table } from '../components/Table.tsx';
import { Fold, Overview } from '../components/Fold.tsx';
import { paceGuide, scheduleChangePolicy, stations, planReviewed } from '../trainingPlan';
import { performanceMarkers, runnaLessons } from '../seasonPlan';
import { fmtDay } from '../lib/dates.ts';
import type { Week } from '../lib/types.ts';

// The one number to show large for a pace row, read from its own text, and the colour of its workout type.
function headline(name: string, pace: string): { text: string; colour: string } {
  const all = [...pace.matchAll(/\d:\d\d(?:–\d:\d\d)?(?=\/km)/g)].map(m => m[0]);
  const easy = /easy/i.test(name);
  const colour = /hyrox/i.test(name) ? 'var(--type-hyrox)' : easy ? 'var(--type-easy)' : /marathon/i.test(name) ? 'var(--type-long)' : /recovery/i.test(name) ? 'var(--text-2)' : 'var(--type-quality)';
  return { text: easy ? `≤ ${all[all.length - 1] ?? ''}` : all[0] ?? '', colour };
}

export function Coaching({ week }: { week?: Week }) {
  const structure = week ? week.days.map(d => `${d.dow.charAt(0)}${d.dow.slice(1).toLowerCase()} ${d.title.split(' · ')[0].toLowerCase()}`).join(', ') : '';
  return <section><Overview><p className="eyebrow">COACHING</p><h2 className="wide-only">Specific enough to train well</h2>
    <div className="callout"><b>Train to race, not to stay safe</b><p>{week ? `This week (${week.dates}): ${structure}.` : ''} Every key session has a number to hit. Hard days are hard; easy days stay easy.</p></div></Overview>
    <Fold name="rules" title={<>How the plan changes</>}><Table heads={['Check', 'Rule']} rows={scheduleChangePolicy} /></Fold>
    <Fold name="pace" title={<>Running pace guide · reviewed {fmtDay(planReviewed)}</>}><p>From 23 Nov to Osaka the runs are Runna’s, at Runna’s paces. These bands are for everything else, set from your September 2026 threshold reps (4:54–5:07/km) and checked against the December sessions. Treadmill speeds are in kph; treadmill sessions use a 1% incline.</p><div className="pace-list">{[...paceGuide].reverse().map(([name, pace, how]) => { const p = headline(name, pace); return <div className="pace" key={name} style={{ '--c': p.colour } as React.CSSProperties}><b>{name}</b><em>{p.text}<small> /km</small></em><span>{pace}. {how}.</span></div>; })}</div>
    <p>Progression: when every rep of a key session lands on target at RPE 7 or less with even splits, the next one of that type is 5 sec/km faster. Check every two weeks. The Hong Kong splits and a post-Osaka 5K time trial recalibrate the whole guide.</p></Fold>
    <Fold name="stations" title={<>HYROX Pro Doubles Men · race standard</>}><Table heads={['Station', 'Team distance / repetitions', 'Race load']} rows={stations} /><p>Each athlete runs all 8 × 1 km; station work is shared. <a href="https://maintain.hyrox.com/rulebooks/HYROX_RulebookDoubles_EN.pdf" target="_blank" rel="noreferrer">Official 2026/27 doubles rulebook</a> · confirm final event briefing before racing.</p></Fold>
    <Fold name="sleds" title={<>Sleds · train at race load</>}><div className="callout"><b>Your September best sets (253 kg push, 215 kg pull) are above race load.</b><p>So the plan uses race loads: 202 kg total push and 153 kg total pull, in 12.5 m lengths. Record total = sled + plates, and keep the lane and shoes the same.</p></div>
    <ol><li>Every sled length should be unbroken. If one stalls, finish the round at 10% less and return to race load next week.</li><li>Progress by shortening the rest between rounds or adding a round, never both in the same week.</li><li>Practise low hips, short fast steps, and on the pull a walk-back-and-pull rhythm. Time each length.</li></ol></Fold>
    <Fold name="markers" title={<>Performance markers</>}><Table heads={['Marker', 'Now', 'Target', 'How the plan gets there']} rows={performanceMarkers} /><p>Progression uses repeatable sets and recovery, consistent with <a href="https://acsm.org/resistance-training-guidelines-update-2026/" target="_blank" rel="noreferrer">ACSM resistance-training guidance</a>. Heavy compounds stay as straight sets; supersets organise accessories without cutting the rest needed for quality.</p></Fold>
    <Fold name="fuel" title={<>Fuel, supplements &amp; physique</>}><p>Prioritise regular meals and carbohydrate around demanding sessions. Aim for roughly 1.6–2.0 g protein/kg/day from food plus supplemental protein only as needed, spread across meals. Long runs are opportunities to practise 30–60 g carbohydrate/hour. Hydration needs vary; use thirst, conditions and measured sweat loss rather than forcing litres.</p>
    <Table heads={['Product type', 'Role', 'Use decision']} rows={[
      ['Whey isolate', 'Convenient complete protein', '20–30 g protein when a meal is impractical; count toward daily intake, not an extra requirement'], ['Glutamine', 'No consistent performance or muscle-building benefit in adequately nourished athletes', 'Low priority; no automatic daily protocol'], ['Collagen peptides', 'Potential adjunct; evidence remains limited', 'Does not replace complete protein or progressive rehabilitation'], ['Magnesium glycinate', 'Correct inadequate intake when indicated', 'Check elemental magnesium on label and other products; more is not better'], ['Multivitamin', 'Possible dietary gap coverage', 'Avoid stacked high-dose micronutrients; no promised endurance benefit'], ['Creatine monohydrate', 'Evidence for strength / repeated high-intensity work', 'Optional future discussion, not inferred as purchased or required; body-mass and tolerance trade-offs'],
    ]} />
    <p>Purchases do not establish what you currently take. Keep actual products, doses and tolerance in your private notes. Verify batch testing for competitive sport. Magnesium from supplements can cause diarrhoea and interact with some medicines; review the actual label and medicines before a dose recommendation. See <a href="https://ods.od.nih.gov/factsheets/ExerciseAndAthleticPerformance-Consumer/" target="_blank" rel="noreferrer">NIH performance supplement guidance</a> and <a href="https://ods.od.nih.gov/factsheets/Magnesium-HealthProfessional/" target="_blank" rel="noreferrer">NIH magnesium guidance</a>.</p>
    <p>For visible abs, first establish consistent weight/waist measurements, food intake and training tolerance. Avoid aggressive dieting through race builds: low energy availability can harm male athletes’ health and performance. <a href="https://bjsm.bmj.com/content/57/17/1073" target="_blank" rel="noreferrer">IOC REDs consensus</a>. No physique deadline or professional-athlete guarantee is credible from the current evidence.</p></Fold>
    <Fold name="history" title="Earlier reviews · September 2026" open={false}>
      <p>Data from Garmin (Forerunner 965), with strength details from supplied workout screenshots. Free-tier access covered 18–20 September; lap splits and multi-week recovery trends were unavailable. Kept as the record of how the October plan was set.</p>
      <Table heads={['Evidence', 'Observed change', 'Training decision']} rows={[
        ['20 Sep outdoor run · Forerunner 965', '15.16 km in 1:30:01; approximately 5:56/km', 'Useful endurance exposure. Retain easy pace and threshold guide; one run does not prove race readiness.'],
        ['7 → 14 Sep squat · screenshots', '40 kg × 4 → 50 kg × 4, best set', '25% higher logged load, not 25% muscle growth. Progress working sets by reps before adding weight.'],
        ['7 → 14 Sep RDL / front squat · screenshots', '30 kg × 6 → × 8; 20 kg × 7 → × 9', 'Rep progression is positive. Keep consistent range and equipment.'],
        ['11 → 18 Sep HYROX · screenshots', '3 × 1 km both days; best km 5:15 → 5:25', 'Different station demand prevents a fitness decline conclusion. Do not invent a fourth repetition or total run time.'],
        ['11 → 18 Sep sleds · screenshots', 'Push 235 → 253 kg; pull 170 → 215 kg, best sets', 'Surface, empty-sled mass and distance units need consistency. Best sets are not race-equivalent loads.'],
        ['17 Sep upper strength · screenshot', '28 main lifting sets plus trunk and additional machine work', 'Enough work to progress. Structured paired sets and a separated second exposure replace extra unplanned exercises.'],
      ]} /><p>Logged tonnage mixes unlike exercises and movement units; PR counts can reflect new exercises or logging history. Neither proves muscle gain. Track repeated sets on the same equipment and actual running performance.</p>
      <h4>What carried over from Runna</h4><p>From the Runna plan for the Kerry Marathon (June–November 2025): the sessions suited you; the long-run volume and marathon pace did not. This is how the plan used it until 22 Nov. Since 23 Nov the runs are Runna’s own.</p><Table heads={['', 'Element', 'In this plan']} rows={runnaLessons} />
    </Fold>
  </section>;
}
