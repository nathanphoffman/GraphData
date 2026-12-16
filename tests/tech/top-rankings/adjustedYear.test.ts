import { describe, expect, it } from "vitest";
import { withAdjustedYear } from "../../../src/charts/top-rankings/score/adjusted_year";
import type { Ranking } from "../../../src/charts/top-rankings/score/ranking_types";

const ranking = (items: Ranking["items"]): Ranking => ({
  id: "video-games",
  title: "Video games",
  columns: [{ label: "Original Year" }, { label: "Latest Year" }, { label: "Adjusted Year", weight: 4 }],
  items,
});

describe("withAdjustedYear", () => {
  it("sets the Adjusted Year to the average of the original and latest years", () => {
    const result = withAdjustedYear(ranking([{ name: "Remaster", values: [1987, 2026, 1987] }]));

    expect(result.items[0].values).toEqual([1987, 2026, 2006.5]);
  });

  it("leaves an item alone when a year is text or missing", () => {
    const items = [{ name: "Maybe", values: [2020, "2027?", 2020] }];

    expect(withAdjustedYear(ranking(items)).items).toEqual(items);
  });

  it("leaves a ranking without the three year columns alone", () => {
    const other: Ranking = { id: "rpgs", title: "RPGs", columns: [{ label: "Story" }], items: [] };

    expect(withAdjustedYear(other)).toBe(other);
  });
});
