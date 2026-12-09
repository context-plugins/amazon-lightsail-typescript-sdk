import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  containerServiceDeploymentSchema,
  type ContainerServiceDeployment,
} from "./container-service-deployment.js";

export type GetContainerServiceDeploymentsResult = {
  /** An array of objects that describe deployments for a container service. */
  deployments?: ContainerServiceDeployment[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getContainerServiceDeploymentsResultSchema: Schema<GetContainerServiceDeploymentsResult> =
  s.object<GetContainerServiceDeploymentsResult>(
    {
      deployments: s.optional(s.array(s.lazy(() => containerServiceDeploymentSchema))),
    },
    { additionalProperties: s.json() },
  );
