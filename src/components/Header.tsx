import { useEffect, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { screenTitle, parentHash, groupOf } from '../lib/menu.ts';
import type { Route } from '../lib/types.ts';

// The one title on every screen. It clears the status bar, shows a back arrow on sub-screens,
// and has a slot on the right that a screen can fill (the race countdown, the week switcher).
export function Header({ route, title }: { route: Route; title?: string }) {
  const back = parentHash(route);
  return <header className="topbar">
    {back && <a className="round" href={back} aria-label="Back to More">‹</a>}
    <h1><span id="bar-title" /><span className="bar-default">{title ?? screenTitle(route)}</span></h1>
    <div id="bar-right" />
  </header>;
}

// Lets a screen put its own title and controls into the top bar.
export function Bar({ title, children }: { title?: string; children?: ReactNode }) {
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  if (!ready) return null;
  const t = document.getElementById('bar-title'), r = document.getElementById('bar-right');
  return <>{title && t && createPortal(title, t)}{children && r && createPortal(children, r)}</>;
}

// Chips across the top of a section reached from More: one tap to its sibling sections.
export function SegNav({ route, hash }: { route: Route; hash: string }) {
  const group = groupOf(route);
  if (!group) return null;
  return <nav className="seg" aria-label={`${group.group} sections`}>{group.items.map(i =>
    <a key={i.hash} href={i.hash} aria-current={i.hash === hash ? 'page' : undefined} ref={el => { if (el && i.hash === hash) el.scrollIntoView({ block: 'nearest', inline: 'center' }); }}>{i.label}</a>)}</nav>;
}
