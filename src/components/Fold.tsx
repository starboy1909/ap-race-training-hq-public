import type { ReactNode } from 'react';

// A section that stays closed on phones until asked for, so long pages read as a short list of headings.
const wide = () => typeof matchMedia === 'function' && matchMedia('(min-width: 760px)').matches;
export function Fold({ title, children, open, id }: { title: ReactNode; children: ReactNode; open?: boolean; id?: string }) {
  return <details className="fold" id={id} open={open ?? wide() ? true : undefined}><summary><h3>{title}</h3></summary><div className="fold-body">{children}</div></details>;
}
