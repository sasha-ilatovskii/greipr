export type HapticTone = 'info' | 'ok' | 'warn' | 'err';

const VIBRATE_PATTERNS: Record<HapticTone, number | number[]> = {
  info: 12,
  ok: 18,
  warn: [22, 45, 22],
  err: [35, 45, 35, 45, 35],
};

let iosSwitchLabel: HTMLLabelElement | null = null;

function isIosPhone(): boolean {
  if (typeof navigator === 'undefined') return false;
  return /iPhone|iPod/i.test(navigator.userAgent || '');
}

function ensureIosHapticSwitch(): HTMLLabelElement | null {
  if (typeof document === 'undefined' || !document.body) return null;
  if (iosSwitchLabel && iosSwitchLabel.isConnected) return iosSwitchLabel;

  const id = 'greipr-ios-haptic-switch';
  const existing = document.getElementById(id);
  if (existing) existing.remove();

  const input = document.createElement('input');
  input.type = 'checkbox';
  input.id = id;
  input.setAttribute('switch', '');
  input.setAttribute('aria-hidden', 'true');
  input.tabIndex = -1;

  const label = document.createElement('label');
  label.htmlFor = id;
  label.setAttribute('aria-hidden', 'true');

  Object.assign(input.style, {
    position: 'fixed',
    top: '0',
    left: '0',
    width: '1px',
    height: '1px',
    opacity: '0',
    pointerEvents: 'none',
    margin: '0',
  });
  Object.assign(label.style, {
    position: 'fixed',
    top: '0',
    left: '0',
    width: '1px',
    height: '1px',
    opacity: '0',
    pointerEvents: 'none',
    overflow: 'hidden',
  });

  document.body.appendChild(input);
  document.body.appendChild(label);
  iosSwitchLabel = label;
  return label;
}

/**
 * Trigger tactile haptic feedback when a toast appears.
 * - Uses `navigator.vibrate` with tone-specific patterns where supported (Android).
 * - Uses iOS 17.4+ WebKit `<input type="checkbox" switch>` Taptic fallback on iPhone
 *   when triggered from a user gesture.
 */
export function triggerToastHaptic(tone: HapticTone = 'info'): void {
  try {
    if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
      navigator.vibrate(VIBRATE_PATTERNS[tone] ?? 14);
      return;
    }
    if (isIosPhone()) {
      ensureIosHapticSwitch()?.click();
    }
  } catch {
    // Ignore haptic errors in restricted/headless environments
  }
}
