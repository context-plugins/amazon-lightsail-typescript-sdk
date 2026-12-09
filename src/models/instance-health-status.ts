import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  instanceHealthStatusDetailSchema,
  type InstanceHealthStatusDetail,
} from "./instance-health-status-detail.js";
import {
  statusInstanceHealthStatusSchema,
  type StatusInstanceHealthStatus,
} from "./status-instance-health-status.js";

export type InstanceHealthStatus = {
  /**
   * The status. The following values are possible: ok - All checks are passing. The instance is
   * reachable. impaired - One or more checks have failed. initializing - The instance was recently
   * started, and the checks are in progress. insufficient-data - There isn't enough data yet to
   * determine the result. not-applicable - The check doesn't apply because the instance isn't
   * running.
   */
  status?: StatusInstanceHealthStatus;
  /** The system instance health or instance health. */
  details?: InstanceHealthStatusDetail[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instanceHealthStatusSchema: Schema<InstanceHealthStatus> = s.object<InstanceHealthStatus>(
  {
    status: s.optional(s.lazy(() => statusInstanceHealthStatusSchema)),
    details: s.optional(s.array(s.lazy(() => instanceHealthStatusDetailSchema))),
  },
  { additionalProperties: s.json() },
);
