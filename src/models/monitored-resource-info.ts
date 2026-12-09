import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  resourceTypeMonitoredResourceInfoSchema,
  type ResourceTypeMonitoredResourceInfo,
} from "./resource-type-monitored-resource-info.js";

export type MonitoredResourceInfo = {
  /** The Amazon Resource Name (ARN) of the resource being monitored. */
  arn?: string;
  /** The name of the Lightsail resource being monitored. */
  name?: string;
  /**
   * The Lightsail resource type of the resource being monitored. Instances, load balancers, and
   * relational databases are the only Lightsail resources that can currently be monitored by
   * alarms.
   */
  resourceType?: ResourceTypeMonitoredResourceInfo;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const monitoredResourceInfoSchema: Schema<MonitoredResourceInfo> = s.object<MonitoredResourceInfo>(
  {
    arn: s.optional(s.string()),
    name: s.optional(s.string()),
    resourceType: s.optional(s.lazy(() => resourceTypeMonitoredResourceInfoSchema)),
  },
  { additionalProperties: s.json() },
);
