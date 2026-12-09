import { toHash, type Route } from './route.ts';

// Everything that is not one of the four main tabs, by its plain name. One tap from More.
export const MENU: { group: string; items: { label: string; hash: string }[] }[] = [
  { group: 'Train', items: [
    { label: 'Pace guide', hash: '#more/coach/pace' },
    { label: 'Race loads and stations', hash: '#more/coach/stations' },
    { label: 'Sleds', hash: '#more/coach/sleds' },
    { label: 'Fuel and supplements', hash: '#more/coach/fuel' },
    { label: 'How the plan changes', hash: '#more/coach/rules' },
    { label: 'Performance markers', hash: '#more/coach/markers' },
  ] },
  { group: 'Season', items: [
    { label: 'Ranked goals', hash: '#more/season/goals' },
    { label: 'Season shape', hash: '#more/season/shape' },
    { label: 'Next six weeks', hash: '#more/season/weeks' },
    { label: 'Local track hours', hash: '#more/season/track' },
    { label: 'Weekly review', hash: '#more/season/review' },
  ] },
  { group: 'Log', items: [
    { label: 'Training log', hash: '#more/records/log' },
    { label: 'Strength log', hash: '#more/records/strength' },
    { label: 'Log a session', hash: '#more/records/add' },
    { label: 'Backup and import', hash: '#more/records/backup' },
    { label: 'Imported health', hash: '#more/records/health' },
  ] },
  { group: 'Trends', items: [
    { label: 'Training load', hash: '#profile/load' },
    { label: 'Strength lifts', hash: '#profile/lifts' },
  ] },
  { group: 'History', items: [
    { label: 'Race results', hash: '#profile/results' },
    { label: 'Training archive', hash: '#more/records/archive' },
    { label: 'Earlier reviews', hash: '#more/coach/history' },
  ] },
];

const TABS: Record<string, string> = { today: 'Race HQ', calendar: 'Week', profile: 'Progress', races: 'Races', more: 'More' };
const SUBS: Record<string, string> = { records: 'Records', coach: 'Coaching', season: 'Season' };

// The title for the top bar, and where its back arrow goes (sub-screens only).
export function screenTitle(route: Route): string {
  const hash = toHash(route);
  for (const g of MENU) for (const i of g.items) if (i.hash === hash) return i.label;
  return (route.sub && SUBS[route.sub]) || TABS[route.tab];
}
export const parentHash = (route: Route): string | undefined => route.sub ? '#more' : undefined;
// The one section a route asks for, if any.
export const sectionOf = (route: Route): string | undefined => route.tab === 'profile' ? route.sub : route.section;
