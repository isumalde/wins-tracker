import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';

import { AsyncStorageRepository } from './async-storage-repository';
import type { WinsRepository } from './repository';
import { seedSampleWinsIfNeeded } from './seed';

type RepositoryState = {
  repository: WinsRepository;
  ready: boolean;
  reloadKey: number;
  bumpReload: () => void;
};

const RepositoryContext = createContext<RepositoryState | null>(null);

export function RepositoryProvider({ children }: { children: ReactNode }) {
  const repository = useMemo(() => new AsyncStorageRepository(), []);
  const [ready, setReady] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      await repository.init();
      await seedSampleWinsIfNeeded(repository);
      if (!cancelled) setReady(true);
    })();
    return () => {
      cancelled = true;
    };
  }, [repository]);

  const value = useMemo<RepositoryState>(
    () => ({
      repository,
      ready,
      reloadKey,
      bumpReload: () => setReloadKey((k) => k + 1),
    }),
    [repository, ready, reloadKey],
  );

  return <RepositoryContext.Provider value={value}>{children}</RepositoryContext.Provider>;
}

export function useRepository(): WinsRepository {
  const ctx = useContext(RepositoryContext);
  if (!ctx) throw new Error('useRepository must be used inside RepositoryProvider');
  return ctx.repository;
}

export function useRepositoryReady(): boolean {
  const ctx = useContext(RepositoryContext);
  if (!ctx) throw new Error('useRepositoryReady must be used inside RepositoryProvider');
  return ctx.ready;
}

export function useReloadSignal(): { key: number; bump: () => void } {
  const ctx = useContext(RepositoryContext);
  if (!ctx) throw new Error('useReloadSignal must be used inside RepositoryProvider');
  return { key: ctx.reloadKey, bump: ctx.bumpReload };
}
