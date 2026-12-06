import { fluxLabel, overallLabel, scoreLabel } from "../model/calculate";
import { scoreColor } from "../model/colors";
import type { DayResults } from "../model/types";

/** Hours may differ from the target by this much before we warn (rounding in the inputs). */
const HOURS_TOLERANCE = 0.005;

interface Props {
  results: DayResults;
  targetHours: number;
  onTargetChange: (hours: number) => void;
}

/** One big number with its plain-words label. */
function Tile({ name, value, label, color }: { name: string; value: string; label: string; color: string }) {
  return (
    <div className="activity-tile" style={{ borderTopColor: color }}>
      <span className="activity-tile-name">{name}</span>
      <strong style={{ color }}>{value}</strong>
      <span>{label}</span>
    </div>
  );
}

/** The headline numbers, plus a warning when the hours don't add up to the waking-hours target. */
export default function SummaryPanel({ results, targetHours, onTargetChange }: Props) {
  const off = results.totalHours - targetHours;
  const overall = `${results.overall > 0 ? "+" : ""}${results.overall.toFixed(2)}`;
  const lean = results.overall < 0 ? "leaning under-stimulated" : "leaning over-stressed";

  return (
    <div className="activity-summary">
      <div className="activity-tiles">
        <Tile
          name="Geometric score (ideal 3.16)"
          value={results.geometricScore.toFixed(2)}
          label={scoreLabel(results.geometricScore)}
          color={scoreColor(results.geometricScore)}
        />
        <Tile name="Flux" value={results.flux.toFixed(2)} label={fluxLabel(results.flux)} color="var(--link)" />
        <Tile
          name="Overall"
          value={overall}
          label={`${overallLabel(results.overall)}, ${lean}`}
          color={scoreColor(Math.sqrt(10) * Math.exp(results.overall))}
        />
      </div>
      <div className="activity-hours">
        <label>
          Waking hours
          <input
            type="number"
            min={1}
            step={0.5}
            value={targetHours}
            onChange={(changeEvent) => onTargetChange(Number(changeEvent.target.value) || 0)}
          />
        </label>
        <span className={Math.abs(off) > HOURS_TOLERANCE ? "activity-warning" : "muted"}>
          {results.totalHours.toFixed(2)} h logged
          {Math.abs(off) > HOURS_TOLERANCE &&
            ` — ${Math.abs(off).toFixed(2)} h ${off > 0 ? "over" : "under"} the target`}
        </span>
      </div>
    </div>
  );
}
