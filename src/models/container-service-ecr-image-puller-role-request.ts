import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ContainerServiceEcrImagePullerRoleRequest = {
  /** A Boolean value that indicates whether to activate the role. */
  isActive?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const containerServiceEcrImagePullerRoleRequestSchema: Schema<ContainerServiceEcrImagePullerRoleRequest> =
  s.object<ContainerServiceEcrImagePullerRoleRequest>(
    {
      isActive: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
