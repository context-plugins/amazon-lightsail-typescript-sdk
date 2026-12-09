import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  containerServiceEcrImagePullerRoleRequestSchema,
  type ContainerServiceEcrImagePullerRoleRequest,
} from "./container-service-ecr-image-puller-role-request.js";

export type PrivateRegistryAccessRequest = {
  ecrImagePullerRole?: ContainerServiceEcrImagePullerRoleRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const privateRegistryAccessRequestSchema: Schema<PrivateRegistryAccessRequest> =
  s.object<PrivateRegistryAccessRequest>(
    {
      ecrImagePullerRole: s.optional(s.lazy(() => containerServiceEcrImagePullerRoleRequestSchema)),
    },
    { additionalProperties: s.json() },
  );
