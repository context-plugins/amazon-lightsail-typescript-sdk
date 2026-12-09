import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  containerServiceHealthCheckConfigSchema,
  type ContainerServiceHealthCheckConfig,
} from "./container-service-health-check-config.js";

export type ContainerServiceEndpoint = {
  /**
   * The name of the container entry of the deployment that the endpoint configuration applies to.
   */
  containerName?: string;
  /** The port of the specified container to which traffic is forwarded to. */
  containerPort?: number;
  healthCheck?: ContainerServiceHealthCheckConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const containerServiceEndpointSchema: Schema<ContainerServiceEndpoint> =
  s.object<ContainerServiceEndpoint>(
    {
      containerName: s.optional(s.string()),
      containerPort: s.optional(s.int()),
      healthCheck: s.optional(s.lazy(() => containerServiceHealthCheckConfigSchema)),
    },
    { additionalProperties: s.json() },
  );
