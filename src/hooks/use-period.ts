import { useCallback, useMemo, useState } from 'react';

import { getPeriodRange, shiftPeriod, type PeriodKind, type PeriodRange } from '@/lib/periods';

type UsePeriodResult = {
  kind: PeriodKind;
  anchor: Date;
  range: PeriodRange;
  setKind: (kind: PeriodKind) => void;
  next: () => void;
  prev: () => void;
  jumpTo: (d: Date) => void;
};

export function usePeriod(initialKind: PeriodKind = 'week'): UsePeriodResult {
  const [kind, setKind] = useState<PeriodKind>(initialKind);
  const [anchor, setAnchor] = useState<Date>(() => new Date());

  const range = useMemo(() => getPeriodRange(kind, anchor), [kind, anchor]);

  const next = useCallback(() => setAnchor((d) => shiftPeriod(kind, d, 1)), [kind]);
  const prev = useCallback(() => setAnchor((d) => shiftPeriod(kind, d, -1)), [kind]);
  const jumpTo = useCallback((d: Date) => setAnchor(d), []);

  return { kind, anchor, range, setKind, next, prev, jumpTo };
}
