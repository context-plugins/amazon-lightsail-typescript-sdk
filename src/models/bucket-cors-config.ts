import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { bucketCorsRuleSchema, type BucketCorsRule } from "./bucket-cors-rule.js";

export type BucketCorsConfig = {
  /**
   * A set of origins and methods (cross-origin access that you want to allow). You can add up to 20
   * rules to the configuration. The total size is limited to 64 KB.
   */
  rules?: BucketCorsRule[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bucketCorsConfigSchema: Schema<BucketCorsConfig> = s.object<BucketCorsConfig>(
  {
    rules: s.optional(s.array(s.lazy(() => bucketCorsRuleSchema))),
  },
  { additionalProperties: s.json() },
);
