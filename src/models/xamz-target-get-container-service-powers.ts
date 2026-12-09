import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetContainerServicePowers = {
  Lightsail20161128GetContainerServicePowers: "Lightsail_20161128.GetContainerServicePowers",
} as const;
export type XAmzTargetGetContainerServicePowers =
  | (typeof XAmzTargetGetContainerServicePowers)[keyof typeof XAmzTargetGetContainerServicePowers]
  | (string & {});

export const xAmzTargetGetContainerServicePowersSchema: EnumSchema<XAmzTargetGetContainerServicePowers> =
  s.enumOf<XAmzTargetGetContainerServicePowers>(XAmzTargetGetContainerServicePowers);
