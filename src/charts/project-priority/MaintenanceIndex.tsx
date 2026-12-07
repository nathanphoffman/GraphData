import { useState } from "react";
import LabeledSlider from "../../components/LabeledSlider";
import { maintenance } from "../top-rankings/maintenance/maintenance";
import { MANUAL_AI_N, type NFactorResult } from "../top-rankings/maintenance/n_factor";
import { PERCENT } from "../top-rankings/maintenance/quality";
import { heat } from "../top-rankings/RankingCells";
import { fractionBetween } from "../top-rankings/score/grade";
import type { Ranking } from "../top-rankings/score/ranking_types";
import { deciNHeat } from "./deciNHeat";
import { LanguagePie } from "./LanguagePie";

/** An n-Factor is shown in deci-ns (dn): n x 10, to this many decimals. */
const DN_DIGITS = 1;
const DECI = 10;

/** The Average Quality card is red at this quality. */
const LOWEST_QUALITY_HEAT = 50;

/** The Average Quality slider moves in tenths of a percent. */
const QUALITY_STEP = 0.1;

/** The deci-n value to aim for, the middle of the blue band. */
const TARGET_DN = 67.5;

/** The goal reaches this far (in dn) either side of the target; the arrows point at it and the checkmark shows inside it. */
const GOAL_REACH = 2;

const lines = (count: number) => Math.round(count).toLocaleString();

/** n-Factor as deci-ns, so 6.75n is 67.5. */
const deciNs = (n: number) => Math.round(n * DECI * 10 ** DN_DIGITS) / 10 ** DN_DIGITS;

/** Which way a deci-n value has to move to reach the target's goal: up, down, or a checkmark when it is already there. */
const goalMark = (dn: number) =>
  dn < TARGET_DN - GOAL_REACH ? "↑" : dn > TARGET_DN + GOAL_REACH ? "↓" : "✓";

/** How many deci-ns the value is from the nearest edge of the goal, 0 inside it. */
const goalDistance = (dn: number) => Math.max(0, Math.abs(dn - TARGET_DN) - GOAL_REACH);

const FACTOR_DESCRIPTIONS = {
  Current: "The n-Factor of today's lines, minus the Avg n Adj",
  Future: "The n-Factor if every project grows by its xLines, minus the Avg n Adj",
  Projected: "Current (25%) and Future (75%) n-Factors averaged",
};

/** One n-factor card: the centi-n value with its equivalent lines, manual equivalent lines and the lines in paused projects. */
function FactorCard({
  name,
  result,
}: {
  name: keyof typeof FACTOR_DESCRIPTIONS;
  result: NFactorResult;
}) {
  const dn = deciNs(result.graded);

  return (
    <div
      style={deciNHeat(dn)}
      title={`${FACTOR_DESCRIPTIONS[name]}. Shown in deci-ns (dn): 65dn is 6.5n. Paused projects count at 1/6 of their lines. Manual Eq takes ${MANUAL_AI_N}n (AI) off the n-Factor first`}
    >
      <dt>{name}</dt>
      <dd>
        {dn.toFixed(DN_DIGITS)}dn{" "}
        <span title={`Which way, and how far, to move to reach the goal around ${TARGET_DN}dn`}>
          {goalMark(dn)}
          {goalDistance(dn) > 0 ? (
            <small className="rankings-index-delta">
              {" "}
              Δ{dn < TARGET_DN ? "+" : "-"}
              {goalDistance(dn).toFixed(DN_DIGITS)}
            </small>
          ) : null}
        </span>
      </dd>
      <small>{lines(result.equivalentLines)} Lines eq.</small>
      <small>
        {lines(result.manualLines)} Manual Eq @ -{MANUAL_AI_N}n
      </small>
      <small className="rankings-index-decom">({lines(result.decommissionedLines)} Lines Paused)</small>
    </div>
  );
}

/** The code maintenance summary for rankings that have lines and quality columns. */
export function MaintenanceIndex({ ranking }: { ranking: Ranking }) {
  const [qualityOverride, setQualityOverride] = useState<number | null>(null);
  const actual = maintenance(ranking);
  const result = maintenance(ranking, qualityOverride ?? undefined);

  if (!result || !actual) return null;

  return (
    <section className="rankings-index">
      <div className="rankings-index-top">
        <LanguagePie ranking={ranking} />
        <div className="rankings-index-sliders">
          <LabeledSlider
            title="Average quality used in the numbers below. It starts at the real average; move it to see what the n-factors would be at a different quality."
            heading={<>Average Quality: {result.averageQuality.toFixed(1)}% </>}
            slider={{
              range: { min: 0, max: PERCENT, step: QUALITY_STEP },
              value: result.averageQuality,
              onChange: setQualityOverride,
            }}
          >
            {qualityOverride !== null && (
              <button type="button" onClick={() => setQualityOverride(null)}>
                Reset to {actual.averageQuality.toFixed(1)}%
              </button>
            )}
          </LabeledSlider>
        </div>
      </div>
      <dl>
        <div
          style={heat(fractionBetween(result.averageQuality, LOWEST_QUALITY_HEAT, PERCENT))}
          title="Each project's Familiarity and Computed Quality averaged, then averaged across projects weighted by their lines (paused projects at 1/6)"
        >
          <dt>Average Quality</dt>
          <dd>{result.averageQuality.toFixed(1)}%</dd>
        </div>
        <div
          title={
            result.fromLanguages
              ? "Each language's net n (average quality out of 1, divided by the language's burden score, minus 0.25), averaged by lines across all projects. It is taken off the n-Factors. Shown in deci-ns (dn)."
              : "No project has language lines yet, so this is (average quality - 75) / 100. Shown in deci-ns (dn)."
          }
        >
          <dt>Avg n Adj</dt>
          <dd>{deciNs(result.adjustment).toFixed(DN_DIGITS)}dn</dd>
        </div>
        <FactorCard name="Current" result={result.current} />
        <FactorCard name="Future" result={result.future} />
        <FactorCard name="Projected" result={result.projected} />
      </dl>
    </section>
  );
}
