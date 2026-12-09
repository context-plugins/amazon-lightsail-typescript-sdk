import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  containerServiceEcrImagePullerRoleSchema,
  type ContainerServiceEcrImagePullerRole,
} from "./container-service-ecr-image-puller-role.js";

export type PrivateRegistryAccess = {
  ecrImagePullerRole?: ContainerServiceEcrImagePullerRole;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const privateRegistryAccessSchema: Schema<PrivateRegistryAccess> = s.object<PrivateRegistryAccess>(
  {
    ecrImagePullerRole: s.optional(s.lazy(() => containerServiceEcrImagePullerRoleSchema)),
  },
  { additionalProperties: s.json() },
);
