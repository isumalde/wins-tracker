import AsyncStorage from '@react-native-async-storage/async-storage';

import {
  generateId,
  type NewTag,
  type NewWin,
  type Tag,
  type Win,
  type WinsRepository,
} from './repository';

const KEY_WINS = 'wins:v1:wins';
const KEY_TAGS = 'wins:v1:tags';
const KEY_META = 'wins:v1:meta';

type Meta = { seededV1?: boolean };

async function readJson<T>(key: string, fallback: T): Promise<T> {
  const raw = await AsyncStorage.getItem(key);
  if (!raw) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

async function writeJson(key: string, value: unknown): Promise<void> {
  await AsyncStorage.setItem(key, JSON.stringify(value));
}

export class AsyncStorageRepository implements WinsRepository {
  private initPromise: Promise<void> | null = null;

  async init(): Promise<void> {
    if (this.initPromise) return this.initPromise;
    this.initPromise = (async () => {
      const tags = await readJson<Tag[]>(KEY_TAGS, []);
      if (tags.length === 0) {
        const defaults: Tag[] = [
          { id: generateId(), name: 'Learning', color: '#7DA9FF', isDefault: true },
          { id: generateId(), name: 'Work', color: '#F2B66D', isDefault: true },
          { id: generateId(), name: 'Personal', color: '#9CD08F', isDefault: true },
        ];
        await writeJson(KEY_TAGS, defaults);
      }
    })();
    return this.initPromise;
  }

  async listAllWins(): Promise<Win[]> {
    const wins = await readJson<Win[]>(KEY_WINS, []);
    return [...wins].sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
  }

  async listWinsByDateRange(from: Date, to: Date): Promise<Win[]> {
    const all = await this.listAllWins();
    const fromTs = from.getTime();
    const toTs = to.getTime();
    return all.filter((w) => {
      const t = new Date(w.date).getTime();
      return t >= fromTs && t <= toTs;
    });
  }

  async createWin(input: NewWin): Promise<Win> {
    const now = new Date().toISOString();
    const win: Win = {
      id: generateId(),
      title: input.title,
      description: input.description ?? null,
      date: input.date,
      tagId: input.tagId,
      url: input.url ?? null,
      createdAt: now,
      updatedAt: now,
    };
    const wins = await readJson<Win[]>(KEY_WINS, []);
    wins.push(win);
    await writeJson(KEY_WINS, wins);
    return win;
  }

  async updateWin(id: string, patch: Partial<NewWin>): Promise<Win> {
    const wins = await readJson<Win[]>(KEY_WINS, []);
    const idx = wins.findIndex((w) => w.id === id);
    if (idx === -1) throw new Error(`Win not found: ${id}`);
    const current = wins[idx];
    const updated: Win = {
      ...current,
      title: patch.title ?? current.title,
      description: patch.description !== undefined ? patch.description : current.description,
      date: patch.date ?? current.date,
      tagId: patch.tagId ?? current.tagId,
      url: patch.url !== undefined ? patch.url : current.url,
      updatedAt: new Date().toISOString(),
    };
    wins[idx] = updated;
    await writeJson(KEY_WINS, wins);
    return updated;
  }

  async deleteWin(id: string): Promise<void> {
    const wins = await readJson<Win[]>(KEY_WINS, []);
    const next = wins.filter((w) => w.id !== id);
    await writeJson(KEY_WINS, next);
  }

  async listTags(): Promise<Tag[]> {
    return readJson<Tag[]>(KEY_TAGS, []);
  }

  async createTag(input: NewTag): Promise<Tag> {
    const tag: Tag = {
      id: generateId(),
      name: input.name.trim(),
      color: input.color,
      isDefault: input.isDefault ?? false,
    };
    const tags = await readJson<Tag[]>(KEY_TAGS, []);
    if (tags.some((t) => t.name.toLowerCase() === tag.name.toLowerCase())) {
      throw new Error(`Tag already exists: ${tag.name}`);
    }
    tags.push(tag);
    await writeJson(KEY_TAGS, tags);
    return tag;
  }

  async hasSeededV1(): Promise<boolean> {
    const meta = await readJson<Meta>(KEY_META, {});
    return meta.seededV1 === true;
  }

  async markSeededV1(): Promise<void> {
    const meta = await readJson<Meta>(KEY_META, {});
    meta.seededV1 = true;
    await writeJson(KEY_META, meta);
  }
}
