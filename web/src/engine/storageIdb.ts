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
    const candidates = name && name !== safe ? [name, safe] : [safe];
    if (!this.hasIdb) {
      for (const key of candidates) {
        const hit = this.memoryProfiles.get(key);
        if (hit) return structuredClone(hit.data);
      }
      return null;
    }
    const db = await this.openDb();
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
    if (!this.hasIdb) {
      let deleted = false;
      for (const key of keys) {
        if (this.memoryProfiles.delete(key)) deleted = true;
      }
      return deleted;
    }
    const db = await this.openDb();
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

  async clearAllData(): Promise<void> {
    this.memoryKv.clear();
    this.memoryProfiles.clear();

    if (this.hasIdb) {
      try {
        const db = await this.openDb();
        await new Promise<void>((resolve, reject) => {
          const tx = db.transaction([STORE_KV, STORE_PROFILES], 'readwrite');
          tx.objectStore(STORE_KV).clear();
          tx.objectStore(STORE_PROFILES).clear();
          tx.oncomplete = () => resolve();
          tx.onerror = () => reject(tx.error);
        });
        db.close();
      } catch {
        // Proceed to delete database even if store clear failed
      }
      this.dbPromise = null;

      await new Promise<void>((resolve) => {
        const req = indexedDB.deleteDatabase(DB_NAME);
        req.onsuccess = () => resolve();
        req.onerror = () => resolve();
        req.onblocked = () => resolve();
      });
    }

    try {
      if (typeof localStorage !== 'undefined') localStorage.clear();
      if (typeof sessionStorage !== 'undefined') sessionStorage.clear();
    } catch {
      // Ignore storage access restrictions
    }
  }
}
