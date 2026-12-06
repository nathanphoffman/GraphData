import { colorAlong, FLUX_COLORS, scoreColor } from "../model/colors";
import { IDEAL_SCORE } from "../model/calculate";
import { EXAMPLE_DAYS } from "../model/examples";
import type { DayResults, ExampleDay } from "../model/types";
import type { ExampleMarker, ScoreBarAxis } from "./barTypes";
import ScoreBar from "./ScoreBar";

/** Ends of the geometric score bar: 50 on the left, 0.3 on the right (a log scale). */
const SCORE_LEFT = 50;
const SCORE_RIGHT = 0.3;
const FLUX_MAX = 2;
const OVERALL_EDGE = 3.2;

const scoreScale = (score: number) =>
  (Math.log(SCORE_LEFT) - Math.log(score)) / (Math.log(SCORE_LEFT) - Math.log(SCORE_RIGHT));
const scoreColorAt = (position: number) =>
  scoreColor(Math.exp(Math.log(SCORE_LEFT) - position * (Math.log(SCORE_LEFT) - Math.log(SCORE_RIGHT))));
const fluxScale = (flux: number) => flux / FLUX_MAX;
const overallScale = (overall: number) => (OVERALL_EDGE - overall) / (2 * OVERALL_EDGE);
const overallColorAt = (position: number) =>
  scoreColor(IDEAL_SCORE * Math.exp(OVERALL_EDGE - position * 2 * OVERALL_EDGE));

const SCORE_AXIS: ScoreBarAxis = {
  ticks: [50, 20, 10, 5, 3.16, 2, 1, 0.3].map((value) => ({ value, text: String(value) })),
  dividers: [],
  bandLabels: [],
};
const FLUX_AXIS: ScoreBarAxis = {
  ticks: [0, 0.25, 0.5, 1, 2].map((value) => ({ value, text: String(value) })),
  dividers: [0.25, 0.5],
  bandLabels: [
    { value: 0.125, text: "stable" },
    { value: 0.375, text: "choppy" },
    { value: 1.25, text: "volatile" },
  ],
};
const OVERALL_AXIS: ScoreBarAxis = {
  ticks: [3, 2, 1, 0.5, 0.25, 0, -0.25, -0.5, -1, -2, -3].map((value) => ({
    value,
    text: value > 0 ? `+${value}` : String(value),
  })),
  dividers: [1, 0.5, 0.25, -0.25, -0.5, -1],
  bandLabels: [
    { value: 0, text: "excellent" },
    { value: 0.375, text: "good" },
    { value: -0.375, text: "good" },
    { value: 0.75, text: "poor" },
    { value: -0.75, text: "poor" },
    { value: 2, text: "dangerous (over-stressed)" },
    { value: -2, text: "dangerous (under-stimulated)" },
  ],
};

/** Each example day keeps its number and one colour (its overall score colour) on all three bars. */
function exampleMarkers(pickValue: (day: ExampleDay) => number): ExampleMarker[] {
  return EXAMPLE_DAYS.map((day, index) => ({
    number: index + 1,
    name: day.name,
    value: pickValue(day),
    color: scoreColor(IDEAL_SCORE * Math.exp(day.overall)),
  }));
}

/** The key under the bars that names each numbered example day. */
function ExampleKey() {
  const markers = exampleMarkers((day) => day.overall);

  return (
    <ul className="activity-key">
      {markers.map((marker) => (
        <li key={marker.number}>
          <span className="activity-key-bubble" style={{ background: marker.color }}>
            {marker.number}
          </span>
          {marker.name}
        </li>
      ))}
    </ul>
  );
}

/** The three bars (geometric score, flux, overall score) with your day marked and the example days underneath. */
export default function ScoreBars({ results }: { results: DayResults }) {
  return (
    <div className="activity-bars">
      <ScoreBar
        title={`Geometric score: ${results.geometricScore.toFixed(2)}`}
        scale={scoreScale}
        colorAt={scoreColorAt}
        axis={SCORE_AXIS}
        marker={results.geometricScore}
        examples={exampleMarkers((day) => day.geometricScore)}
      />
      <ScoreBar
        title={`Flux: ${results.flux.toFixed(2)}`}
        scale={fluxScale}
        colorAt={(position) => colorAlong(FLUX_COLORS, position)}
        axis={FLUX_AXIS}
        marker={results.flux}
        examples={exampleMarkers((day) => day.flux)}
      />
      <ScoreBar
        title={`Overall score: ${results.overall.toFixed(2)}`}
        scale={overallScale}
        colorAt={overallColorAt}
        axis={OVERALL_AXIS}
        marker={results.overall}
        examples={exampleMarkers((day) => day.overall)}
      />
      <ExampleKey />
    </div>
  );
}
