import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetDistributionLatestCacheResetResult = {
  /** The status of the last cache reset. */
  status?: string;
  /** The timestamp of the last cache reset (1479734909.17) in Unix time format. */
  createTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getDistributionLatestCacheResetResultSchema: Schema<GetDistributionLatestCacheResetResult> =
  s.object<GetDistributionLatestCacheResetResult>(
    {
      status: s.optional(s.string()),
      createTime: s.optional(s.dateTime()),
    },
    { additionalProperties: s.json() },
  );
