import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { containerSchema, type Container } from "./container.js";
import { endpointRequestSchema, type EndpointRequest } from "./endpoint-request.js";

export type ContainerServiceDeploymentRequest = {
  /** An object that describes the configuration for the containers of the deployment. */
  containers?: Record<string, Container>;
  publicEndpoint?: EndpointRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const containerServiceDeploymentRequestSchema: Schema<ContainerServiceDeploymentRequest> =
  s.object<ContainerServiceDeploymentRequest>(
    {
      containers: s.optional(
        s.record(
          s.string(),
          s.lazy(() => containerSchema),
        ),
      ),
      publicEndpoint: s.optional(s.lazy(() => endpointRequestSchema)),
    },
    { additionalProperties: s.json() },
  );
