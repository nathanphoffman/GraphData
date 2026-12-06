import type { Activity, DayResults } from "./types";

/** The healthy range for one activity's score, and the middle of it (the square root of 10). */
export const HEALTHY_LOW = 2;
export const HEALTHY_HIGH = 5;
export const IDEAL_SCORE = Math.sqrt(10);

/** Smallest score we take a log of, so a zero or blank score cannot produce -Infinity. */
const MIN_SCORE = 0.001;

/** Cut-offs for the overall score and for flux. */
export const OVERALL_BANDS = [
  { limit: 0.25, label: "excellent" },
  { limit: 0.5, label: "good" },
  { limit: 1, label: "ok" },
  { limit: 2, label: null },
  { limit: Number.POSITIVE_INFINITY, label: "unhealthy" },
] as const;
export const FLUX_BANDS = [
  { limit: 0.5, label: "stable" },
  { limit: 1, label: "choppy" },
  { limit: Number.POSITIVE_INFINITY, label: "volatile" },
] as const;

/** A = ((E + S) / D) ^ X. */
export function activityScore(activity: Activity): number {
  const base = (activity.effort + activity.socialness) / activity.disconnection;

  return base ** activity.stress;
}

/** How far a score sits outside 2 to 5, on a log scale (0 when inside). */
export function distanceOutsideRange(score: number): number {
  if (score < HEALTHY_LOW) return Math.log(HEALTHY_LOW / score);

  if (score > HEALTHY_HIGH) return Math.log(score / HEALTHY_HIGH);

  return 0;
}

/** Hours-weighted average of a number worked out per activity. */
function weightedAverage(activities: Activity[], pickValue: (activity: Activity) => number): number {
  const totalHours = activities.reduce((sum, activity) => sum + activity.hours, 0);
  const weighted = activities.reduce((sum, activity) => sum + activity.hours * pickValue(activity), 0);

  return totalHours > 0 ? weighted / totalHours : 0;
}

/** G, F and O for a day. An empty day counts as perfectly ideal so the charts still draw. */
export function dayResults(activities: Activity[]): DayResults {
  const totalHours = activities.reduce((sum, activity) => sum + activity.hours, 0);
  const logAverage = weightedAverage(activities, (activity) => Math.log(Math.max(activityScore(activity), MIN_SCORE)));
  const flux = weightedAverage(activities, (activity) => distanceOutsideRange(activityScore(activity)));
  const geometricScore = totalHours > 0 ? Math.exp(logAverage) : IDEAL_SCORE;

  return { totalHours, geometricScore, flux, overall: overallScore(geometricScore, flux) };
}

/** O = sign(d) x (|d| + F), where d = ln(G / ideal). A d of exactly 0 counts as positive. */
export function overallScore(geometricScore: number, flux: number): number {
  const drift = Math.log(geometricScore / IDEAL_SCORE);
  const sign = drift < 0 ? -1 : 1;

  return sign * (Math.abs(drift) + flux);
}

/** The band an overall score falls in. Between 1 and 2 the band is named for its direction: stressed above zero, under-stimulated below. */
export function overallLabel(overall: number): string {
  const band = OVERALL_BANDS.find((candidate) => Math.abs(overall) <= candidate.limit);

  return band?.label ?? (overall > 0 ? "stressed" : "under-stimulated");
}

/** The band plus which way the day leans; the stressed and under-stimulated bands already say it, so they stand alone. */
export function overallSummary(overall: number): string {
  const label = overallLabel(overall);

  if (label === "stressed" || label === "under-stimulated") return label;

  return `${label}, ${overall < 0 ? "leaning under-stimulated" : "leaning over-stressed"}`;
}

/** The band a flux value falls in. */
export function fluxLabel(flux: number): string {
  return FLUX_BANDS.find((band) => flux <= band.limit)?.label ?? "volatile";
}

/** Rows of the brief's section 5, from the lowest score up. The first row whose limit is above the score wins. */
const SCORE_LABELS = [
  { limit: 1, label: "unhealthy (depressed)" },
  { limit: 1.75, label: "poor" },
  { limit: 2.25, label: "decent" },
  { limit: 2.83, label: "good" },
  { limit: 3.33, label: "excellent" },
  { limit: 3.75, label: "good" },
  { limit: 5.5, label: "decent" },
  { limit: 7.5, label: "poor" },
  { limit: 10, label: "very poor" },
  { limit: Number.POSITIVE_INFINITY, label: "unhealthy (angry, over-stressed)" },
];

/** Plain-words label for a geometric score. The brief gives points, so the cut-offs sit halfway between them. */
export function scoreLabel(score: number): string {
  return SCORE_LABELS.find((row) => score < row.limit)?.label ?? "unhealthy";
}
