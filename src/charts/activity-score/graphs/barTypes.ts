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
}

/** One numbered example day on a bar. */
export interface ExampleMarker {
  number: number;
  name: string;
  value: number;
  color: string;
}
