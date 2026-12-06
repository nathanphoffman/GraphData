/** Where a floating box sits on screen: below its anchor, or above it when there is no room below. */
export interface FloatingPosition {
  left: number;
  width: number;
  top?: number;
  bottom?: number;
}

/**
 * Place a floating box by screen position (not inside the table), because the table's scroll box would clip it.
 * `height` is the most room the box may need.
 */
export function positionNear(anchor: HTMLElement, height: number): FloatingPosition {
  const box = anchor.getBoundingClientRect();
  const fitsBelow = box.bottom + height <= window.innerHeight;

  return fitsBelow
    ? { top: box.bottom, left: box.left, width: box.width }
    : { bottom: window.innerHeight - box.top, left: box.left, width: box.width };
}
