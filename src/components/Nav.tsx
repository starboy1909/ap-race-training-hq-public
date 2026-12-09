import { Icon } from './Icon.tsx';
import type { Tab } from '../lib/route.ts';

const TABS: [Tab, string, string][] = [['today', 'Today', 'today'], ['calendar', 'Week', 'cal'], ['profile', 'Progress', 'chart'], ['races', 'Races', 'flag'], ['more', 'More', 'more']];

export function Nav({ current }: { current: Tab }) {
  return <nav className="nav" aria-label="Main navigation">{TABS.map(([tab, label, icon]) =>
    <a key={tab} href={`#${tab}`} aria-current={current === tab ? 'page' : undefined}><Icon name={icon} />{label}</a>)}</nav>;
}
