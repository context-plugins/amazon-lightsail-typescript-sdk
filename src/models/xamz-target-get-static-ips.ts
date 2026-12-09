import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetStaticIps = {
  Lightsail20161128GetStaticIps: "Lightsail_20161128.GetStaticIps",
} as const;
export type XAmzTargetGetStaticIps =
  | (typeof XAmzTargetGetStaticIps)[keyof typeof XAmzTargetGetStaticIps]
  | (string & {});

export const xAmzTargetGetStaticIpsSchema: EnumSchema<XAmzTargetGetStaticIps> =
  s.enumOf<XAmzTargetGetStaticIps>(XAmzTargetGetStaticIps);
