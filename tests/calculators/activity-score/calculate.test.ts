import { describe, expect, it } from "vitest";
import { nearestStep, RATING_FIELDS } from "../../../src/charts/activity-score/panels/rating_fields";
import { editScoring, PRESET_ACTIVITIES, renameActivity } from "../../../src/charts/activity-score/model/presets";
import {
  activityScore,
  dayResults,
  overallLabel,
  overallScore,
} from "../../../src/charts/activity-score/model/calculate";
import type { Activity } from "../../../src/charts/activity-score/model/types";

const baseActivity: Activity = {
  id: 1,
  name: "Test",
  hours: 1,
  effort: 4,
  socialness: 1,
  disconnection: 3,
  stress: 1.2,
};

describe("activityScore", () => {
  it("uses ((E + S) / D) ^ X", () => {
    expect(activityScore(baseActivity)).toBeCloseTo(1.85, 2);
  });
});

describe("dayResults", () => {
  it("weights by hours: geometric mean of 2 and 8 is 4", () => {
    const day = [
      { ...baseActivity, effort: 3, socialness: 1, disconnection: 2, stress: 1 },
      { ...baseActivity, id: 2, effort: 5, socialness: 3, disconnection: 1, stress: 1 },
    ];

    expect(dayResults(day).geometricScore).toBeCloseTo(4);
  });

  it("adds flux only for time outside 2 to 5", () => {
    const day = [{ ...baseActivity, effort: 5, socialness: 5, disconnection: 1, stress: 1 }];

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

describe("presets", () => {
  it("loads a preset's scoring when its name is picked, keeping hours", () => {
    const picked = renameActivity({ ...baseActivity, hours: 2.5, name: "" }, "Walking");

    expect(picked.hours).toBe(2.5);
    expect(activityScore(picked)).toBeCloseTo(5);
  });

  it("tags a changed preset (Custom) once, and leaves your own names alone", () => {
    const walking = renameActivity(baseActivity, "Walking");
    const edited = editScoring(walking, { stress: 2 });

    expect(edited.name).toBe("Walking (Custom)");
    expect(editScoring(edited, { stress: 3 }).name).toBe("Walking (Custom)");
    expect(editScoring({ ...baseActivity, name: "Super Awesome Fun Time" }, { stress: 2 }).name).toBe(
      "Super Awesome Fun Time",
    );
  });
});

describe("overallLabel", () => {
  it("names 1 to 2 by direction and anything past 2 unhealthy", () => {
    expect(overallLabel(1.5)).toBe("stressed");
    expect(overallLabel(-1.5)).toBe("under-stimulated");
    expect(overallLabel(2.5)).toBe("unhealthy");
    expect(overallLabel(-2.5)).toBe("unhealthy");
    expect(overallLabel(0.9)).toBe("ok");
  });
});

describe("preset list", () => {
  it("has no repeated names, which would make the dropdown ambiguous", () => {
    const names = PRESET_ACTIVITIES.map((preset) => preset.name);

    expect(new Set(names).size).toBe(names.length);
  });

  it("keeps every preset's four ratings inside the 1 to 5 range", () => {
    for (const { effort, socialness, disconnection, stress } of PRESET_ACTIVITIES) {
      for (const rating of [effort, socialness, disconnection, stress]) {
        expect(rating).toBeGreaterThanOrEqual(1);
        expect(rating).toBeLessThanOrEqual(5);
      }
    }
  });
});

describe("preset order", () => {
  it("lists presets A to Z", () => {
    const names = PRESET_ACTIVITIES.map((preset) => preset.name);

    expect(names).toEqual([...names].sort((first, second) => first.localeCompare(second)));
  });
});

describe("nearestStep", () => {
  const stress = RATING_FIELDS.find((field) => field.key === "stress")?.scale ?? [];

  it("picks the closest labelled step, and the lower one when halfway", () => {
    expect(nearestStep(stress, 1.5).meaning).toBe("low");
    expect(nearestStep(stress, 2.5).meaning).toBe("moderate");
    expect(nearestStep(stress, 3.75).meaning).toBe("effective max");
    expect(nearestStep(stress, 5).meaning).toBe("fight-or-flight");
  });
});
