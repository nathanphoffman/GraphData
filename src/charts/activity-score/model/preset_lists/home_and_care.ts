import { type Preset, rated } from "./build_preset";

/** Meals, personal care, chores and looking after others. */
export const HOME_AND_CARE: Preset[] = [
  rated("Cooking", 3, 1, 1.5, 1.1),
  rated("Eating", 2, 1, 2, 1),
  rated("Eating with others", 2, 3.5, 2, 1),
  rated("Getting ready", 2, 1, 2, 1),
  rated("Grooming", 2, 1, 2, 1),
  rated("Showering", 1.5, 1, 1.5, 1),
  rated("Cleaning and chores", 3, 1, 2, 1.1),
  rated("Laundry", 2.5, 1, 2, 1),
  rated("Home repair and DIY", 4, 1, 1.5, 1.2),
  rated("Paying bills and budgeting", 3.5, 1, 3, 1.5),
  rated("Pet care", 2.5, 2, 1.5, 1),
  rated("Childcare", 3.5, 4, 2, 1.2),
  rated("Playing with kids", 3.5, 4.5, 1.5, 1.1),
  rated("Caring for a relative", 3.5, 4, 2, 1.5),
];
