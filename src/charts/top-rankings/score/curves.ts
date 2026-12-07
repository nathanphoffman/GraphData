import { type Curve, HIGHEST_RATING, LOWEST_RATING } from "./ranking_types";

/** Halving: every +1 closes this share of the distance to the other end. */
const HALVING_SHARE = 0.5;

const clamp = (rating: number) => Math.min(HIGHEST_RATING, Math.max(LOWEST_RATING, rating));

type CurveOf<Type extends Curve["type"]> = Extract<Curve, { type: Type }>;

/** Straight lines between the [value, rating] points, level beyond the first and last. */
export function pointsRating(curve: CurveOf<"points">, value: number): number {
  const next = curve.points.findIndex(([at]) => value <= at);

  if (next === 0) return curve.points[0][1];

  if (next === -1) return curve.points[curve.points.length - 1][1];

  const [lowAt, lowRating] = curve.points[next - 1];
  const [highAt, highRating] = curve.points[next];

  return lowRating + ((highRating - lowRating) * (value - lowAt)) / (highAt - lowAt);
}

export function logRating(curve: CurveOf<"log">, value: number): number {
  const share = (Math.log(value) - Math.log(curve.from)) / (Math.log(curve.to) - Math.log(curve.from));

  return clamp(HIGHEST_RATING - (HIGHEST_RATING - LOWEST_RATING) * share);
}

export function linearRating(curve: CurveOf<"linear">, value: number): number {
  return clamp(LOWEST_RATING + ((HIGHEST_RATING - LOWEST_RATING) * (value - curve.from)) / (curve.to - curve.from));
}

/** The rating halfway between the lowest and highest, where an anchored curve's middle value lands. */
const MIDDLE_RATING = (HIGHEST_RATING + LOWEST_RATING) / 2;

export function anchoredRating(curve: CurveOf<"anchored">, value: number): number {
  if (value <= curve.middle) {
    return clamp(LOWEST_RATING + ((MIDDLE_RATING - LOWEST_RATING) * (value - curve.low)) / (curve.middle - curve.low));
  }

  return clamp(MIDDLE_RATING + ((HIGHEST_RATING - MIDDLE_RATING) * (value - curve.middle)) / (curve.high - curve.middle));
}

export function log1pRating(curve: CurveOf<"log1p">, value: number): number {
  return clamp(HIGHEST_RATING - ((HIGHEST_RATING - LOWEST_RATING) * Math.log1p(value)) / Math.log1p(curve.to));
}

export function halvingRating(curve: CurveOf<"halving">, value: number): number {
  const other = HIGHEST_RATING + LOWEST_RATING - curve.start;

  return other + (curve.start - other) * HALVING_SHARE ** value;
}

export function ageRating(curve: CurveOf<"age">, value: number): number {
  const falloff = (yearsOld: number) => (1 + yearsOld / curve.offset) ** -curve.steepness;
  const currentYear = new Date().getFullYear();
  const share = (1 - falloff(Math.max(0, currentYear - value))) / (1 - falloff(currentYear - curve.oldest));

  return clamp(LOWEST_RATING + (HIGHEST_RATING - LOWEST_RATING) * share);
}
