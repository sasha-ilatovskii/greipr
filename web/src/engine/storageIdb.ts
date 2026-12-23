import type { DeviceId, GreiprConfig, ProfileData, StoredProfileMeta } from '@/types/greipr';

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
  private idbDisabled = false;
  private memoryKv = new Map<string, unknown>();
  private memoryProfiles = new Map<string, StoredProfileRecord>();

  get usingMemoryFallback(): boolean {
    return this.idbDisabled;
  }

  private get hasIdb(): boolean {
    return !this.idbDisabled && typeof indexedDB !== 'undefined';
  }

  private openDb(): Promise<IDBDatabase> {
    if (this.dbPromise) return this.dbPromise;
    this.dbPromise = new Promise<IDBDatabase>((resolve, reject) => {
      let settled = false;
      const fail = (err: unknown) => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        this.dbPromise = null;
        this.idbDisabled = true;
        reject(err);
      };

      const timer = setTimeout(() => {
        fail(new Error('IndexedDB open timed out (database locked by another tab)'));
      }, 2500);

      let req: IDBOpenDBRequest;
      try {
        req = indexedDB.open(DB_NAME, DB_VERSION);
      } catch (err) {
        fail(err);
        return;
      }

      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(STORE_KV)) {
          db.createObjectStore(STORE_KV);
        }
        if (!db.objectStoreNames.contains(STORE_PROFILES)) {
          db.createObjectStore(STORE_PROFILES, { keyPath: 'name' });
        }
      };
      req.onsuccess = () => {
        if (settled) {
          req.result.close();
          return;
        }
        settled = true;
        clearTimeout(timer);
        const db = req.result;
        db.onversionchange = () => {
          db.close();
          this.dbPromise = null;
        };
        resolve(db);
      };
      req.onblocked = () => {
        fail(new Error('IndexedDB open blocked by another open tab'));
      };
      req.onerror = () => {
        fail(req.error ?? new Error('IndexedDB open failed'));
      };
    });
    return this.dbPromise;
  }

  private async tryOpenDb(): Promise<IDBDatabase | null> {
    if (!this.hasIdb) return null;
    try {
      return await this.openDb();
    } catch (err) {
      console.warn('GreiprStorage falling back to in-memory storage:', err);
      return null;
    }
  }

  private async kvGet<T>(key: string): Promise<T | null> {
    const db = await this.tryOpenDb();
    if (!db) {
      return (this.memoryKv.get(key) as T) ?? null;
    }
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_KV, 'readonly');
      const req = tx.objectStore(STORE_KV).get(key);
      req.onsuccess = () => resolve((req.result as T) ?? null);
      req.onerror = () => reject(req.error);
    });
  }

  private async kvSet(key: string, value: unknown): Promise<void> {
    const db = await this.tryOpenDb();
    if (!db) {
      this.memoryKv.set(key, structuredClone(value));
      return;
    }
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

  async loadOnboardingDone(): Promise<boolean> {
    return (await this.kvGet<boolean>('onboarding_v1_done')) === true;
  }

  async saveOnboardingDone(done: boolean): Promise<void> {
    await this.kvSet('onboarding_v1_done', done);
  }

  sanitizeName(name: string): string {
    const clean = (name || 'PROFILE')
      .replace(/[^a-zA-Z0-9 _+-]/g, '_')
      .trim()
      .toUpperCase()
      .slice(0, 32);
    return clean || 'PROFILE';
  }

  sanitizeFilename(name: string): string {
    const clean = (name || 'PROFILE')
      .replace(/[^a-zA-Z0-9_-]/g, '_')
      .toUpperCase()
      .slice(0, 40);
    return clean || 'PROFILE';
  }

  async saveProfile(name: string, data: ProfileData): Promise<string> {
    const safe = this.sanitizeName(name);
    const updated_at = Math.floor(Date.now() / 1000);
    const rec: StoredProfileRecord = {
      name: safe,
      updated_at,
      data: { ...data, updated_at },
    };

    const db = await this.tryOpenDb();
    if (!db) {
      this.memoryProfiles.set(safe, structuredClone(rec));
      return safe;
    }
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
    const candidates = name && name !== safe ? [name, safe] : [safe];
    const db = await this.tryOpenDb();
    if (!db) {
      for (const key of candidates) {
        const hit = this.memoryProfiles.get(key);
        if (hit) return structuredClone(hit.data);
      }
      return null;
    }
    for (const key of candidates) {
      const rec = await new Promise<StoredProfileRecord | undefined>((resolve, reject) => {
        const tx = db.transaction(STORE_PROFILES, 'readonly');
        const req = tx.objectStore(STORE_PROFILES).get(key);
        req.onsuccess = () => resolve(req.result as StoredProfileRecord | undefined);
        req.onerror = () => reject(req.error);
      });
      if (rec?.data) return rec.data;
    }
    return null;
  }

  async deleteProfile(name: string): Promise<boolean> {
    const safe = this.sanitizeName(name);
    const keys = name && name !== safe ? [name, safe] : [safe];
    const db = await this.tryOpenDb();
    if (!db) {
      let deleted = false;
      for (const key of keys) {
        if (this.memoryProfiles.delete(key)) deleted = true;
      }
      return deleted;
    }
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_PROFILES, 'readwrite');
      const store = tx.objectStore(STORE_PROFILES);
      for (const key of keys) store.delete(key);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
    return true;
  }

  async listProfiles(
    sortMode: 'date_desc' | 'date_asc' | 'name_asc' | 'name_desc' = 'date_desc',
    deviceFilter?: DeviceId,
  ): Promise<StoredProfileMeta[]> {
    let records: StoredProfileRecord[];
    const db = await this.tryOpenDb();
    if (!db) {
      records = Array.from(this.memoryProfiles.values());
    } else {
      records = await new Promise<StoredProfileRecord[]>((resolve, reject) => {
        const tx = db.transaction(STORE_PROFILES, 'readonly');
        const req = tx.objectStore(STORE_PROFILES).getAll();
        req.onsuccess = () => resolve((req.result as StoredProfileRecord[]) ?? []);
        req.onerror = () => reject(req.error);
      });
    }

    const mapped: StoredProfileMeta[] = records.map((r) => ({
      name: r.name,
      device: r.data?.device ?? 'dt2',
      updated_at: r.updated_at || r.data?.updated_at || 0,
      mapping_count: r.data?.mappings?.length ?? 0,
      feedback_count: r.data?.feedback_rules?.length ?? 0,
      snapshot_count: Object.keys(r.data?.snapshots ?? {}).length,
    }));
    const list = deviceFilter ? mapped.filter((m) => (m.device ?? 'dt2') === deviceFilter) : mapped;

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

  async clearAllData(): Promise<void> {
    this.memoryKv.clear();
    this.memoryProfiles.clear();

    const db = await this.tryOpenDb();
    if (db) {
      try {
        await new Promise<void>((resolve, reject) => {
          const tx = db.transaction([STORE_KV, STORE_PROFILES], 'readwrite');
          tx.objectStore(STORE_KV).clear();
          tx.objectStore(STORE_PROFILES).clear();
          tx.oncomplete = () => resolve();
          tx.onerror = () => reject(tx.error);
        });
      } catch (err) {
        console.warn('GreiprStorage clearAllData failed:', err);
      } finally {
        db.close();
        this.dbPromise = null;
      }
    }

    try {
      if (typeof localStorage !== 'undefined') localStorage.clear();
      if (typeof sessionStorage !== 'undefined') sessionStorage.clear();
    } catch {
      // Ignore storage access restrictions
    }
  }
}
