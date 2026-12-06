import { scoreColor } from "../model/colors";

/** Ends of the key: over-stressed scores on the left, under-stimulated on the right. With these ends the ideal 3.16 lands in the middle. */
const KEY_LEFT_SCORE = 20;
const KEY_RIGHT_SCORE = 0.5;
const KEY_STOP_COUNT = 21;

/** Colours from cold to warm, spaced evenly on the log scale the colours are defined on. */
function keyColors(): string[] {
  const span = Math.log(KEY_LEFT_SCORE) - Math.log(KEY_RIGHT_SCORE);

  return Array.from({ length: KEY_STOP_COUNT }, (_, index) =>
    scoreColor(Math.exp(Math.log(KEY_LEFT_SCORE) - (span * index) / (KEY_STOP_COUNT - 1))),
  );
}

/** A colour strip that explains the block chart: cold blues are over-stressed, green is ideal, warm reds are under-stimulated. */
export default function BlockKey() {
  return (
    <div className="activity-block-key">
      <div
        className="activity-block-key-bar"
        style={{ background: `linear-gradient(to right, ${keyColors().join(",")})` }}
      />
      <div className="activity-block-key-labels">
        <span>Cold blue: over-stressed</span>
        <span>Green: ideal</span>
        <span>Warm red: under-stimulated</span>
      </div>
    </div>
  );
}
