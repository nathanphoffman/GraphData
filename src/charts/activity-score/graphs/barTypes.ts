/** A spot on a bar's axis with its printed text. */
export interface AxisLabel {
  value: number;
  text: string;
}

/** Everything printed on a bar besides its colours. */
export interface ScoreBarAxis {
  ticks: AxisLabel[];
  dividers: number[];
  bandLabels: AxisLabel[];

  /** Where the best value is; drawn as a dashed line across the bar. Leave out when the best is already the bar's edge. */
  idealValue?: number;
}

/** One numbered example day on a bar. */
export interface ExampleMarker {
  number: number;
  name: string;
  value: number;
  color: string;
}
