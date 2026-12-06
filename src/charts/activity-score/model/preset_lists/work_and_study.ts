import { type Preset, rated } from "./build_preset";

/** Paid work, school and the job hunt. */
export const WORK_AND_STUDY: Preset[] = [
  rated("Programming", 4, 1, 3, 1.25),
  rated("Writing", 4.5, 1, 2.5, 1.25),
  rated("Creative work (design, art)", 4, 1, 3, 1.25),
  rated("Office desk work", 4, 2, 3, 1.5),
  rated("Email and admin", 3, 1.5, 3.5, 1.25),
  rated("Meetings", 3.5, 3.5, 3, 1.5),
  rated("Video calls for work", 3, 3.5, 3.5, 1.25),
  rated("Customer service work", 3.5, 4.5, 3, 1.75),
  rated("Teaching", 4, 4, 2, 1.25),
  rated("Physical labor", 4, 2, 1.5, 1.25),
  rated("Deadline crunch", 5, 1.5, 3.5, 3),
  rated("Studying", 4.5, 1, 2.5, 1.5),
  rated("Classes and lectures", 3, 3.5, 2.5, 1.25),
  rated("Homework", 4, 1, 3, 1.5),
  rated("Job searching and interviews", 4.5, 3, 2.5, 2.5),
];
