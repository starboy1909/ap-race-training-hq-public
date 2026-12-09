import { daysBetween, fmtDay } from '../lib/dates.ts';
import { screenTitle, parentHash } from '../lib/menu.ts';
import type { Day, Route } from '../lib/types.ts';

// Phones: a sticky top bar that clears the status bar, with the screen title, a back arrow on
// sub-screens and the race countdown on Today. Wide screens keep the full header.
export function Header({ today, nextRace, reviewed, route }: { today: string; nextRace?: Day; reviewed: string; route: Route }) {
  const days = nextRace?.iso ? daysBetween(today, nextRace.iso) : undefined;
  const short = nextRace?.title.split(' · ')[0].replace(/^(AIA|BYD) /, '').replace('JPMorganChase Corporate Challenge', 'JPM 5.6K').replace('Standard Chartered ', '');
  const back = parentHash(route);
  return <>
    <header className="topbar narrow-only">
      {back && <a className="back" href={back} aria-label="Back to More">‹</a>}
      <h1>{screenTitle(route)}</h1>
      {route.tab === 'today' && nextRace && days !== undefined && <a className="countdown" href="#races"><b>{days === 0 ? 'Today' : `${days} d`}</b>{short}</a>}
    </header>
    <header className="header wide-only">
      <div><p className="eyebrow">AMAR / ENDURANCE LAB</p><h1>Race &amp; Training HQ</h1><small>Plan reviewed {fmtDay(reviewed)}</small></div>
      {nextRace && <div className="next-race"><small>Next race{days !== undefined && ` · ${days === 0 ? 'today' : `${days} days`}`}</small><b>{nextRace.title.split(' · RACE')[0].replace('JPMorganChase Corporate Challenge','JPM Corporate Challenge')}</b><small>{nextRace.date}</small></div>}
    </header>
  </>;
}
