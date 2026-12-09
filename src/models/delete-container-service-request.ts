import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteContainerServiceRequest = {
  /** The name of the container service to delete. */
  serviceName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteContainerServiceRequestSchema: Schema<DeleteContainerServiceRequest> =
  s.object<DeleteContainerServiceRequest>(
    {
      serviceName: s.string(),
    },
    { additionalProperties: s.json() },
  );
