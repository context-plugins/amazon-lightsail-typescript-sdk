import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetContainerServices = {
  Lightsail20161128GetContainerServices: "Lightsail_20161128.GetContainerServices",
} as const;
export type XAmzTargetGetContainerServices =
  | (typeof XAmzTargetGetContainerServices)[keyof typeof XAmzTargetGetContainerServices]
  | (string & {});

export const xAmzTargetGetContainerServicesSchema: EnumSchema<XAmzTargetGetContainerServices> =
  s.enumOf<XAmzTargetGetContainerServices>(XAmzTargetGetContainerServices);
