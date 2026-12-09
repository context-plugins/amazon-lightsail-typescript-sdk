import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ContainerServiceEcrImagePullerRole = {
  /** A Boolean value that indicates whether the role is activated. */
  isActive?: boolean;
  /** The Amazon Resource Name (ARN) of the role, if it is activated. */
  principalArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const containerServiceEcrImagePullerRoleSchema: Schema<ContainerServiceEcrImagePullerRole> =
  s.object<ContainerServiceEcrImagePullerRole>(
    {
      isActive: s.optional(s.boolean()),
      principalArn: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
