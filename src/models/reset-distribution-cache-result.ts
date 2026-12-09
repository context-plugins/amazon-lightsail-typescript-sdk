import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { operationSchema, type Operation } from "./operation.js";

export type ResetDistributionCacheResult = {
  /** The status of the reset cache request. */
  status?: string;
  /** The timestamp of the reset cache request (1479734909.17) in Unix time format. */
  createTime?: Date;
  operation?: Operation;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resetDistributionCacheResultSchema: Schema<ResetDistributionCacheResult> =
  s.object<ResetDistributionCacheResult>(
    {
      status: s.optional(s.string()),
      createTime: s.optional(s.dateTime()),
      operation: s.optional(s.lazy(() => operationSchema)),
    },
    { additionalProperties: s.json() },
  );
