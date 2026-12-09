import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { nameSchema, type Name } from "./name.js";
import {
  statusInstanceHealthStatusDetailSchema,
  type StatusInstanceHealthStatusDetail,
} from "./status-instance-health-status-detail.js";

export type InstanceHealthStatusDetail = {
  /** The type of instance status. The only possible value is reachability. */
  name?: Name;
  /**
   * The status. The following values are possible: passed - The check passed. failed - The check
   * failed. initializing - The check is in progress. insufficient-data - There isn't enough data
   * yet to determine the result.
   */
  status?: StatusInstanceHealthStatusDetail;
  /**
   * The time when a status check failed. For an instance that was launched and impaired, this is
   * the time when the instance was launched.
   */
  impairedSince?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instanceHealthStatusDetailSchema: Schema<InstanceHealthStatusDetail> =
  s.object<InstanceHealthStatusDetail>(
    {
      name: s.optional(s.lazy(() => nameSchema)),
      status: s.optional(s.lazy(() => statusInstanceHealthStatusDetailSchema)),
      impairedSince: s.optional(s.dateTime()),
    },
    { additionalProperties: s.json() },
  );
