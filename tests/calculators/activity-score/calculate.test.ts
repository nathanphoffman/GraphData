import { describe, expect, it } from "vitest";
import { activityScore, dayResults, overallScore } from "../../../src/charts/activity-score/model/calculate";
import type { Activity } from "../../../src/charts/activity-score/model/types";

const baseActivity: Activity = {
  id: 1,
  name: "Test",
  hours: 1,
  effort: 4,
  socialness: 1,
  disconnection: 3,
  stress: 1.2,
  fixedScore: null,
};

describe("activityScore", () => {
  it("uses ((E + S) / D) ^ X", () => {
    expect(activityScore(baseActivity)).toBeCloseTo(1.85, 2);
  });

  it("uses the fixed score when one is set", () => {
    expect(activityScore({ ...baseActivity, fixedScore: 9.45 })).toBe(9.45);
  });
});

describe("dayResults", () => {
  it("weights by hours: geometric mean of 2 and 8 is 4", () => {
    const day = [
      { ...baseActivity, fixedScore: 2 },
      { ...baseActivity, id: 2, fixedScore: 8 },
    ];

    expect(dayResults(day).geometricScore).toBeCloseTo(4);
  });

  it("adds flux only for time outside 2 to 5", () => {
    const day = [{ ...baseActivity, fixedScore: 10 }];

    expect(dayResults(day).flux).toBeCloseTo(Math.log(2));
  });

  it("treats an empty day as ideal instead of failing", () => {
    expect(dayResults([]).overall).toBeCloseTo(0);
  });
});

describe("overallScore", () => {
  it("is negative below the ideal and positive above it, with flux added to the size", () => {
    expect(overallScore(1.5, 0.5)).toBeLessThan(-0.5);
    expect(overallScore(5, 0.5)).toBeGreaterThan(0.5);
  });
});
