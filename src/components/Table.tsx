import type { ReactNode } from 'react';
// A table on wide screens. On phones each row is a compact list item: the first cell is the title,
// the second the key value, the rest small labelled lines. Empty cells ("—") are hidden on phones.
export function Table({ heads, rows, caption }: { heads: string[]; rows: (string | number | ReactNode)[][]; caption?: string }) {
  return <div className="table-wrap"><table>{caption && <caption className="visually-hidden">{caption}</caption>}<thead><tr>{heads.map(x => <th scope="col" key={x}>{x}</th>)}</tr></thead>
    <tbody>{rows.map((r, i) => <tr key={i}>{r.map((x, j) => <td key={j} data-label={heads[j]} className={x === '—' || x === '' ? 'blank' : undefined}>{x}</td>)}</tr>)}</tbody></table></div>;
}
