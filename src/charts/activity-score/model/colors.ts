/** The brief's colour scale: a score and the colour it gets. Scores are blended on a log scale. */
const COLOR_STOPS: [number, string][] = [
  [0.3, "#3d0008"],
  [0.7, "#a50f15"],
  [1.2, "#e0531f"],
  [1.6, "#f39c1e"],
  [1.85, "#e8cf3a"],
  [2, "#a8c83a"],
  [2.5, "#4caf50"],
  [3.16, "#1a7f37"],
  [4, "#2e9f6a"],
  [5, "#2fbfa5"],
  [7, "#1b8ec2"],
  [10, "#1f4fa8"],
  [20, "#142c78"],
  [50, "#070f33"],
];

/** Flux bar colours, from calm to extreme. */
export const FLUX_COLORS = ["#1a7f37", "#e8cf3a", "#f39c1e", "#a50f15", "#3d0008"];

const HEX_RADIX = 16;
const HEX_CHARS_PER_CHANNEL = 2;

/** "#a50f15" becomes [165, 15, 21]. */
function hexToChannels(hex: string): number[] {
  return [1, 3, 5].map((start) => Number.parseInt(hex.slice(start, start + HEX_CHARS_PER_CHANNEL), HEX_RADIX));
}

/** Blend two hex colours; 0 gives the first, 1 gives the second. */
export function mixColors(first: string, second: string, amount: number): string {
  const from = hexToChannels(first);
  const to = hexToChannels(second);
  const mixed = from.map((channel, index) => Math.round(channel + (to[index] - channel) * amount));

  return `rgb(${mixed.join(",")})`;
}

/** Spread colours evenly along a bar and pick the colour at a position from 0 to 1. */
export function colorAlong(colors: string[], position: number): string {
  const clamped = Math.min(1, Math.max(0, position));
  const scaled = clamped * (colors.length - 1);
  const index = Math.min(Math.floor(scaled), colors.length - 2);

  return mixColors(colors[index], colors[index + 1], scaled - index);
}

/** The colour for a score. Scores past either end of the scale take the end colour. */
export function scoreColor(score: number): string {
  const last = COLOR_STOPS.length - 1;

  if (score <= COLOR_STOPS[0][0]) return COLOR_STOPS[0][1];

  if (score >= COLOR_STOPS[last][0]) return COLOR_STOPS[last][1];

  const upper = COLOR_STOPS.findIndex(([stopScore]) => stopScore > score);
  const [lowScore, lowColor] = COLOR_STOPS[upper - 1];
  const [highScore, highColor] = COLOR_STOPS[upper];
  const amount = (Math.log(score) - Math.log(lowScore)) / (Math.log(highScore) - Math.log(lowScore));

  return mixColors(lowColor, highColor, amount);
}
