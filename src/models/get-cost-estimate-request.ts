import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetCostEstimateRequest = {
  /** The resource name. */
  resourceName: string;
  /**
   * The cost estimate start time. Constraints: Specified in Coordinated Universal Time (UTC).
   * Specified in the Unix time format. For example, if you want to use a start time of October 1,
   * 2018, at 8 PM UTC, specify 1538424000 as the start time. You can convert a human-friendly time
   * to Unix time format using a converter like Epoch converter.
   */
  startTime: Date;
  /**
   * The cost estimate end time. Constraints: Specified in Coordinated Universal Time (UTC).
   * Specified in the Unix time format. For example, if you want to use an end time of October 1,
   * 2018, at 9 PM UTC, specify 1538427600 as the end time. You can convert a human-friendly time to
   * Unix time format using a converter like Epoch converter.
   */
  endTime: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getCostEstimateRequestSchema: Schema<GetCostEstimateRequest> = s.object<GetCostEstimateRequest>(
  {
    resourceName: s.string(),
    startTime: s.dateTime(),
    endTime: s.dateTime(),
  },
  { additionalProperties: s.json() },
);
