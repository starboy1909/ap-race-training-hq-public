import { useState } from 'react';
import { Icon } from '../components/Icon.tsx';
import { MENU } from '../lib/menu.ts';
import { fmtDay } from '../lib/dates.ts';

// Five tiles. Each opens a screen with chips for its sections.
export function More({ reviewed }: { reviewed: string }) {
  const [busy, setBusy] = useState(false);
  // Fetch the newest version: update the offline copy, drop cached files, reload.
  async function refresh() {
    setBusy(true);
    try {
      const reg = await navigator.serviceWorker?.getRegistration(); await reg?.update();
      if ('caches' in window) for (const k of await caches.keys()) await caches.delete(k);
    } catch { /* offline or unsupported: reload anyway */ }
    location.reload();
  }
  return <section className="more">
    <div className="tiles-grid">{MENU.map((g, i) => <a key={g.group} href={g.items[0].hash} className={`tile${i === MENU.length - 1 && MENU.length % 2 ? ' wide' : ''}`} style={{ '--c': `var(--type-${g.tone})` } as React.CSSProperties}>
      <span className="ic"><Icon name={g.icon} /></span><span><b>{g.group}</b><span>{g.blurb}</span></span></a>)}</div>
    <div className="version"><p className="muted">Plan reviewed {fmtDay(reviewed)} · built {__BUILD__}</p>
      <button className="round-text" onClick={refresh} disabled={busy}>{busy ? 'Refreshing…' : 'Refresh'}</button></div>
  </section>;
}
