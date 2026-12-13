// Screen Wake Lock manager to prevent mobile screens from dimming on stage.

export class WakeLockManager {
  private sentinel: WakeLockSentinel | null = null;
  private wanted = false;
  private boundVis: () => void;

  constructor() {
    this.boundVis = () => {
      if (document.visibilityState === 'visible' && this.wanted) {
        void this.acquire();
      }
    };
    if (typeof document !== 'undefined') {
      document.addEventListener('visibilitychange', this.boundVis);
    }
  }

  get isSupported(): boolean {
    return typeof navigator !== 'undefined' && 'wakeLock' in navigator;
  }

  get isActive(): boolean {
    return this.sentinel !== null && !this.sentinel.released;
  }

  async setWanted(want: boolean): Promise<void> {
    this.wanted = want;
    if (want) {
      await this.acquire();
    } else {
      await this.release();
    }
  }

  private async acquire(): Promise<void> {
    if (!this.isSupported || this.isActive) return;
    try {
      this.sentinel = await navigator.wakeLock.request('screen');
      this.sentinel.addEventListener('release', () => {
        this.sentinel = null;
      });
    } catch {
      // Ignore (e.g., low battery mode or background tab)
    }
  }

  private async release(): Promise<void> {
    if (!this.sentinel) return;
    try {
      await this.sentinel.release();
    } catch {
      // Ignore
    }
    this.sentinel = null;
  }

  destroy(): void {
    if (typeof document !== 'undefined') {
      document.removeEventListener('visibilitychange', this.boundVis);
    }
    void this.release();
  }
}
