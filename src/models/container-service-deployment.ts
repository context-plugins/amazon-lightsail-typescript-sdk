import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  containerServiceEndpointSchema,
  type ContainerServiceEndpoint,
} from "./container-service-endpoint.js";
import { containerSchema, type Container } from "./container.js";
import {
  stateContainerServiceDeploymentSchema,
  type StateContainerServiceDeployment,
} from "./state-container-service-deployment.js";

export type ContainerServiceDeployment = {
  /** The version number of the deployment. */
  version?: number;
  /**
   * The state of the deployment. A deployment can be in one of the following states: ACTIVATING -
   * The deployment is being created. ACTIVE - The deployment was successfully created, and it's
   * currently running on the container service. The container service can have only one deployment
   * in an active state at a time. INACTIVE - The deployment was previously successfully created,
   * but it is not currently running on the container service. FAILED - The deployment failed. Use
   * the GetContainerLog action to view the log events for the containers in the deployment to try
   * to determine the reason for the failur
   */
  state?: StateContainerServiceDeployment;
  /** An object that describes the configuration for the containers of the deployment. */
  containers?: Record<string, Container>;
  publicEndpoint?: ContainerServiceEndpoint;
  /** The timestamp when the deployment was created. */
  createdAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const containerServiceDeploymentSchema: Schema<ContainerServiceDeployment> =
  s.object<ContainerServiceDeployment>(
    {
      version: s.optional(s.int()),
      state: s.optional(s.lazy(() => stateContainerServiceDeploymentSchema)),
      containers: s.optional(
        s.record(
          s.string(),
          s.lazy(() => containerSchema),
        ),
      ),
      publicEndpoint: s.optional(s.lazy(() => containerServiceEndpointSchema)),
      createdAt: s.optional(s.dateTime()),
    },
    { additionalProperties: s.json() },
  );
