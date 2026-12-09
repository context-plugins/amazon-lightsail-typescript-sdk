import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { containerSchema, type Container } from "./container.js";
import { endpointRequestSchema, type EndpointRequest } from "./endpoint-request.js";

export type CreateContainerServiceDeploymentRequest = {
  /** The name of the container service for which to create the deployment. */
  serviceName: string;
  /**
   * An object that describes the settings of the containers that will be launched on the container
   * service.
   */
  containers?: Record<string, Container>;
  publicEndpoint?: EndpointRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createContainerServiceDeploymentRequestSchema: Schema<CreateContainerServiceDeploymentRequest> =
  s.object<CreateContainerServiceDeploymentRequest>(
    {
      serviceName: s.string(),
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
