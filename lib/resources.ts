/** Levels offered in the admin; 0 is for material that applies to every level. */
export const resourceLevels = [0, 100, 200, 300, 400, 500] as const;

/** "Year 2 · 200 Level", or "All levels". */
export function resourceLevelLabel(level: number) {
  return level === 0 ? "All levels" : `Year ${level / 100} · ${level} Level`;
}
