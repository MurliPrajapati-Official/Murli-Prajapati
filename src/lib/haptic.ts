/** A short tick on devices that support vibration (Android). Silently ignored elsewhere. */
export function haptic(ms = 8) {
  try {
    if (window.matchMedia('(pointer: coarse)').matches) navigator.vibrate?.(ms)
  } catch {
    /* unsupported */
  }
}
