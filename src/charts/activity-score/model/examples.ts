import type { ExampleDay } from "./types";

/** Example days from section 8 of the brief, shown under each bar for comparison. */
export const EXAMPLE_DAYS: ExampleDay[] = [
  { name: "Complete Laziness", geometricScore: 0.73, flux: 1.01, overall: -2.48 },
  { name: "Average American", geometricScore: 1.7, flux: 0.56, overall: -1.18 },
  { name: "Healthy office worker", geometricScore: 2.98, flux: 0.17, overall: -0.23 },
  { name: "Forager", geometricScore: 4.58, flux: 0.25, overall: 0.62 },
  { name: "Parent of a 6-month-old", geometricScore: 4.53, flux: 0.72, overall: 1.07 },
  { name: "60 hour worker", geometricScore: 3.41, flux: 1.17, overall: 1.25 },
  { name: "Overworked parent", geometricScore: 14.74, flux: 1.38, overall: 2.92 },
];
