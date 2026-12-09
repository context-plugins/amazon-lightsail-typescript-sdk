import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BucketState = {
  /**
   * The state code of the bucket. The following codes are possible: OK - The bucket is in a running
   * state. Unknown - Creation of the bucket might have timed-out. You might want to delete the
   * bucket and create a new one.
   */
  code?: string;
  /** A message that describes the state of the bucket. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bucketStateSchema: Schema<BucketState> = s.object<BucketState>(
  {
    code: s.optional(s.string()),
    message: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
