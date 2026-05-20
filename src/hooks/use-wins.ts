import { useCallback, useEffect, useState } from 'react';

import {
  useReloadSignal,
  useRepository,
  useRepositoryReady,
} from '@/lib/repository-context';
import type { PeriodRange } from '@/lib/periods';
import type { Win } from '@/lib/repository';

type UseWinsResult = {
  wins: Win[];
  isLoading: boolean;
  refresh: () => void;
};

export function useWins(range: PeriodRange): UseWinsResult {
  const repository = useRepository();
  const ready = useRepositoryReady();
  const { key } = useReloadSignal();

  const [wins, setWins] = useState<Win[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const load = useCallback(async () => {
    setIsLoading(true);
    try {
      const result = await repository.listWinsByDateRange(range.start, range.end);
      setWins(result);
    } finally {
      setIsLoading(false);
    }
  }, [repository, range.start, range.end]);

  useEffect(() => {
    if (!ready) return;
    load();
  }, [ready, load, key]);

  return { wins, isLoading, refresh: load };
}

export function useAllWins(): UseWinsResult {
  const repository = useRepository();
  const ready = useRepositoryReady();
  const { key } = useReloadSignal();

  const [wins, setWins] = useState<Win[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const load = useCallback(async () => {
    setIsLoading(true);
    try {
      const result = await repository.listAllWins();
      setWins(result);
    } finally {
      setIsLoading(false);
    }
  }, [repository]);

  useEffect(() => {
    if (!ready) return;
    load();
  }, [ready, load, key]);

  return { wins, isLoading, refresh: load };
}
