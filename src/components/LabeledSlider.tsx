import type { ComponentProps, ReactNode } from "react";
import NumberSlider from "./NumberSlider";

interface Props {
  heading: ReactNode;
  slider: ComponentProps<typeof NumberSlider>;
  className?: string;
  title?: string;

  /** Anything shown under the slider. */
  children?: ReactNode;
}

/** A slider wrapped in its label, so clicking the text focuses it. Pages style it through `className` or a parent. */
export default function LabeledSlider({ heading, slider, className, title, children }: Props) {
  return (
    <label className={className} title={title}>
      {heading}
      <NumberSlider {...slider} />
      {children}
    </label>
  );
}
