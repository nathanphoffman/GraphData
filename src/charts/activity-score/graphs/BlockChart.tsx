import { HEALTHY_HIGH, HEALTHY_LOW, IDEAL_SCORE, activityScore } from "../model/calculate";
import { scoreColor } from "../model/colors";
import type { Activity } from "../model/types";

const WIDTH = 1000;
const HEIGHT = 420;
const HEADER_HEIGHT = 34;
const MIN_LABEL_HEIGHT = 16;
const MIN_LABEL_WIDTH = 70;
const ISOLATED_LIMIT = 1;

/** Columns left to right, each with the scores it takes (above `from`, up to and including `to`). */
const COLUMNS = [
  { name: "Over-stressed", from: HEALTHY_HIGH, to: Number.POSITIVE_INFINITY },
  { name: "Ideal upper", from: IDEAL_SCORE, to: HEALTHY_HIGH },
  { name: "Ideal lower", from: HEALTHY_LOW, to: IDEAL_SCORE },
  { name: "Under-stimulated", from: ISOLATED_LIMIT, to: HEALTHY_LOW },
  { name: "Isolated", from: Number.NEGATIVE_INFINITY, to: ISOLATED_LIMIT },
];

interface Scored {
  activity: Activity;
  score: number;
}

/** Split scored activities into the five columns, each with its blocks from highest score to lowest. */
function fillColumns(activities: Activity[]) {
  const scored: Scored[] = activities
    .filter((activity) => activity.hours > 0)
    .map((activity) => ({ activity, score: activityScore(activity) }));

  return COLUMNS.map((column) => ({
    name: column.name,
    blocks: scored
      .filter(({ score }) => score > column.from && score <= column.to)
      .sort((first, second) => second.score - first.score),
  }));
}

const sumHours = (blocks: Scored[]) => blocks.reduce((sum, block) => sum + block.activity.hours, 0);

/** A rectangle for one activity, labelled when it is big enough to read. */
function Block({
  block,
  x,
  y,
  size,
}: {
  block: Scored;
  x: number;
  y: number;
  size: { width: number; height: number };
}) {
  const { activity, score } = block;
  const showLabel = size.height >= MIN_LABEL_HEIGHT && size.width >= MIN_LABEL_WIDTH;

  return (
    <g>
      <title>{`${activity.name}: ${activity.hours.toFixed(2)} h, score ${score.toFixed(2)}`}</title>
      <rect x={x} y={y} width={size.width} height={size.height} fill={scoreColor(score)} stroke="#fff" />
      {showLabel && (
        <text x={x + 6} y={y + 13} className="activity-block-label">
          {`${activity.name} · ${activity.hours.toFixed(2)} h · ${score.toFixed(2)}`}
        </text>
      )}
    </g>
  );
}

/** Marimekko chart: column width follows hours, block height follows each activity's share of its column. */
export default function BlockChart({ activities }: { activities: Activity[] }) {
  const columns = fillColumns(activities);
  const totalHours = columns.reduce((sum, column) => sum + sumHours(column.blocks), 0);
  let left = 0;

  return (
    <svg
      viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      className="activity-blocks"
      role="img"
      aria-label="Activity blocks by score"
    >
      {columns.map((column) => {
        const columnHours = sumHours(column.blocks);
        const width = totalHours > 0 ? (columnHours / totalHours) * WIDTH : 0;
        const columnLeft = left;
        let top = HEADER_HEIGHT;

        left += width;

        return (
          <g key={column.name}>
            {width > 0 && (
              <text x={columnLeft + width / 2} y={20} className="activity-column-title">
                {`${column.name} (${columnHours.toFixed(1)} h)`}
              </text>
            )}
            {column.blocks.map((block) => {
              const height = (block.activity.hours / columnHours) * (HEIGHT - HEADER_HEIGHT);
              const y = top;

              top += height;

              return <Block key={block.activity.id} block={block} x={columnLeft} y={y} size={{ width, height }} />;
            })}
          </g>
        );
      })}
    </svg>
  );
}
