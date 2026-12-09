import { useEffect, useRef, type ReactNode } from 'react';
import { createPortal } from 'react-dom';

// One bottom sheet for session detail and day adjustments. Closes with the X, Escape, a swipe down on the
// header, a tap outside, or the phone's back gesture. Keyboard focus stays inside while it is open.
// `tone` colours the header (a session's type colour); `head` is what the header shows.
export function Sheet({ label, onClose, children, footer, small, tone, head }: { label: string; onClose: () => void; children: ReactNode; footer?: ReactNode; small?: boolean; tone?: string; head?: ReactNode }) {
  const panel = useRef<HTMLDivElement>(null);
  const start = useRef<number | null>(null);
  const closeRef = useRef(onClose); closeRef.current = onClose;
  const close = () => { if (history.state?.sheet) history.back(); else closeRef.current(); };
  useEffect(() => {
    const before = document.activeElement as HTMLElement | null;
    const overflow = document.body.style.overflow; document.body.style.overflow = 'hidden';
    if (!history.state?.sheet) history.pushState({ sheet: true }, '');
    const onPop = () => closeRef.current();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { e.preventDefault(); close(); return; }
      if (e.key !== 'Tab' || !panel.current) return;
      const items = [...panel.current.querySelectorAll<HTMLElement>('button:not([disabled]), a[href], input, select, textarea, [tabindex]:not([tabindex="-1"])')];
      if (!items.length) return;
      const first = items[0], last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    addEventListener('popstate', onPop); addEventListener('keydown', onKey);
    panel.current?.querySelector<HTMLElement>('.sheet-close')?.focus();
    return () => { removeEventListener('popstate', onPop); removeEventListener('keydown', onKey); document.body.style.overflow = overflow; before?.focus?.(); };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  return createPortal(<div className="sheet-backdrop" onClick={e => { if (e.target === e.currentTarget) close(); }}>
    <div className={`sheet${small ? ' small' : ''}${tone ? ' toned' : ''}`} role="dialog" aria-modal="true" aria-label={label} ref={panel} style={tone ? { '--c': tone } as React.CSSProperties : undefined}>
      <div className="sheet-top" onPointerDown={e => { start.current = e.clientY; }} onPointerUp={e => { if (start.current !== null && e.clientY - start.current > 70) close(); start.current = null; }}>
        <span className="sheet-handle" aria-hidden="true" />
        <button className="sheet-close" onClick={close} aria-label="Close">×</button>
        {head}
      </div>
      <div className="sheet-body">{children}</div>
      {footer && <div className="sheet-foot">{footer}</div>}
    </div>
  </div>, document.body);
}
