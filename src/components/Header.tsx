import { daysBetween, fmtDay } from '../lib/dates.ts';
import type { Day } from '../lib/types.ts';

// Phones get one line: the name and a countdown. Wide screens keep the full header.
export function Header({ today, nextRace, reviewed }: { today: string; nextRace?: Day; reviewed: string }) {
  const days = nextRace?.iso ? daysBetween(today, nextRace.iso) : undefined;
  const short = nextRace?.title.split(' · ')[0].replace(/^(AIA|BYD) /, '').replace('JPMorganChase Corporate Challenge', 'JPM 5.6K').replace('Standard Chartered ', '');
  return <header className="header">
    <div><p className="eyebrow wide-only">AMAR / ENDURANCE LAB</p><h1><span className="wide-only">Race &amp; Training HQ</span><span className="narrow-only">Race HQ</span></h1><small className="wide-only">Plan reviewed {fmtDay(reviewed)}</small></div>
    {nextRace && days !== undefined && <a className="countdown narrow-only" href="#races"><b>{days === 0 ? 'Today' : `${days} d`}</b>{short}</a>}
    {nextRace && <div className="next-race wide-only"><small>Next race{days !== undefined && ` · ${days === 0 ? 'today' : `${days} days`}`}</small><b>{nextRace.title.split(' · RACE')[0].replace('JPMorganChase Corporate Challenge','JPM Corporate Challenge')}</b><small>{nextRace.date}</small></div>}
  </header>;
}
