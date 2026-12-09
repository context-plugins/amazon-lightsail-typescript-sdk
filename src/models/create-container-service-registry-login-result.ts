import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  containerServiceRegistryLoginSchema,
  type ContainerServiceRegistryLogin,
} from "./container-service-registry-login.js";

export type CreateContainerServiceRegistryLoginResult = {
  registryLogin?: ContainerServiceRegistryLogin;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createContainerServiceRegistryLoginResultSchema: Schema<CreateContainerServiceRegistryLoginResult> =
  s.object<CreateContainerServiceRegistryLoginResult>(
    {
      registryLogin: s.optional(s.lazy(() => containerServiceRegistryLoginSchema)),
    },
    { additionalProperties: s.json() },
  );
