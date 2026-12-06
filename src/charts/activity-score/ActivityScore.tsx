import "./styles.css";
import { useStoredJson } from "../../hooks/useStoredState";
import BlockChart from "./graphs/BlockChart";
import BlockKey from "./graphs/BlockKey";
import ScoreBars from "./graphs/ScoreBars";
import { dayResults } from "./model/calculate";
import { DEFAULT_WAKING_HOURS } from "./model/defaults";
import { parseTargetHours } from "./model/storage";
import { useActivities } from "./model/useActivities";
import ActivityTable from "./panels/ActivityTable";
import ImportPanel from "./panels/ImportPanel";
import SummaryPanel from "./panels/SummaryPanel";

/** Activity Score page: list your day at the top, and the charts below redraw on every keystroke. */
export default function ActivityScore() {
  const { activities, keepTotal, ...actions } = useActivities();
  const [targetHours, setTargetHours] = useStoredJson(
    "activity-score:target-hours",
    DEFAULT_WAKING_HOURS,
    parseTargetHours,
  );
  const results = dayResults(activities);
  const hasActivities = activities.length > 0;

  return (
    <div className="activity-score">
      <section className="activity-card">
        <h2>Your day</h2>
        <ActivityTable activities={activities} keepTotal={keepTotal} actions={actions} />
        <ImportPanel onImport={actions.replace} />
        <p className="muted">Saved only in this browser. Nothing is sent anywhere.</p>
      </section>

      {hasActivities ? (
        <>
          <section className="activity-card">
            <SummaryPanel results={results} targetHours={targetHours} onTargetChange={setTargetHours} />
          </section>
          <section className="activity-card">
            <h2>Where your hours go</h2>
            <BlockChart activities={activities} />
            <BlockKey />
          </section>
          <section className="activity-card">
            <h2>How the day scores</h2>
            <ScoreBars results={results} />
          </section>
        </>
      ) : (
        <p className="activity-empty">Add your first activity above to see your score.</p>
      )}
    </div>
  );
}
