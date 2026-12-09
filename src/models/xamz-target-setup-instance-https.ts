import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetSetupInstanceHttps = {
  Lightsail20161128SetupInstanceHttps: "Lightsail_20161128.SetupInstanceHttps",
} as const;
export type XAmzTargetSetupInstanceHttps =
  | (typeof XAmzTargetSetupInstanceHttps)[keyof typeof XAmzTargetSetupInstanceHttps]
  | (string & {});

export const xAmzTargetSetupInstanceHttpsSchema: EnumSchema<XAmzTargetSetupInstanceHttps> =
  s.enumOf<XAmzTargetSetupInstanceHttps>(XAmzTargetSetupInstanceHttps);
