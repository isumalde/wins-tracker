export type Win = {
  id: string;
  title: string;
  description: string | null;
  date: string;
  tagId: string;
  url: string | null;
  createdAt: string;
  updatedAt: string;
};

export type Tag = {
  id: string;
  name: string;
  color: string;
  isDefault: boolean;
};

export type NewWin = {
  title: string;
  description?: string | null;
  date: string;
  tagId: string;
  url?: string | null;
};

export type NewTag = {
  name: string;
  color: string;
  isDefault?: boolean;
};

export interface WinsRepository {
  init(): Promise<void>;
  listWinsByDateRange(from: Date, to: Date): Promise<Win[]>;
  listAllWins(): Promise<Win[]>;
  createWin(input: NewWin): Promise<Win>;
  updateWin(id: string, patch: Partial<NewWin>): Promise<Win>;
  deleteWin(id: string): Promise<void>;
  listTags(): Promise<Tag[]>;
  createTag(input: NewTag): Promise<Tag>;
  hasSeededV1(): Promise<boolean>;
  markSeededV1(): Promise<void>;
}

export function generateId(): string {
  if (typeof globalThis.crypto?.randomUUID === 'function') {
    return globalThis.crypto.randomUUID();
  }
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}
