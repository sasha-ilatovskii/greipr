import type { GreiprConfig, ProfileData, StoredProfileMeta } from '@/types/greipr';

const DB_NAME = 'greipr-pwa-db';
const DB_VERSION = 1;
const STORE_KV = 'kv';
const STORE_PROFILES = 'profiles';

export interface StoredSession {
  schema: number;
  active_profile: string | null;
  dirty: boolean;
  profile_data: ProfileData;
  port_bindings?: Record<string, number>;
  ui?: {
    tab?: string;
    touchMode?: boolean;
  };
}

interface StoredProfileRecord {
  name: string;
  updated_at: number;
  data: ProfileData;
}

export class GreiprStorage {
  private dbPromise: Promise<IDBDatabase> | null = null;
  private memoryKv = new Map<string, unknown>();
  private memoryProfiles = new Map<string, StoredProfileRecord>();

  private get hasIdb(): boolean {
    return typeof indexedDB !== 'undefined';
  }

  private openDb(): Promise<IDBDatabase> {
    if (this.dbPromise) return this.dbPromise;
    this.dbPromise = new Promise((resolve, reject) => {
      const req = indexedDB.open(DB_NAME, DB_VERSION);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(STORE_KV)) {
          db.createObjectStore(STORE_KV);
        }
        if (!db.objectStoreNames.contains(STORE_PROFILES)) {
          db.createObjectStore(STORE_PROFILES, { keyPath: 'name' });
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
    return this.dbPromise;
  }

  private async kvGet<T>(key: string): Promise<T | null> {
    if (!this.hasIdb) {
      return (this.memoryKv.get(key) as T) ?? null;
    }
    const db = await this.openDb();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_KV, 'readonly');
      const req = tx.objectStore(STORE_KV).get(key);
      req.onsuccess = () => resolve((req.result as T) ?? null);
      req.onerror = () => reject(req.error);
    });
  }

  private async kvSet(key: string, value: unknown): Promise<void> {
    if (!this.hasIdb) {
      this.memoryKv.set(key, structuredClone(value));
      return;
    }
    const db = await this.openDb();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_KV, 'readwrite');
      tx.objectStore(STORE_KV).put(value, key);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  }

  async loadConfig(): Promise<GreiprConfig | null> {
    return this.kvGet<GreiprConfig>('config');
  }

  async saveConfig(cfg: GreiprConfig): Promise<void> {
    await this.kvSet('config', cfg);
  }

  async loadSession(): Promise<StoredSession | null> {
    return this.kvGet<StoredSession>('session');
  }

  async saveSession(session: StoredSession): Promise<void> {
    await this.kvSet('session', session);
  }

  sanitizeName(name: string): string {
    const clean = (name || 'profile').replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 40);
    return clean || 'profile';
  }

  async saveProfile(name: string, data: ProfileData): Promise<string> {
    const safe = this.sanitizeName(name);
    const updated_at = Math.floor(Date.now() / 1000);
    const rec: StoredProfileRecord = {
      name: safe,
      updated_at,
      data: { ...data, updated_at },
    };

    if (!this.hasIdb) {
      this.memoryProfiles.set(safe, structuredClone(rec));
      return safe;
    }
    const db = await this.openDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_PROFILES, 'readwrite');
      tx.objectStore(STORE_PROFILES).put(rec);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
    return safe;
  }

  async loadProfile(name: string): Promise<ProfileData | null> {
    const safe = this.sanitizeName(name);
    if (!this.hasIdb) {
      return structuredClone(this.memoryProfiles.get(safe)?.data ?? null);
    }
    const db = await this.openDb();
    const rec = await new Promise<StoredProfileRecord | undefined>((resolve, reject) => {
      const tx = db.transaction(STORE_PROFILES, 'readonly');
      const req = tx.objectStore(STORE_PROFILES).get(safe);
      req.onsuccess = () => resolve(req.result as StoredProfileRecord | undefined);
      req.onerror = () => reject(req.error);
    });
    return rec?.data ?? null;
  }

  async deleteProfile(name: string): Promise<boolean> {
    const safe = this.sanitizeName(name);
    if (!this.hasIdb) {
      return this.memoryProfiles.delete(safe);
    }
    const db = await this.openDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_PROFILES, 'readwrite');
      tx.objectStore(STORE_PROFILES).delete(safe);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
    return true;
  }

  async listProfiles(
    sortMode: 'date_desc' | 'date_asc' | 'name_asc' | 'name_desc' = 'date_desc',
  ): Promise<StoredProfileMeta[]> {
    let records: StoredProfileRecord[];
    if (!this.hasIdb) {
      records = Array.from(this.memoryProfiles.values());
    } else {
      const db = await this.openDb();
      records = await new Promise<StoredProfileRecord[]>((resolve, reject) => {
        const tx = db.transaction(STORE_PROFILES, 'readonly');
        const req = tx.objectStore(STORE_PROFILES).getAll();
        req.onsuccess = () => resolve((req.result as StoredProfileRecord[]) ?? []);
        req.onerror = () => reject(req.error);
      });
    }

    const list: StoredProfileMeta[] = records.map((r) => ({
      name: r.name,
      updated_at: r.updated_at || r.data?.updated_at || 0,
      mapping_count: r.data?.mappings?.length ?? 0,
      feedback_count: r.data?.feedback_rules?.length ?? 0,
      snapshot_count: Object.keys(r.data?.snapshots ?? {}).length,
    }));

    list.sort((a, b) => {
      if (sortMode === 'date_desc') {
        return b.updated_at - a.updated_at || b.name.localeCompare(a.name);
      }
      if (sortMode === 'date_asc') {
        return a.updated_at - b.updated_at || a.name.localeCompare(b.name);
      }
      if (sortMode === 'name_desc') {
        return b.name.localeCompare(a.name);
      }
      return a.name.localeCompare(b.name);
    });
    return list;
  }

  async generateProfileName(): Promise<string> {
    const d = new Date();
    const pad = (n: number) => String(n).padStart(2, '0');
    const base =
      String(d.getFullYear()).slice(-2) +
      pad(d.getMonth() + 1) +
      pad(d.getDate()) +
      pad(d.getHours()) +
      pad(d.getMinutes());
    const existing = new Set((await this.listProfiles()).map((p) => p.name));
    if (!existing.has(base)) return base;
    let n = 2;
    while (existing.has(`${base}_${n}`)) n++;
    return `${base}_${n}`;
  }

  async exportBackupBundle(): Promise<string> {
    const config = await this.loadConfig();
    const profiles = await this.listProfiles('name_asc');
    const fullProfiles: Record<string, ProfileData> = {};
    for (const meta of profiles) {
      const data = await this.loadProfile(meta.name);
      if (data) fullProfiles[meta.name] = data;
    }
    return JSON.stringify(
      {
        app: 'greipr-web',
        schema: 1,
        exported_at: new Date().toISOString(),
        config,
        profiles: fullProfiles,
      },
      null,
      2,
    );
  }
}
