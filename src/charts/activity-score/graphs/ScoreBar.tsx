import { useId } from "react";
import type { ExampleMarker, ScoreBarAxis } from "./barTypes";

const WIDTH = 1000;
const SIDE_PADDING = 30;
const BAR_TOP = 44;
const BAR_HEIGHT = 30;
const BUBBLE_RADIUS = 11;
const BUBBLE_ROW_GAP = 30;
const FIRST_BUBBLE_Y = BAR_TOP + BAR_HEIGHT + 40;
const CLOSE_BUBBLE_GAP = 26;
const ROW_COUNT = 2;
const SVG_HEIGHT = FIRST_BUBBLE_Y + BUBBLE_ROW_GAP * ROW_COUNT;
const GRADIENT_STOP_COUNT = 41;

interface Props {
  title: string;
  /** Turns a value into a position along the bar, 0 (left) to 1 (right). */
  scale: (value: number) => number;
  /** The colour at a position along the bar, 0 to 1. */
  colorAt: (position: number) => string;
  axis: ScoreBarAxis;
  marker: number;
  examples: ExampleMarker[];
}

const clampPosition = (position: number) => Math.min(1, Math.max(0, position));

/** Pixel position along the bar for a value; values off the ends stick to the edge. */
const pixelOf = (scale: Props["scale"], value: number) =>
  SIDE_PADDING + clampPosition(scale(value)) * (WIDTH - 2 * SIDE_PADDING);

/** Put each bubble on the first row where it will not touch the previous bubble on that row. */
function assignRows(pixels: number[]): number[] {
  const lastOnRow: number[] = Array(ROW_COUNT).fill(Number.NEGATIVE_INFINITY);
  const order = pixels.map((pixel, index) => ({ pixel, index })).sort((first, second) => first.pixel - second.pixel);
  const rows: number[] = [];

  for (const { pixel, index } of order) {
    const free = lastOnRow.findIndex((last) => pixel - last >= CLOSE_BUBBLE_GAP);
    const row = free === -1 ? 0 : free;

    lastOnRow[row] = pixel;
    rows[index] = row;
  }

  return rows;
}

/** One coloured bar with ticks, band dividers, a black arrow for your value and example days hanging below. */
export default function ScoreBar({ title, scale, colorAt, axis, marker, examples }: Props) {
  const gradientId = useId();
  const barWidth = WIDTH - 2 * SIDE_PADDING;
  const markerX = pixelOf(scale, marker);
  const bubbleRows = assignRows(examples.map((example) => pixelOf(scale, example.value)));
  const stops = Array.from({ length: GRADIENT_STOP_COUNT }, (_, index) => index / (GRADIENT_STOP_COUNT - 1));

  return (
    <svg viewBox={`0 0 ${WIDTH} ${SVG_HEIGHT}`} className="activity-bar" role="img" aria-label={title}>
      <defs>
        <linearGradient id={gradientId}>
          {stops.map((stop) => (
            <stop key={stop} offset={stop} stopColor={colorAt(stop)} />
          ))}
        </linearGradient>
      </defs>

      <text x={SIDE_PADDING} y={16} className="activity-bar-title">
        {title}
      </text>
      <rect x={SIDE_PADDING} y={BAR_TOP} width={barWidth} height={BAR_HEIGHT} fill={`url(#${gradientId})`} />

      {axis.dividers.map((value) => (
        <line
          key={value}
          x1={pixelOf(scale, value)}
          x2={pixelOf(scale, value)}
          y1={BAR_TOP}
          y2={BAR_TOP + BAR_HEIGHT}
          stroke="#fff"
          strokeWidth={2}
        />
      ))}
      {axis.idealValue !== undefined && (
        <line
          x1={pixelOf(scale, axis.idealValue)}
          x2={pixelOf(scale, axis.idealValue)}
          y1={BAR_TOP}
          y2={BAR_TOP + BAR_HEIGHT}
          stroke="#fff"
          strokeWidth={2}
          strokeDasharray="4 3"
        />
      )}
      {axis.bandLabels.map((band) => (
        <text key={band.text} x={pixelOf(scale, band.value)} y={BAR_TOP + 19} className="activity-band-label">
          {band.text}
        </text>
      ))}

      <polygon points={`${markerX - 8},${BAR_TOP - 16} ${markerX + 8},${BAR_TOP - 16} ${markerX},${BAR_TOP - 2}`} />

      {examples.map((example, index) => (
        <ExampleBubble
          key={example.number}
          example={example}
          x={pixelOf(scale, example.value)}
          y={FIRST_BUBBLE_Y + bubbleRows[index] * BUBBLE_ROW_GAP}
        />
      ))}
      {/* drawn last so the outline on the numbers sits on top of any example line that crosses them */}
      {axis.ticks.map((tick) => (
        <text key={tick.text} x={pixelOf(scale, tick.value)} y={BAR_TOP + BAR_HEIGHT + 14} className="activity-tick">
          {tick.text}
        </text>
      ))}
    </svg>
  );
}

/** A numbered, coloured bubble joined to the bar by a dashed line. */
function ExampleBubble({ example, x, y }: { example: ExampleMarker; x: number; y: number }) {
  return (
    <g>
      <title>{example.name}</title>
      <line
        x1={x}
        x2={x}
        y1={BAR_TOP + BAR_HEIGHT}
        y2={y - BUBBLE_RADIUS}
        stroke={example.color}
        strokeDasharray="4 3"
        strokeWidth={2}
      />
      <circle cx={x} cy={y} r={BUBBLE_RADIUS} fill={example.color} stroke="#fff" />
      <text x={x} y={y + 4} className="activity-bubble-number">
        {example.number}
      </text>
    </g>
  );
}
