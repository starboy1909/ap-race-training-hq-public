import type { Day } from './types.ts';

export type Block = { label: string; items: string[] };
export type Session = { slot: 'am' | 'pm'; id: string; title: string; kind: string; duration: string; rpe?: string; note?: string; blocks: Block[] };

// The day's sessions in order: the primary session, then the planned afternoon session if there is one.
export function sessionsOf(day: Day): Session[] {
  const am: Session = { slot: 'am', id: day.id, title: day.title, kind: day.type, duration: day.duration, rpe: day.rpe, note: day.note, blocks: day.blocks ?? [] };
  if (!day.pm) return [am];
  return [am, { slot: 'pm', id: `${day.id}-secondary`, title: day.pm.title, kind: day.pm.type, duration: day.pm.duration, rpe: day.pm.rpe, note: day.pm.note, blocks: day.pm.blocks }];
}

export const isRun = (s: Pick<Session, 'kind'>) => ['EASY', 'QUALITY', 'LONG', 'RUN'].includes(s.kind);

// Sessions planned and done in a week, counting afternoons.
export function weekSessions(days: Day[], completed: Record<string, boolean>): { done: number; total: number } {
  let done = 0, total = 0;
  for (const d of days) for (const s of sessionsOf(d)) {
    if (s.kind === 'REST') continue;
    total++; if (completed[s.id]) done++;
  }
  return { done, total };
}
