import type { MatchQuality, Variance } from "./types";

export type Strength = "very-strong" | "strong" | "weak" | "very-weak";

export const VARIANCE_LABELS: Record<Variance, string> = {
  high: "High variance",
  medium: "Medium variance",
  low: "Low variance",
};

export const MATCH_LABELS: Record<MatchQuality, string> = {
  strong: "Strong match",
  mixed: "Mixed match",
};

const INNOVATION_CLASSES: Record<string, string> = {
  "VERY HIGH": "very-high",
  HIGH: "high",
  MODERATE: "moderate",
  LOW: "low",
};

/** Reads a tag like "LIKELY VERY STRONG*" or "MAYBE WEAK" as one of the four steps. */
export function strengthOf(tag: string): Strength {
  const isVery = tag.includes("VERY");

  if (tag.includes("STRONG")) return isVery ? "very-strong" : "strong";

  return isVery ? "very-weak" : "weak";
}

/** The asterisk only marks an assumption, so it does not change the colour. */
export function innovationOf(level: string): string {
  return INNOVATION_CLASSES[level.replace("*", "")];
}
