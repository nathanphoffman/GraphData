import { activityScore } from "../model/calculate";
import { scoreColor } from "../model/colors";
import type { Activity } from "../model/types";

const RATING_FIELDS = [
  { key: "effort", label: "E", min: 1, max: 5, step: 0.25 },
  { key: "socialness", label: "S", min: 1, max: 5, step: 0.25 },
  { key: "disconnection", label: "D", min: 1, max: 5, step: 0.25 },
  { key: "stress", label: "X", min: 1, max: 5, step: 0.1 },
] as const;
const HOURS_STEP = 0.05;
const DEFAULT_FIXED_SCORE = 2;

interface Props {
  activity: Activity;
  onChange: (patch: Partial<Activity>) => void;
  onHoursChange: (hours: number) => void;
  onDelete: () => void;
}

/** Blank or negative typing becomes 0 so the maths never sees NaN. */
const toNumber = (text: string) => Math.max(0, Number(text) || 0);

/** One editable row: name, hours, either the four ratings or a fixed score, and the resulting score. */
export default function ActivityRow({ activity, onChange, onHoursChange, onDelete }: Props) {
  const isFixed = activity.fixedScore !== null;
  const score = activityScore(activity);

  return (
    <tr>
      <td>
        <input
          aria-label="Activity name"
          value={activity.name}
          onChange={(changeEvent) => onChange({ name: changeEvent.target.value })}
        />
      </td>
      <td>
        <input
          type="number"
          aria-label={`Hours for ${activity.name}`}
          min={0}
          step={HOURS_STEP}
          value={Number(activity.hours.toFixed(2))}
          onChange={(changeEvent) => onHoursChange(toNumber(changeEvent.target.value))}
        />
      </td>
      <td>
        <select
          aria-label={`Scoring for ${activity.name}`}
          value={isFixed ? "fixed" : "rated"}
          onChange={(changeEvent) => onChange({ fixedScore: changeEvent.target.value === "fixed" ? score : null })}
        >
          <option value="rated">E S D X</option>
          <option value="fixed">Fixed</option>
        </select>
      </td>
      {isFixed ? (
        <td colSpan={RATING_FIELDS.length}>
          <input
            type="number"
            aria-label={`Fixed score for ${activity.name}`}
            min={0}
            step={0.05}
            value={activity.fixedScore ?? DEFAULT_FIXED_SCORE}
            onChange={(changeEvent) => onChange({ fixedScore: toNumber(changeEvent.target.value) })}
          />
        </td>
      ) : (
        RATING_FIELDS.map((field) => (
          <td key={field.key}>
            <input
              type="number"
              aria-label={`${field.label} for ${activity.name}`}
              min={field.min}
              max={field.max}
              step={field.step}
              value={activity[field.key]}
              onChange={(changeEvent) =>
                onChange({ [field.key]: Math.max(field.min, toNumber(changeEvent.target.value)) })
              }
            />
          </td>
        ))
      )}
      <td>
        <span className="activity-score-chip" style={{ background: scoreColor(score) }}>
          {score.toFixed(2)}
        </span>
      </td>
      <td>
        <button type="button" onClick={onDelete} aria-label={`Delete ${activity.name}`}>
          ✕
        </button>
      </td>
    </tr>
  );
}
