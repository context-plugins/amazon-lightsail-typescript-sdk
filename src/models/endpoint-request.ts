import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  containerServiceHealthCheckConfigSchema,
  type ContainerServiceHealthCheckConfig,
} from "./container-service-health-check-config.js";

export type EndpointRequest = {
  /** The name of the container for the endpoint. */
  containerName: string;
  /** The port of the container to which traffic is forwarded to. */
  containerPort: number;
  healthCheck?: ContainerServiceHealthCheckConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const endpointRequestSchema: Schema<EndpointRequest> = s.object<EndpointRequest>(
  {
    containerName: s.string(),
    containerPort: s.int(),
    healthCheck: s.optional(s.lazy(() => containerServiceHealthCheckConfigSchema)),
  },
  { additionalProperties: s.json() },
);
