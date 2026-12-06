/** One thing you did in the day, rated on the four inputs. */
export interface Activity {
  id: number;
  name: string;
  hours: number;
  effort: number;
  socialness: number;
  disconnection: number;
  stress: number;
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
