// Splits a workout step into plain and emphasised parts, so the numbers to hit stand out:
// sets ("4 × 25 m", "3 × 6–8"), quantities ("202 kg", "500 m", "90s"), paces and times ("4:25/km", "1:50/500 m").
export type Part = { text: string; strong: boolean };

const UNIT = '(?:kg|km|kph|min|sec|reps|m|s)';
const NUM = '\\d+(?:\\.\\d+)?';
const PATTERN = new RegExp([
  `\\d{1,2}:\\d\\d(?:[–-]\\d{1,2}:\\d\\d)?(?:/km|/500 m)?`,
  `\\d+ ?[×x] ?${NUM}(?:[–-]${NUM})?(?: ?${UNIT}\\b)?`,
  `${NUM}(?:[–-]${NUM})? ?${UNIT}\\b`,
  `RPE \\d(?:[–-]\\d)?`,
].join('|'), 'g');

export function emphasise(text: string): Part[] {
  const parts: Part[] = []; let at = 0;
  for (const m of text.matchAll(PATTERN)) {
    if (m.index > at) parts.push({ text: text.slice(at, m.index), strong: false });
    parts.push({ text: m[0], strong: true }); at = m.index + m[0].length;
  }
  if (at < text.length) parts.push({ text: text.slice(at), strong: false });
  return parts;
}
