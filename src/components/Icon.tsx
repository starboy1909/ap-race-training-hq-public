// Line icons, one per workout type and one per destination. 24 × 24, stroked in the current colour.
const PATHS: Record<string, string> = {
  run: 'M3 17l3-8 4 3 4-2 6 4v3z M6 9l2-3',
  bolt: 'M13 2 5 14h6l-1 8 9-12h-6z',
  route: 'M8.5 18H15a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h6.5 M6 20.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z M18 8.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z',
  flame: 'M12 3c1 4 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3-1-5 1-9z',
  bell: 'M3 9v6 M6 6v12 M18 6v12 M21 9v6 M6 12h12',
  flag: 'M5 21V4h12l-2 4 2 4H5',
  moon: 'M20 14A8 8 0 1 1 10 4a6 6 0 0 0 10 10z',
  check: 'M5 12l5 5 9-10',
  book: 'M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z M5 17a3 3 0 0 1 3-3h11',
  cal: 'M7 5h10a3 3 0 0 1 3 3v9a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V8a3 3 0 0 1 3-3z M4 10h16 M8 3v4 M16 3v4',
  pen: 'M4 20l1-5L16 4l4 4L9 19z',
  chart: 'M4 19l5-7 4 4 7-10',
  clock: 'M12 20a8 8 0 1 0 0-16 8 8 0 0 0 0 16z M12 8v4l3 2',
  today: 'M7 5h10a3 3 0 0 1 3 3v9a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V8a3 3 0 0 1 3-3z M4 10h16 M9 15l2 2 4-4',
  more: 'M5 13.2a1.2 1.2 0 1 0 0-2.4 1.2 1.2 0 0 0 0 2.4z M12 13.2a1.2 1.2 0 1 0 0-2.4 1.2 1.2 0 0 0 0 2.4z M19 13.2a1.2 1.2 0 1 0 0-2.4 1.2 1.2 0 0 0 0 2.4z',
};
const KIND: Record<string, [string, string]> = {
  EASY: ['easy', 'run'], RUN: ['easy', 'run'], QUALITY: ['quality', 'bolt'], LONG: ['long', 'route'], HYROX: ['hyrox', 'flame'],
  STRENGTH: ['strength', 'bell'], RACE: ['race', 'flag'], REST: ['rest', 'moon'], RECOVERY: ['rest', 'moon'], OPTIONAL: ['rest', 'moon'],
};
export const Icon = ({ name }: { name: string }) => <svg className="icon" viewBox="0 0 24 24" aria-hidden="true"><path d={PATHS[name] ?? PATHS.more} /></svg>;
// The colour and the icon that stand for a workout type.
export const kindColour = (kind: string) => `var(--type-${(KIND[kind] ?? KIND.REST)[0]})`;
export const kindIcon = (kind: string) => (KIND[kind] ?? KIND.REST)[1];
