// Jitter-smoothed MIDI Clock (0xF8, 24 PPQN) BPM estimator + Tap Tempo.

export class ClockEstimator {
  private manualBpm = 120;
  private clockBpm: number | null = null;
  private lastTickMs: number | null = null;
  private smoothedDeltaMs: number | null = null;
  private tickCount = 0;
  private tapTimes: number[] = [];
  private source: 'auto' | 'manual' = 'auto';

  getSource(): 'auto' | 'manual' {
    return this.source;
  }

  setSource(src: 'auto' | 'manual'): void {
    this.source = src;
  }

  setManualBpm(bpm: number): void {
    const clamped = Math.max(30, Math.min(300, Math.round(bpm * 10) / 10));
    this.manualBpm = clamped;
  }

  getManualBpm(): number {
    return this.manualBpm;
  }

  isClockLocked(nowMs: number): boolean {
    return (
      this.source === 'auto' &&
      this.clockBpm !== null &&
      this.lastTickMs !== null &&
      nowMs - this.lastTickMs < 1000
    );
  }

  getBpm(nowMs = performance.now()): number {
    if (this.isClockLocked(nowMs) && this.clockBpm !== null) {
      return this.clockBpm;
    }
    return this.manualBpm;
  }

  onClockTick(nowMs: number): void {
    if (this.lastTickMs !== null) {
      const dt = nowMs - this.lastTickMs;
      // Ignore glitches (< 5ms -> >500 BPM) or pauses (> 200ms -> <12 BPM)
      if (dt >= 5 && dt <= 200) {
        if (this.smoothedDeltaMs === null) {
          this.smoothedDeltaMs = dt;
        } else {
          // Low-pass filter (EMA alpha = 0.08 over 24 PPQN -> smooth, responsive within ~1 beat)
          this.smoothedDeltaMs = this.smoothedDeltaMs * 0.92 + dt * 0.08;
        }
        this.tickCount += 1;
        if (this.tickCount >= 6 && this.smoothedDeltaMs > 0) {
          const rawBpm = 60000 / (this.smoothedDeltaMs * 24);
          if (rawBpm >= 30 && rawBpm <= 300) {
            this.clockBpm = Math.round(rawBpm * 10) / 10;
          }
        }
      } else {
        this.smoothedDeltaMs = null;
        this.tickCount = 0;
      }
    }
    this.lastTickMs = nowMs;
  }

  tap(nowMs = performance.now()): number {
    if (this.tapTimes.length > 0 && nowMs - this.tapTimes[this.tapTimes.length - 1] > 2000) {
      this.tapTimes = [];
    }
    this.tapTimes.push(nowMs);
    if (this.tapTimes.length > 6) {
      this.tapTimes.shift();
    }
    if (this.tapTimes.length >= 2) {
      let sum = 0;
      for (let i = 1; i < this.tapTimes.length; i++) {
        sum += this.tapTimes[i] - this.tapTimes[i - 1];
      }
      const avg = sum / (this.tapTimes.length - 1);
      if (avg > 150 && avg < 2500) {
        this.setManualBpm(60000 / avg);
      }
    }
    return this.manualBpm;
  }
}
