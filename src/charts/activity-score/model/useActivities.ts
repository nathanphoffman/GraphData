import { useState } from "react";
import { useStoredJson } from "../../../hooks/useStoredState";
import { DEFAULT_ACTIVITIES } from "./defaults";
import { editScoring, renameActivity } from "./presets";
import { parseActivities } from "./storage";
import type { Activity } from "./types";

const NEW_ACTIVITY: Omit<Activity, "id"> = {
  name: "",
  hours: 1,
  effort: 3,
  socialness: 1,
  disconnection: 2,
  stress: 1,
};

/** Change one activity and leave the rest. */
function patchActivity(activities: Activity[], id: number, patch: Partial<Activity>): Activity[] {
  return activities.map((activity) => (activity.id === id ? { ...activity, ...patch } : activity));
}

/** Run a change on one activity and leave the rest. */
function transformActivity(activities: Activity[], id: number, change: (activity: Activity) => Activity): Activity[] {
  return activities.map((activity) => (activity.id === id ? change(activity) : activity));
}

/** Set one activity's hours and shrink or grow every other activity by the same ratio, so the total stays put. */
function moveHours(activities: Activity[], id: number, hours: number): Activity[] {
  const total = activities.reduce((sum, activity) => sum + activity.hours, 0);
  const others = total - (activities.find((activity) => activity.id === id)?.hours ?? 0);
  const ratio = others > 0 ? Math.max(total - hours, 0) / others : 1;

  return activities.map((activity) => ({ ...activity, hours: activity.id === id ? hours : activity.hours * ratio }));
}

/** The editable list of activities (saved in this browser's localStorage), plus the keep-total-fixed switch that turns hour edits into moves. */
export function useActivities() {
  const [activities, setActivities] = useStoredJson<Activity[]>(
    "activity-score:activities",
    DEFAULT_ACTIVITIES,
    parseActivities,
  );
  const [keepTotal, setKeepTotal] = useState(false);

  const rename = (id: number, name: string) =>
    setActivities((current) => transformActivity(current, id, (activity) => renameActivity(activity, name)));
  const update = (id: number, patch: Partial<Activity>) =>
    setActivities((current) => transformActivity(current, id, (activity) => editScoring(activity, patch)));
  const setHours = (id: number, hours: number) =>
    setActivities((current) => (keepTotal ? moveHours(current, id, hours) : patchActivity(current, id, { hours })));
  const remove = (id: number) => setActivities((current) => current.filter((activity) => activity.id !== id));
  const add = () =>
    setActivities((current) => [...current, { ...NEW_ACTIVITY, id: Math.max(0, ...current.map((a) => a.id)) + 1 }]);

  return { activities, keepTotal, setKeepTotal, rename, update, setHours, remove, add, replace: setActivities };
}
