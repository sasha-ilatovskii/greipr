// 40 Hz (25 ms) background ticker running inside a dedicated Web Worker.
// Keeps Greipr's SyncChannel timeouts and glide/attractor steps crisp.

let timer: ReturnType<typeof setInterval> | null = null;

self.onmessage = (event: MessageEvent<{ type: string; intervalMs?: number }>) => {
  const { type, intervalMs } = event.data || {};
  if (type === 'start') {
    if (timer !== null) clearInterval(timer);
    const ms = Math.max(10, Math.min(100, intervalMs ?? 25));
    timer = setInterval(() => {
      self.postMessage('tick');
    }, ms);
  } else if (type === 'stop') {
    if (timer !== null) {
      clearInterval(timer);
      timer = null;
    }
  }
};
