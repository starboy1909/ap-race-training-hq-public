import { createContext, useContext, type ReactNode } from 'react';

// When a route asks for one section (More → Pace guide), only that section renders, as its own small screen.
export const SectionContext = createContext<string | undefined>(undefined);

const wide = () => typeof matchMedia === 'function' && matchMedia('(min-width: 760px)').matches;
// A named section. With no section asked for it is a fold: closed on phones, open on wide screens.
// `solo` sections never show in the full screen; they are reached from More only.
export function Fold({ name, title, children, open, solo }: { name: string; title: ReactNode; children: ReactNode; open?: boolean; solo?: boolean }) {
  const only = useContext(SectionContext);
  if (only) return only === name ? <div className="fold-solo"><h2 className="wide-only">{title}</h2>{children}</div> : null;
  if (solo) return null;
  return <details className="fold" open={open ?? wide() ? true : undefined}><summary><h3>{title}</h3></summary><div className="fold-body">{children}</div></details>;
}
// The parts of a screen that are not a section: shown only when the whole screen is asked for.
export function Overview({ children }: { children: ReactNode }) {
  return useContext(SectionContext) ? null : <>{children}</>;
}
