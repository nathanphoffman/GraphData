import { describe, expect, it } from "vitest";
import {
  addAverages,
  projectTapering,
  taperToTotal,
} from "../../../src/charts/weight-journey/calculate";

import { addMuscle } from "../../../src/charts/weight-journey/muscle";
import { buildAllTrend, buildSpread, taperCurve } from "../../../src/charts/weight-journey/model/curves";
import type { WeightRow } from "../../../src/charts/weight-journey/model/rows";

describe("addAverages", () => {
  const days = [10, 20, 30].map((weight, index) => ({ date: `2024-01-0${index + 1}`, weight, estimated: false }));
  const windows = { short: 2, medium: 3, long: 3 };

  it("averages the day itself and the days before it", () => {
    const result = addAverages(days, windows);

    expect(result.map((entry) => entry.avg3)).toEqual([10, 15, 25]);
    expect(result.map((entry) => entry.avg30)).toEqual([10, 15, 20]);
  });

  it("has no monthly change until a full medium window has passed", () => {
    const result = addAverages(days, windows);

    expect(result.every((entry) => entry.monthly === null)).toBe(true);
  });
});

const MS_PER_DAY = 24 * 60 * 60 * 1000;

describe("addMuscle", () => {
  const first = Date.UTC(2024, 5, 1);
  const days = Array.from({ length: 2400 }, (_unused, index) => ({
    date: new Date(first + index * MS_PER_DAY).toISOString().slice(0, 10),
    weight: 200,
    estimated: false,
  }));
  const result = addMuscle(days);
  const totalOn = (date: string) => result.find((entry) => entry.date === date)?.muscleTotal;

  it("starts slightly negative on the first training day, from the age loss alone", () => {
    expect(result[0].muscleTotal).toBeCloseTo(-0.85, 1);
  });

  it("matches the net values (training gain minus age loss)", () => {
    expect(totalOn("2025-12-01")).toBeCloseTo(22.14, 1);
    expect(totalOn("2026-12-01")).toBeCloseTo(32.56, 1);
    expect(totalOn("2028-06-15")).toBeCloseTo(39.44, 1);
  });

  it("daily gains add up to the total change since the first day", () => {
    const summed = result.reduce((total, entry) => total + entry.muscleDaily, 0);

    expect(summed + result[0].muscleTotal).toBeCloseTo(result[result.length - 1].muscleTotal);
  });
});

describe("taperToTotal", () => {
  it("loses a twelfth of the total in the first month and gets close to the full total eventually", () => {
    const curve = taperToTotal("2024-01-01", 100, 12, 30);

    expect(curve).toHaveLength(30);
    expect(curve[0].date).toBe("2024-01-02");
    expect(curve[29].weight).toBeCloseTo(99, 1);
  });

  it("never drops below start minus the total", () => {
    const curve = taperToTotal("2024-01-01", 100, 12, 3650);

    expect(curve[curve.length - 1].weight).toBeGreaterThanOrEqual(88);
  });
});

describe("projectTapering", () => {
  it("loses about a month's loss over the first month and tracks muscle separately", () => {
    const points = projectTapering("2024-01-01", 200, 0, 3, 0.1, 30);

    expect(points[29].weight).toBeCloseTo(197.1, 0);
    expect(points[29].adjusted).toBeLessThan(points[29].weight);
  });
});

describe("taperCurve", () => {
  it("starts on the start weight and then follows the taper", () => {
    const curve = taperCurve("2024-01-01", 100, 88, 3);

    expect(curve[0]).toEqual({ date: "2024-01-01", weight: 100 });
    expect(curve).toHaveLength(4);
  });
});

const makeRow = (dayNumber: number, avg3: number, allProj3: number | null) =>
  ({
    date: `2024-01-${String(dayNumber).padStart(2, "0")}`,
    avg3,
    allProj3,
    allProj3Adj: allProj3,
    adj: { avg3 },
  }) as unknown as WeightRow;

describe("buildAllTrend", () => {
  it("is null when no row has a projection yet", () => {
    expect(buildAllTrend([makeRow(1, 100, null)], 10)).toBeNull();
    expect(buildAllTrend([], 10)).toBeNull();
  });

  it("builds up to three trend lines, newest first", () => {
    const rows = [makeRow(1, 100, 90), makeRow(2, 100, 90), makeRow(3, 100, 90), makeRow(4, 100, 90)];
    const result = buildAllTrend(rows, 10);

    expect(result?.trends.map((trend) => trend.back)).toEqual([0, 1, 2]);
  });
});

describe("buildSpread", () => {
  it("needs at least two rows with projections", () => {
    expect(buildSpread([makeRow(1, 100, 90)], 10)).toBeNull();
  });

  it("sorts curves from lowest target to highest", () => {
    const result = buildSpread([makeRow(1, 100, 95), makeRow(2, 100, 85), makeRow(3, 100, 90)], 10);

    expect(result?.actual.curves.map((curve) => curve.target)).toEqual([85, 90, 95]);
  });
});
