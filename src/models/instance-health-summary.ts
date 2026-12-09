import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { instanceHealthReasonSchema, type InstanceHealthReason } from "./instance-health-reason.js";
import { instanceHealthSchema, type InstanceHealth } from "./instance-health.js";

export type InstanceHealthSummary = {
  /** The name of the Lightsail instance for which you are requesting health check data. */
  instanceName?: string;
  /** Describes the overall instance health. Valid values are below. */
  instanceHealth?: InstanceHealth;
  /**
   * More information about the instance health. If the instanceHealth is healthy, then an
   * instanceHealthReason value is not provided. If instanceHealth is initial, the
   * instanceHealthReason value can be one of the following: Lb.RegistrationInProgress - The target
   * instance is in the process of being registered with the load balancer. Lb.InitialHealthChecking
   * - The Lightsail load balancer is still sending the target instance the minimum number of health
   * checks required to determine its health status. If instanceHealth is unhealthy, the
   * instanceHealthReason value can be one of the following: Instance.
   */
  instanceHealthReason?: InstanceHealthReason;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instanceHealthSummarySchema: Schema<InstanceHealthSummary> = s.object<InstanceHealthSummary>(
  {
    instanceName: s.optional(s.string()),
    instanceHealth: s.optional(s.lazy(() => instanceHealthSchema)),
    instanceHealthReason: s.optional(s.lazy(() => instanceHealthReasonSchema)),
  },
  { additionalProperties: s.json() },
);
