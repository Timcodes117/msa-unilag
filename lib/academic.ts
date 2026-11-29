import type { Executive } from "./types";

/** Parses "2024/2025" into its starting year. Returns null for anything else. */
export function sessionStartYear(session: string): number | null {
  const match = /^(\d{4})\/(\d{4})$/.exec(session.trim());
  if (!match) return null;
  const [start, end] = [Number(match[1]), Number(match[2])];
  return end === start + 1 ? start : null;
}

/**
 * Derives a student's level from the session they were admitted and the current session,
 * so levels advance when an admin updates the current session instead of going stale.
 */
export function currentLevel(
  student: Pick<Executive, "admissionSession" | "entryLevel" | "levelOverride">,
  currentSession: string,
): number | null {
  if (student.levelOverride) return student.levelOverride;
  if (!student.admissionSession) return null;

  const admitted = sessionStartYear(student.admissionSession);
  const current = sessionStartYear(currentSession);
  if (admitted === null || current === null || current < admitted) return null;

  return (student.entryLevel ?? 100) + (current - admitted) * 100;
}
