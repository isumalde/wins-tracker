import {
  addMonths,
  addWeeks,
  addYears,
  endOfMonth,
  endOfWeek,
  endOfYear,
  format,
  startOfMonth,
  startOfWeek,
  startOfYear,
} from 'date-fns';

export type PeriodKind = 'week' | 'month' | 'year';

export type PeriodRange = {
  kind: PeriodKind;
  start: Date;
  end: Date;
  label: string;
};

const WEEK_OPTS = { weekStartsOn: 1 as const };

function getWeekOfMonth(d: Date): number {
  const weekStart = startOfWeek(d, WEEK_OPTS);
  const month = startOfMonth(weekStart);

  let firstMonday = month;
  while (firstMonday.getDay() !== 1) {
    firstMonday = new Date(firstMonday.getFullYear(), firstMonday.getMonth(), firstMonday.getDate() + 1);
  }

  const diffDays = Math.round((weekStart.getTime() - firstMonday.getTime()) / 86_400_000);
  return Math.floor(diffDays / 7) + 1;
}

export function getPeriodRange(kind: PeriodKind, anchor: Date): PeriodRange {
  if (kind === 'week') {
    const start = startOfWeek(anchor, WEEK_OPTS);
    const end = endOfWeek(anchor, WEEK_OPTS);
    const weekNo = getWeekOfMonth(anchor);
    const label = `${format(start, 'MMMM yyyy')} — Week ${weekNo}`;
    return { kind, start, end, label };
  }

  if (kind === 'month') {
    return {
      kind,
      start: startOfMonth(anchor),
      end: endOfMonth(anchor),
      label: format(anchor, 'MMMM yyyy'),
    };
  }

  return {
    kind,
    start: startOfYear(anchor),
    end: endOfYear(anchor),
    label: format(anchor, 'yyyy'),
  };
}

export function shiftPeriod(kind: PeriodKind, anchor: Date, delta: number): Date {
  if (kind === 'week') return addWeeks(anchor, delta);
  if (kind === 'month') return addMonths(anchor, delta);
  return addYears(anchor, delta);
}

export function isWithinPeriod(date: Date, range: PeriodRange): boolean {
  const t = date.getTime();
  return t >= range.start.getTime() && t <= range.end.getTime();
}

export function formatWinDate(d: Date): string {
  return format(d, 'EEE, d MMM yyyy');
}
