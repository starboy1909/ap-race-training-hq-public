import { toHash, type Route } from './route.ts';

// Everything that is not one of the main tabs: five groups on More, each a screen with chips for its sections.
export type MenuGroup = { group: string; icon: string; tone: string; blurb: string; items: { label: string; hash: string }[] };
export const MENU: MenuGroup[] = [
  { group: 'Guide', icon: 'book', tone: 'quality', blurb: 'Paces · race loads · sleds · fuel · rules', items: [
    { label: 'Paces', hash: '#more/coach/pace' },
    { label: 'Stations', hash: '#more/coach/stations' },
    { label: 'Sleds', hash: '#more/coach/sleds' },
    { label: 'Fuel', hash: '#more/coach/fuel' },
    { label: 'Rules', hash: '#more/coach/rules' },
    { label: 'Markers', hash: '#more/coach/markers' },
  ] },
  { group: 'Season', icon: 'cal', tone: 'long', blurb: 'Goals · season shape · next six weeks · track hours', items: [
    { label: 'Goals', hash: '#more/season/goals' },
    { label: 'Shape', hash: '#more/season/shape' },
    { label: 'Next six weeks', hash: '#more/season/weeks' },
    { label: 'Track hours', hash: '#more/season/track' },
    { label: 'Weekly review', hash: '#more/season/review' },
  ] },
  { group: 'Log', icon: 'pen', tone: 'easy', blurb: 'Training log · strength log · add a session · backup', items: [
    { label: 'Training', hash: '#more/records/log' },
    { label: 'Strength', hash: '#more/records/strength' },
    { label: 'Add a session', hash: '#more/records/add' },
    { label: 'Backup', hash: '#more/records/backup' },
    { label: 'Health', hash: '#more/records/health' },
  ] },
  { group: 'Trends', icon: 'chart', tone: 'strength', blurb: 'Training load · strength lifts', items: [
    { label: 'Training load', hash: '#profile/load' },
    { label: 'Strength lifts', hash: '#profile/lifts' },
  ] },
  { group: 'History', icon: 'clock', tone: 'hyrox', blurb: 'Race results · training archive · earlier reviews', items: [
    { label: 'Race results', hash: '#profile/results' },
    { label: 'Archive', hash: '#more/records/archive' },
    { label: 'Earlier reviews', hash: '#more/coach/history' },
  ] },
];

const TABS: Record<string, string> = { today: 'Today', calendar: 'Week', profile: 'Progress', races: 'Races', more: 'More' };
const SUBS: Record<string, string> = { records: 'Records', coach: 'Coaching', season: 'Season' };

// The group a route belongs to, when it is one of the sections reached from More.
export function groupOf(route: Route): MenuGroup | undefined {
  const hash = toHash(route);
  return MENU.find(g => g.items.some(i => i.hash === hash));
}
// The title for the top bar, and where its back arrow goes (sub-screens only).
export const screenTitle = (route: Route): string => groupOf(route)?.group ?? ((route.sub && SUBS[route.sub]) || TABS[route.tab]);
export const parentHash = (route: Route): string | undefined => route.sub ? '#more' : undefined;
// The one section a route asks for, if any.
export const sectionOf = (route: Route): string | undefined => route.tab === 'profile' ? route.sub : route.section;
