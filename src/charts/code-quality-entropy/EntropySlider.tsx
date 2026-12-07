import LabeledSlider from "../../components/LabeledSlider";

/** A slider's range and how its value is shown. */
export interface Control<Key extends string = string> {
  key: Key;
  label: string;
  math: string;
  min: number;
  max: number;
  step: number;
  digits: number;
}

interface Props {
  control: Control;
  value: number;
  onChange: (value: number) => void;
}

/** One simulation slider with its current value and the formula it feeds. */
export default function EntropySlider({ control, value, onChange }: Props) {
  const heading = (
    <>
      <span className="entropy-control-head">
        <span>{control.label}</span>
        <strong>{value.toFixed(control.digits)}</strong>
      </span>
      <span className="muted entropy-math">{control.math}</span>
    </>
  );

  const range = { min: control.min, max: control.max, step: control.step };

  return <LabeledSlider className="entropy-control" heading={heading} slider={{ range, value, onChange }} />;
}
