import type { Activity } from "../types";

/** An activity's name and scoring, before you give it hours. */
export type Preset = Pick<Activity, "name" | "effort" | "socialness" | "disconnection" | "stress">;

/** Shorthand so each preset is one line: name, then E, S, D, X. */
export function rated(name: string, effort: number, socialness: number, disconnection: number, stress: number): Preset {
  return { name, effort, socialness, disconnection, stress };
}
