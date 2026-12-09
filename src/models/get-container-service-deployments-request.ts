import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetContainerServiceDeploymentsRequest = {
  /** The name of the container service for which to return deployments. */
  serviceName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getContainerServiceDeploymentsRequestSchema: Schema<GetContainerServiceDeploymentsRequest> =
  s.object<GetContainerServiceDeploymentsRequest>(
    {
      serviceName: s.string(),
    },
    { additionalProperties: s.json() },
  );
