import { type Preset, rated } from "./build_preset";

/** Exercise, rest and looking after your health. */
export const BODY_AND_HEALTH: Preset[] = [
  rated("Walking", 3, 2, 1, 1),
  rated("Gym", 4, 2, 1, 1.25),
  rated("Running", 4, 1, 1, 1.25),
  rated("Cycling", 4, 1.5, 1, 1),
  rated("Swimming", 4, 1.5, 1.5, 1),
  rated("Hiking", 4, 1, 1, 1),
  rated("Team sport", 4, 3.5, 1.5, 1),
  rated("Yoga and stretching", 2.5, 1, 1, 1),
  rated("Meditation", 2, 1, 1, 1),
  rated("Massage or spa", 1, 2, 1.5, 1),
  rated("Doctor or dentist visit", 2, 3.5, 1.5, 1.25),
  rated("Physical therapy", 3.5, 3.5, 1.5, 1),
  rated("Therapy or counseling", 3.5, 3.5, 2, 1.25),
  rated("Napping and resting", 1, 1, 2, 1),
];
