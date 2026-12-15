import type { DayWeight, Muscle } from "./calculate";
import { DAY_MS, MONTHS_PER_YEAR } from "./constants";

/** A stretch of training; it lasts until the next phase starts (sets of 10 or fewer a week means detraining). */
interface Training_Phase {
  start: string;
  weeklyHardSets: number;
  effort: number;

  /** average hard sets for one muscle in one session; more of them in a row each add less */
  setsPerMuscleSession: number;
}

// Edit these when training changes; add a new phase for each change.
const BIRTH_DATE = "1988-12-01";
const HEIGHT_INCHES = 74;
const PHASES: Training_Phase[] = [
  { start: "2024-06-01", weeklyHardSets: 10, effort: 0.66, setsPerMuscleSession: 2 },
  { start: "2024-12-01", weeklyHardSets: 70, effort: 0.66, setsPerMuscleSession: 3 },
  { start: "2025-12-01", weeklyHardSets: 90, effort: 0.66, setsPerMuscleSession: 4 },
  { start: "2026-12-01", weeklyHardSets: 100, effort: 0.66, setsPerMuscleSession: 4 },
];

const MALE_CAPACITY_LB = 44;
const REFERENCE_HEIGHT_INCHES = 70;
const SETS_WITH_NO_GAIN = 10;
const SETS_PER_VOLUME_UNIT = 60;
const SAME_MUSCLE_PENALTY_PER_SET = 0.03;
const YOUNG_AGE = 30;
const LATE_START_PENALTY = 0.0003;
const OLD_AGE = 40;
const OLD_AGE_PENALTY = 0.01;
const MINIMUM_AGE_FACTOR = 0.5;
const TIME_CONSTANT_YEARS = 1.5;
const REFERENCE_HEIGHT_INCHES_FOR_LOSS = 74;
const MALE_BASELINE_LEAN_LB = 150;
const AGE_LOSS_START = 30;
const AGE_LOSS_LINEAR = 0.001;
const AGE_LOSS_CUBIC = 0.000001;
const DAYS_PER_YEAR_WITH_LEAP = 365.25;

interface Month_Point {
  time: number;
  total: number;
}

const toTime = (isoDate: string) => Date.parse(isoDate);
const yearsBetween = (fromTime: number, toTimeValue: number) => (toTimeValue - fromTime) / DAY_MS / DAYS_PER_YEAR_WITH_LEAP;

/** The time `monthsLater` months after the start of the first phase. */
function monthTime(monthsLater: number) {
  const first = new Date(toTime(PHASES[0].start));

  return Date.UTC(first.getUTCFullYear(), first.getUTCMonth() + monthsLater, first.getUTCDate());
}

/** Phase in force at a time: the last one that has started. */
const phaseAt = (time: number) => PHASES.filter((phase) => toTime(phase.start) <= time).pop() ?? PHASES[0];

/** Share of the gain kept: every set on one muscle in a session after the first costs 3%. */
const crowdingFactor = (phase: Training_Phase) => 1 - (phase.setsPerMuscleSession - 1) * SAME_MUSCLE_PENALTY_PER_SET;

/** Pounds of muscle the phase would settle at, given the age at that time. */
function plateauFor(phase: Training_Phase, time: number) {
  const capacity = MALE_CAPACITY_LB * (HEIGHT_INCHES / REFERENCE_HEIGHT_INCHES) ** 2;
  const volume = Math.sqrt(Math.max(phase.weeklyHardSets - SETS_WITH_NO_GAIN, 0) / SETS_PER_VOLUME_UNIT);
  const startAge = yearsBetween(toTime(BIRTH_DATE), toTime(PHASES[0].start));
  const startFactor =
    startAge < YOUNG_AGE ? 1 : Math.max(MINIMUM_AGE_FACTOR, 1 - LATE_START_PENALTY * (startAge - YOUNG_AGE) ** 2);
  const age = yearsBetween(toTime(BIRTH_DATE), time);
  const ageFactor = age < OLD_AGE ? 1 : Math.max(MINIMUM_AGE_FACTOR, 1 - OLD_AGE_PENALTY * (age - OLD_AGE));
  const plateau = capacity * volume * startFactor * ageFactor * phase.effort * crowdingFactor(phase);

  return phase.weeklyHardSets <= SETS_WITH_NO_GAIN ? 0 : plateau;
}

/** Total muscle at the start of each month, stepping toward the current phase's plateau; carried across phases. */
function monthlyTotals(lastTime: number): Month_Point[] {
  const keep = 1 - Math.exp(-1 / MONTHS_PER_YEAR / TIME_CONSTANT_YEARS);
  const points: Month_Point[] = [{ time: monthTime(0), total: 0 }];

  for (let month = 1; points[points.length - 1].time <= lastTime; month++) {
    const before = points[points.length - 1];
    const plateau = plateauFor(phaseAt(before.time), before.time);

    points.push({ time: monthTime(month), total: before.total + (plateau - before.total) * keep });
  }

  return points;
}

/** Total muscle at a time, drawn as a straight line between the month points so the daily values change smoothly. */
function totalAt(points: Month_Point[], time: number) {
  if (time <= points[0].time) return 0;
  const after = points.findIndex((point) => point.time >= time);
  const high = points[after];
  const low = points[after - 1];

  return low.total + ((high.total - low.total) * (time - low.time)) / (high.time - low.time);
}

/** Pounds of muscle lost to ageing by a time: a slow linear part plus a cubic part that speeds up in later life. */
function ageLossAt(time: number) {
  const baseline = MALE_BASELINE_LEAN_LB * (HEIGHT_INCHES / REFERENCE_HEIGHT_INCHES_FOR_LOSS) ** 2;
  const yearsPast = Math.max(yearsBetween(toTime(BIRTH_DATE), time) - AGE_LOSS_START, 0);

  return baseline * (AGE_LOSS_LINEAR * yearsPast + AGE_LOSS_CUBIC * yearsPast ** 3);
}

/** Estimated net muscle change on each day: the training gain minus the age loss. */
export function addMuscle<T extends DayWeight>(days: T[]): (T & Muscle)[] {
  if (days.length === 0) return [];
  const points = monthlyTotals(toTime(days[days.length - 1].date));
  const netAt = (isoDate: string) => totalAt(points, toTime(isoDate)) - ageLossAt(toTime(isoDate));

  return days.map((dayRecord, index) => {
    const total = netAt(dayRecord.date);
    const before = index === 0 ? total : netAt(days[index - 1].date);

    return { ...dayRecord, muscleDaily: total - before, muscleTotal: total };
  });
}
