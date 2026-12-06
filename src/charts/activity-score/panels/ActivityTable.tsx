import type { Activity } from "../model/types";
import ActivityRow from "./ActivityRow";

interface Props {
  activities: Activity[];
  keepTotal: boolean;
  actions: {
    rename: (id: number, name: string) => void;
    update: (id: number, patch: Partial<Activity>) => void;
    setHours: (id: number, hours: number) => void;
    remove: (id: number) => void;
    add: () => void;
    setKeepTotal: (keepTotal: boolean) => void;
  };
}

/** The list of activities with add, delete and the keep-total-fixed switch. */
export default function ActivityTable({ activities, keepTotal, actions }: Props) {
  return (
    <div className="activity-table-wrap">
      <table className="activity-table">
        <thead>
          <tr>
            <th>Activity</th>
            <th>Hours</th>
            <th title="Effort, 1 to 5">E</th>
            <th title="Socialness, 1 to 5">S</th>
            <th title="Disconnection, 1 to 5">D</th>
            <th title="Stress exponent, 1 to 5">X</th>
            <th>Score</th>
            <th />
          </tr>
        </thead>
        <tbody>
          {activities.map((activity) => (
            <ActivityRow
              key={activity.id}
              activity={activity}
              onRename={(name) => actions.rename(activity.id, name)}
              onChange={(patch) => actions.update(activity.id, patch)}
              onHoursChange={(hours) => actions.setHours(activity.id, hours)}
              onDelete={() => actions.remove(activity.id)}
            />
          ))}
        </tbody>
      </table>
      <div className="activity-table-actions">
        <button type="button" onClick={actions.add}>
          + Add activity
        </button>
        <label>
          <input
            type="checkbox"
            checked={keepTotal}
            onChange={(changeEvent) => actions.setKeepTotal(changeEvent.target.checked)}
          />
          Move hours (changing one activity's hours takes them from the others)
        </label>
      </div>
    </div>
  );
}
