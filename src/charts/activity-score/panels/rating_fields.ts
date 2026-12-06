/** One labelled point on a rating's scale. */
export interface ScaleStep {
  value: number;
  meaning: string;
}

/** One of the four 1 to 5 ratings: its label and what the numbers on its scale mean (shown as a tooltip). */
export interface RatingField {
  key: "effort" | "socialness" | "disconnection" | "stress";
  label: string;
  scale: ScaleStep[];

  /** How far one notch of the slider moves the value. */
  step: number;
}

/** Every rating runs from 1 to 5; the notch size is set per rating. */
export const RATING_MIN = 1;
export const RATING_MAX = 5;
const COARSE_STEP = 0.5;
const FINE_STEP = 0.25;

export const RATING_FIELDS: RatingField[] = [
  {
    key: "effort",
    step: COARSE_STEP,
    label: "Effort",
    scale: [
      { value: 1, meaning: "mindless" },
      { value: 2, meaning: "passive" },
      { value: 3, meaning: "semi-passive (browsing)" },
      { value: 4, meaning: "active work" },
      { value: 5, meaning: "intense, brain-burning" },
    ],
  },
  {
    key: "socialness",
    step: COARSE_STEP,
    label: "Social",
    scale: [
      { value: 1, meaning: "alone" },
      { value: 2, meaning: "indirect (public)" },
      { value: 3, meaning: "friends" },
      { value: 4, meaning: "acquaintances" },
      { value: 5, meaning: "strangers" },
    ],
  },
  {
    key: "disconnection",
    step: COARSE_STEP,
    label: "Disconnection",
    scale: [
      { value: 1, meaning: "mindful" },
      { value: 2, meaning: "non-mindful" },
      { value: 3, meaning: "casual screen / audio" },
      { value: 4, meaning: "focused screen" },
      { value: 5, meaning: "addictive screen" },
    ],
  },
  {
    key: "stress",
    step: FINE_STEP,
    label: "Stress",
    scale: [
      { value: 1, meaning: "none" },
      { value: 1.5, meaning: "low" },
      { value: 2, meaning: "moderate" },
      { value: 3, meaning: "heavy" },
      { value: 4, meaning: "effective max" },
      { value: 5, meaning: "fight-or-flight" },
    ],
  },
];

/** The labelled step closest to a value, so the tooltip can highlight it. A value halfway between two steps takes the lower one. */
export function nearestStep(scale: ScaleStep[], value: number): ScaleStep {
  return scale.reduce((best, step) => (Math.abs(step.value - value) < Math.abs(best.value - value) ? step : best));
}
