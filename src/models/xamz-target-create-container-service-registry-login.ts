import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetCreateContainerServiceRegistryLogin = {
  Lightsail20161128CreateContainerServiceRegistryLogin:
    "Lightsail_20161128.CreateContainerServiceRegistryLogin",
} as const;
export type XAmzTargetCreateContainerServiceRegistryLogin =
  | (typeof XAmzTargetCreateContainerServiceRegistryLogin)[keyof typeof XAmzTargetCreateContainerServiceRegistryLogin]
  | (string & {});

export const xAmzTargetCreateContainerServiceRegistryLoginSchema: EnumSchema<XAmzTargetCreateContainerServiceRegistryLogin> =
  s.enumOf<XAmzTargetCreateContainerServiceRegistryLogin>(XAmzTargetCreateContainerServiceRegistryLogin);
