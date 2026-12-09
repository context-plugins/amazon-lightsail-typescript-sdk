import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ContainerServiceHealthCheckConfig = {
  /**
   * The number of consecutive health checks successes required before moving the container to the
   * Healthy state. The default value is 2.
   */
  healthyThreshold?: number;
  /**
   * The number of consecutive health check failures required before moving the container to the
   * Unhealthy state. The default value is 2.
   */
  unhealthyThreshold?: number;
  /**
   * The amount of time, in seconds, during which no response means a failed health check. You can
   * specify between 2 and 60 seconds. The default value is 2.
   */
  timeoutSeconds?: number;
  /**
   * The approximate interval, in seconds, between health checks of an individual container. You can
   * specify between 5 and 300 seconds. The default value is 5.
   */
  intervalSeconds?: number;
  /** The path on the container on which to perform the health check. The default value is /. */
  path?: string;
  /**
   * The HTTP codes to use when checking for a successful response from a container. You can specify
   * values between 200 and 499. You can specify multiple values (for example, 200,202) or a range
   * of values (for example, 200-299).
   */
  successCodes?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const containerServiceHealthCheckConfigSchema: Schema<ContainerServiceHealthCheckConfig> =
  s.object<ContainerServiceHealthCheckConfig>(
    {
      healthyThreshold: s.optional(s.int()),
      unhealthyThreshold: s.optional(s.int()),
      timeoutSeconds: s.optional(s.int()),
      intervalSeconds: s.optional(s.int()),
      path: s.optional(s.string()),
      successCodes: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
