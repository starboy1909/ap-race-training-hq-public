export type Tab = 'today' | 'calendar' | 'profile' | 'races' | 'more';
// sub: a sub-screen (more/coach, profile/results). section: one part of a sub-screen (more/coach/pace).
export type Route = { tab: Tab; sub?: string; date?: string; section?: string };

const ALIASES: Record<string, string> = { plan: 'calendar', training: 'calendar', week: 'calendar', progress: 'profile', results: 'profile/results', records: 'more/records', coach: 'more/coach', coaching: 'more/coach', season: 'more/season' };
const TABS: Tab[] = ['today', 'calendar', 'profile', 'races', 'more'];
const ISO = /^\d{4}-\d{2}-\d{2}$/;
const SECTION = /^[a-z0-9-]{1,24}$/;

export function parseHash(hash: string): Route {
  let path = hash.replace(/^#\/?/, '').replace(/\/+$/, '');
  if (!path) return { tab: 'today' };
  const [head, ...rest] = path.split('/');
  if (ALIASES[head]) path = [ALIASES[head], ...rest].join('/');
  const [tab, sub, section] = path.split('/');
  if (!TABS.includes(tab as Tab)) return { tab: 'today' };
  if (tab === 'calendar') return sub && ISO.test(sub) ? { tab, date: sub } : { tab };
  if (tab === 'more') {
    if (!['records', 'coach', 'season'].includes(sub)) return { tab };
    return section && SECTION.test(section) ? { tab, sub, section } : { tab, sub };
  }
  if (tab === 'profile') return ['results', 'load', 'lifts'].includes(sub) ? { tab, sub } : { tab };
  return { tab: tab as Tab };
}

export function toHash(route: Route): string {
  if (route.tab === 'calendar' && route.date) return `#calendar/${route.date}`;
  if (route.sub && route.section) return `#${route.tab}/${route.sub}/${route.section}`;
  if (route.sub) return `#${route.tab}/${route.sub}`;
  return `#${route.tab}`;
}
