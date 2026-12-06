import type { Activity } from "./types";

const NUMBER_FIELDS = ["id", "hours", "effort", "socialness", "disconnection", "stress"] as const;

/** True when a saved value has every field of an Activity with the right type. */
function isActivity(saved: unknown): saved is Activity {
  const candidate = saved as Record<string, unknown> | null;

  if (typeof candidate !== "object" || candidate === null) return false;

  const numbersOk = NUMBER_FIELDS.every((field) => Number.isFinite(candidate[field]));
  // Older saves had a fixed-score field; they would now be scored wrongly, so they are rejected instead.
  const isCurrentFormat = !("fixedScore" in candidate);

  return numbersOk && isCurrentFormat && typeof candidate.name === "string";
}

/** The saved activity list, or null (so the empty default is used) when what is saved is damaged. */
export function parseActivities(saved: unknown): Activity[] | null {
  return Array.isArray(saved) && saved.every(isActivity) ? saved : null;
}

/** The saved waking-hours target, or null when it is not a positive number. */
export function parseTargetHours(saved: unknown): number | null {
  return typeof saved === "number" && saved > 0 ? saved : null;
}
