import { differenceInCalendarWeeks, startOfWeek } from 'date-fns';

import type { Tag, Win } from './repository';

const WEEK_OPTS = { weekStartsOn: 1 as const };

export type TagStat = {
  tag: Tag;
  count: number;
};

export type WinsStats = {
  total: number;
  perTag: TagStat[];
  currentStreakWeeks: number;
  longestStreakWeeks: number;
};

export function computeStats(wins: Win[], tags: Tag[]): WinsStats {
  const total = wins.length;

  const counts = new Map<string, number>();
  for (const w of wins) counts.set(w.tagId, (counts.get(w.tagId) ?? 0) + 1);

  const perTag: TagStat[] = tags
    .map((tag) => ({ tag, count: counts.get(tag.id) ?? 0 }))
    .sort((a, b) => b.count - a.count);

  const weekKeys = new Set<number>();
  for (const w of wins) {
    const monday = startOfWeek(new Date(w.date), WEEK_OPTS);
    weekKeys.add(monday.getTime());
  }

  const orderedWeeks = [...weekKeys].sort((a, b) => b - a);

  const thisWeekStart = startOfWeek(new Date(), WEEK_OPTS).getTime();
  let currentStreakWeeks = 0;
  let cursor = thisWeekStart;
  while (weekKeys.has(cursor)) {
    currentStreakWeeks += 1;
    const prev = new Date(cursor);
    prev.setDate(prev.getDate() - 7);
    cursor = prev.getTime();
  }

  let longest = 0;
  let run = 0;
  let prev: number | null = null;
  for (const wk of [...orderedWeeks].reverse()) {
    if (prev === null) {
      run = 1;
    } else {
      const weeksApart = differenceInCalendarWeeks(new Date(wk), new Date(prev), WEEK_OPTS);
      run = weeksApart === 1 ? run + 1 : 1;
    }
    if (run > longest) longest = run;
    prev = wk;
  }

  return {
    total,
    perTag,
    currentStreakWeeks,
    longestStreakWeeks: longest,
  };
}
