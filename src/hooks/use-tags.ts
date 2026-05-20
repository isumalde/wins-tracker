import { useCallback, useEffect, useMemo, useState } from 'react';

import {
  useReloadSignal,
  useRepository,
  useRepositoryReady,
} from '@/lib/repository-context';
import type { NewTag, Tag } from '@/lib/repository';

type UseTagsResult = {
  tags: Tag[];
  tagsById: Record<string, Tag>;
  isLoading: boolean;
  refresh: () => void;
  createTag: (input: NewTag) => Promise<Tag>;
};

export function useTags(): UseTagsResult {
  const repository = useRepository();
  const ready = useRepositoryReady();
  const { key, bump } = useReloadSignal();

  const [tags, setTags] = useState<Tag[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const load = useCallback(async () => {
    setIsLoading(true);
    try {
      setTags(await repository.listTags());
    } finally {
      setIsLoading(false);
    }
  }, [repository]);

  useEffect(() => {
    if (!ready) return;
    load();
  }, [ready, load, key]);

  const tagsById = useMemo(() => {
    const out: Record<string, Tag> = {};
    for (const t of tags) out[t.id] = t;
    return out;
  }, [tags]);

  const createTag = useCallback(
    async (input: NewTag) => {
      const tag = await repository.createTag(input);
      bump();
      return tag;
    },
    [repository, bump],
  );

  return { tags, tagsById, isLoading, refresh: load, createTag };
}
