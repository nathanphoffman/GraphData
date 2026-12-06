/** One thing you did in the day. A fixed score replaces the four ratings when it is set. */
export interface Activity {
  id: number;
  name: string;
  hours: number;
  effort: number;
  socialness: number;
  disconnection: number;
  stress: number;
  fixedScore: number | null;
}

/** The three numbers the whole page is about. */
export interface DayResults {
  totalHours: number;
  geometricScore: number;
  flux: number;
  overall: number;
}

/** A made-up day to compare yours against. */
export interface ExampleDay {
  name: string;
  geometricScore: number;
  flux: number;
  overall: number;
}
