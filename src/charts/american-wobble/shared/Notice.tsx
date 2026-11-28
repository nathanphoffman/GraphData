import type { Segment } from "../model/types";
import RichText from "./RichText";

/** A boxed side remark. */
export default function Notice({ parts }: { parts: Segment[] }) {
  return (
    <p className="wb-notice">
      <RichText parts={parts} />
    </p>
  );
}
