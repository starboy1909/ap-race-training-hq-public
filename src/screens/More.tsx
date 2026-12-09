import { useState } from 'react';
import { MENU } from '../lib/menu.ts';
import { fmtDay } from '../lib/dates.ts';

// Everything else, by name. One tap each.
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
    <p className="eyebrow">MORE</p><h2 className="wide-only">Everything else</h2>
    {MENU.map(g => <div className="menu-group" key={g.group}><h3>{g.group}</h3>
      <div className="menu">{g.items.map(i => <a key={i.hash} href={i.hash}>{i.label}<i aria-hidden="true">›</i></a>)}</div></div>)}
    <div className="version"><p className="muted">Plan reviewed {fmtDay(reviewed)} · site built {__BUILD__}</p>
      <button onClick={refresh} disabled={busy}>{busy ? 'Refreshing…' : 'Refresh to the latest version'}</button></div>
  </section>;
}
