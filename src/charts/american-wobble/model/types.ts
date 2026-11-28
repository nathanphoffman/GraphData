/** Shape of data/american-wobble/american-wobble.json. */

/** A run of inline text; `good` marks the green "good feelings" colour. */
export interface Segment {
  text: string;
  strong?: boolean;
  italic?: boolean;
  good?: boolean;
}

/** Past rows are measured, assumed rows are projected backward, next is the live forecast, later is a placeholder. */
export type CycleKind = "past" | "assumed" | "next" | "later";

export type MilestoneKind = "good" | "peak" | "low";

export interface Milestone {
  year: number;
  note: string | null;

  /** Strength tag such as "VERY STRONG*"; only peaks and lows have one. */
  strength?: string;

  /** Small black label next to the year, e.g. "NEXT". */
  badge?: string;
}

export interface Cycle {
  number: number;
  kind: CycleKind;
  innovation: { level: string; note: string };
  goodFeelings: Milestone;
  peak: Milestone;
  low: Milestone;
}

export interface Equation {
  label: string;
  formula: string;
  factors: string;
  factorNote: string;
}

/** The years of one low, good-feelings stretch and peak. */
export interface ScenarioYears {
  low: number;
  goodFeelings: number;
  peak: number;
}

export interface ScenarioHeading {
  label: string;
  strength: string;
}

export interface Scenario {
  level: string;
  note: string;
  next: ScenarioYears;
  after: ScenarioYears;
}

export interface Scenarios {
  intro: string;
  nextHeading: ScenarioHeading;
  afterHeading: ScenarioHeading;
  rows: Scenario[];
  note: Segment[];
}

export type Variance = "high" | "medium" | "low";
export type MatchQuality = "strong" | "mixed";

export interface PastMatch {
  years: string;
  what: string;
}

/** Three years of the cycle, matched against the same stretch of every past cycle. */
export interface YearWindow {
  years: string;
  name: string;
  variance?: Variance;
  phase?: string;
  match?: MatchQuality;
  summary: string;
  varianceReason?: string;
  matches: PastMatch[];
  highlight?: "goodFeelings" | "peak";
}

export interface Phase {
  title: string;
  windows: YearWindow[];
}

export interface FullCycleData {
  title: string;
  intro: string;
  matchKey: string;
  shockNote: Segment[];
  phases: Phase[];
  footer: string;
}

export interface WobbleData {
  points: Segment[][];
  equation: Equation;
  cycles: Cycle[];
  scenarios: Scenarios;
  footnotes: Segment[][];
  fullCycle: FullCycleData;
}
