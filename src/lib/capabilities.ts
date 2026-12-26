// Capability checks for the interactive Jexi model.
export function prefersReducedMotion(): boolean {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Metered or slow connections. A large share of this site's audience is on
 * mobile in Ghana, where data is often both. Neither WebGL feature is worth
 * several hundred kilobytes of someone's bundle.
 */
export function hasSlowConnection(): boolean {
  const connection = (
    navigator as Navigator & {
      connection?: { saveData?: boolean; effectiveType?: string };
    }
  ).connection;
  if (!connection) return false;
  if (connection.saveData) return true;
  // Note "3g" is deliberately not in this list. effectiveType is a heuristic
  // derived from observed round-trip time, not the actual radio technology, and
  // Chrome reports "3g" routinely on ordinary broadband with middling latency —
  // which was blocking the 3D on machines perfectly capable of running it.
  // Genuinely slow connections still report 2g or slow-2g.
  return ["slow-2g", "2g"].includes(connection.effectiveType ?? "");
}

/**
 * Low RAM or few cores. Best-effort: both hints are absent in some browsers.
 *
 */
export function isLowPoweredDevice(memoryCeilingGB: number): boolean {
  const memory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory;
  if (typeof memory === "number" && memory <= memoryCeilingGB) return true;
  return Boolean(navigator.hardwareConcurrency && navigator.hardwareConcurrency < 4);
}

/** Confirms WebGL works before pulling in ~240 kB of renderer. */
export function hasWebGL(): boolean {
  try {
    const canvas = document.createElement("canvas");
    const gl =
      canvas.getContext("webgl2") ??
      (canvas.getContext("webgl") as WebGLRenderingContext | null);
    return Boolean(gl);
  } catch {
    return false;
  }
}

export function canRenderModelViewer(): boolean {
  if (prefersReducedMotion()) return false;
  if (isLowPoweredDevice(2)) return false;
  if (hasSlowConnection()) return false;
  return hasWebGL();
}

/**
 * Why a given visitor did or didn't get the 3D, readable from the console.
 *
 * These gates depend on the visitor's own hardware, connection and OS settings,
 * so a fallback can't be reproduced or diagnosed from anywhere else. Run
 * `__peroCaps()` in the console on the live site to see which check failed.
 */
export function capabilityReport() {
  const connection = (
    navigator as Navigator & {
      connection?: { saveData?: boolean; effectiveType?: string };
    }
  ).connection;

  return {
    modelViewer: canRenderModelViewer(),
    blockedBy: {
      reducedMotion: prefersReducedMotion(),
      lowPoweredForViewer: isLowPoweredDevice(2),
      slowConnection: hasSlowConnection(),
      noWebGL: !hasWebGL(),
    },
    raw: {
      deviceMemory: (navigator as Navigator & { deviceMemory?: number }).deviceMemory,
      hardwareConcurrency: navigator.hardwareConcurrency,
      effectiveType: connection?.effectiveType,
      saveData: connection?.saveData,
      viewport: `${window.innerWidth}x${window.innerHeight}`,
      pointerCoarse: window.matchMedia("(pointer: coarse)").matches,
    },
  };
}

if (typeof window !== "undefined") {
  (window as unknown as Record<string, unknown>).__peroCaps = capabilityReport;
}
