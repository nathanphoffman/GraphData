import { type ReactNode, useRef, useState } from "react";
import type { FloatingPosition } from "./floating_position";
import { positionNear } from "./floating_position";
import { nearestStep, type RatingField } from "./rating_fields";

/** Room the hint may need below its anchor before it flips above it. */
const HINT_MAX_HEIGHT = 150;

/** Shows what a rating's 1 to 5 scale means as soon as you hover or tab onto the wrapped content. */
interface Props {
  field: RatingField;

  /** The slider's current value; when given, the matching step is highlighted and the value shown. */
  value?: number;
  children: ReactNode;
}

export default function ScaleHint({ field, value, children }: Props) {
  const anchorRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState<FloatingPosition | null>(null);

  const show = () => anchorRef.current && setPosition(positionNear(anchorRef.current, HINT_MAX_HEIGHT));
  const hide = () => setPosition(null);

  return (
    // biome-ignore lint/a11y/noStaticElementInteractions: a hover and focus target only; the controls inside it are the real, focusable elements
    <div ref={anchorRef} onMouseEnter={show} onMouseLeave={hide} onFocus={show} onBlur={hide}>
      {children}
      {position && (
        <div className="activity-hint" role="tooltip" style={position}>
          <strong>{value === undefined ? field.label : `${field.label}: ${value}`}</strong>
          {field.scale.map((step) => (
            <div
              key={step.value}
              className={value !== undefined && nearestStep(field.scale, value) === step ? "activity-hint-active" : ""}
            >
              {`${step.value} ${step.meaning}`}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
