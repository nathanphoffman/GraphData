import type { Activity } from "./types";

/** An activity's name and scoring, before you give it hours. */
export type Preset = Pick<Activity, "name" | "effort" | "socialness" | "disconnection" | "stress">;

/** Added to the name when you change the scoring of a preset, so it is clear it is no longer the stock one. */
export const CUSTOM_SUFFIX = " (Custom)";

/** Shorthand so each preset is one line: name, then E, S, D, X. */
function rated(name: string, effort: number, socialness: number, disconnection: number, stress: number): Preset {
  return { name, effort, socialness, disconnection, stress };
}

const WORK_AND_STUDY = [
  rated("Programming", 4, 1, 3, 1.2),
  rated("Writing", 4.5, 1, 2.5, 1.2),
  rated("Office desk work", 4, 2, 3, 1.5),
  rated("Meetings", 3.5, 3.5, 3, 1.5),
  rated("Studying", 4.5, 1, 2.5, 1.5),
  rated("Job searching and interviews", 4.5, 3, 2.5, 2.5),
];
const HOME = [
  rated("Cooking", 3, 1, 1.5, 1.1),
  rated("Eating", 2, 1, 2, 1),
  rated("Getting ready", 2, 1, 2, 1),
  rated("Cleaning and chores", 3, 1, 2, 1.1),
  rated("Childcare", 3.5, 4, 2, 1.2),
  rated("Hobbies and crafts", 3.5, 1, 2, 1.1),
];
const SOCIAL = [
  rated("Socializing", 2.5, 3.5, 2, 1.1),
  rated("Family time", 2.5, 4, 2, 1),
  rated("Date or dinner out", 2.5, 4.5, 1.5, 1.1),
  rated("Phone call with a friend", 2, 3, 3, 1),
  rated("Board games", 4, 2.5, 2, 1.1),
  rated("Party or community event", 3, 4, 2.5, 1.2),
];
const BODY = [
  rated("Walking", 3, 2, 1, 1),
  rated("Gym", 5, 1, 1, 1.25),
  rated("Team sport", 4, 4, 1, 1),
  rated("Hiking", 4, 1, 1, 1),
  rated("Yoga and stretching", 2.5, 1, 1, 1),
  rated("Meditation", 2, 1, 1, 1.1),
];
const SCREENS_AND_REST = [
  rated("Video games", 1, 1, 2, 1),
  rated("Watching TV or video", 2, 1, 5, 1),
  rated("Scrolling social media", 3, 1.5, 5, 1),
  rated("Browsing the web", 2.5, 1, 3.5, 1),
  rated("Chatting with an AI", 4.5, 1, 2.5, 1.1),
  rated("Napping and resting", 1, 1, 2, 1),
];
const GETTING_AROUND_AND_OTHER = [
  rated("Shopping and errands", 4.5, 1, 2, 1),
  rated("Driving or commuting", 4.5, 1, 2, 1),
  rated("Reading a book", 3, 1, 2, 1.1),
  rated("Gardening", 3, 1, 1, 1),
];

/** Every preset, in the order they appear in the dropdown. */
export const PRESET_ACTIVITIES: Preset[] = [
  ...WORK_AND_STUDY,
  ...HOME,
  ...SOCIAL,
  ...BODY,
  ...SCREENS_AND_REST,
  ...GETTING_AROUND_AND_OTHER,
];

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
