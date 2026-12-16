import { isNumber, type Ranking } from "./ranking_types";

export const ORIGINAL_YEAR_LABEL = "Original Year";
export const LATEST_YEAR_LABEL = "Latest Year";

/** The column holding each item's year for rating; it is worked out from the two above, so it cannot be edited. */
export const ADJUSTED_YEAR_LABEL = "Adjusted Year";

const positionOf = (ranking: Ranking, label: string) => ranking.columns.findIndex((column) => column.label === label);

/** The ranking with each item's Adjusted Year set to the average of its Original and Latest years (left as it is when either is missing or text). */
export function withAdjustedYear(ranking: Ranking): Ranking {
  const adjusted = positionOf(ranking, ADJUSTED_YEAR_LABEL);
  const [original, latest] = [positionOf(ranking, ORIGINAL_YEAR_LABEL), positionOf(ranking, LATEST_YEAR_LABEL)];

  if (adjusted < 0 || original < 0 || latest < 0) return ranking;

  const items = ranking.items.map((item) => {
    const [first, last] = [item.values[original], item.values[latest]];

    if (!isNumber(first) || !isNumber(last)) return item;

    return { ...item, values: item.values.map((value, index) => (index === adjusted ? (first + last) / 2 : value)) };
  });

  return { ...ranking, items };
}
