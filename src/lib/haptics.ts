export function pulseHaptic(enabled: boolean): void {
  if (!enabled || typeof navigator === "undefined" || !navigator.vibrate) return;
  navigator.vibrate(12);
}

export function phaseChangeHaptic(enabled: boolean): void {
  if (!enabled || typeof navigator === "undefined" || !navigator.vibrate) return;
  navigator.vibrate([8, 40, 8]);
}
