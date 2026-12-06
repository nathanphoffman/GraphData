import { activityScore } from "../model/calculate";
import { scoreColor } from "../model/colors";
import type { Activity } from "../model/types";
import NumberSlider from "../../../components/NumberSlider";
import ActivityNameInput from "./ActivityNameInput";
import ScaleHint from "./ScaleHint";
import { RATING_FIELDS, RATING_MAX, RATING_MIN } from "./rating_fields";

const HOURS_STEP = 0.05;

interface Props {
  activity: Activity;
  onChange: (patch: Partial<Activity>) => void;
  onRename: (name: string) => void;
  onHoursChange: (hours: number) => void;
  onDelete: () => void;
}

/** Blank or negative typing becomes 0 so the maths never sees NaN. */
const toNumber = (text: string) => Math.max(0, Number(text) || 0);

/** One editable row: name, hours, the four ratings and the resulting score. */
export default function ActivityRow({ activity, onChange, onRename, onHoursChange, onDelete }: Props) {
  const score = activityScore(activity);

  return (
    <tr>
      <td>
        <ActivityNameInput value={activity.name} onChange={onRename} />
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
      {RATING_FIELDS.map((field) => (
        <td key={field.key}>
          <ScaleHint field={field} value={activity[field.key]}>
            <div className="activity-rating">
              <NumberSlider
                range={{ min: RATING_MIN, max: RATING_MAX, step: field.step }}
                value={activity[field.key]}
                ariaLabel={`${field.label} for ${activity.name}`}
                onChange={(value) => onChange({ [field.key]: value })}
              />
              <span>{activity[field.key]}</span>
            </div>
          </ScaleHint>
        </td>
      ))}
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
