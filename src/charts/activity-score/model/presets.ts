import { BODY_AND_HEALTH } from "./preset_lists/body_and_health";
import type { Preset } from "./preset_lists/build_preset";
import { HOME_AND_CARE } from "./preset_lists/home_and_care";
import { LEISURE_AND_TRAVEL } from "./preset_lists/leisure_and_travel";
import { SOCIAL } from "./preset_lists/social";
import { WORK_AND_STUDY } from "./preset_lists/work_and_study";
import type { Activity } from "./types";

/** Added to the name when you change the scoring of a preset, so it is clear it is no longer the stock one. */
export const CUSTOM_SUFFIX = " (Custom)";

/** Every preset, A to Z, as they appear in the dropdown. */
export const PRESET_ACTIVITIES: Preset[] = [
  ...WORK_AND_STUDY,
  ...HOME_AND_CARE,
  ...SOCIAL,
  ...BODY_AND_HEALTH,
  ...LEISURE_AND_TRAVEL,
].sort((first, second) => first.name.localeCompare(second.name));

/** The preset with exactly this name, if there is one. */
export function findPreset(name: string): Preset | undefined {
  return PRESET_ACTIVITIES.find((preset) => preset.name === name);
}

/** Set an activity's name. A name that matches a preset also loads that preset's scoring; hours are kept. */
export function renameActivity(activity: Activity, name: string): Activity {
  const preset = findPreset(name);

  return preset ? { ...activity, ...preset } : { ...activity, name };
}

/** Change an activity's scoring; if it is still a stock preset, tag the name "(Custom)" so the change is visible. */
export function editScoring(activity: Activity, patch: Partial<Activity>): Activity {
  const name = findPreset(activity.name) ? `${activity.name}${CUSTOM_SUFFIX}` : activity.name;

  return { ...activity, ...patch, name };
}
