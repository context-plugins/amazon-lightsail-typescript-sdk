import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetStaticIp = {
  Lightsail20161128GetStaticIp: "Lightsail_20161128.GetStaticIp",
} as const;
export type XAmzTargetGetStaticIp =
  | (typeof XAmzTargetGetStaticIp)[keyof typeof XAmzTargetGetStaticIp]
  | (string & {});

export const xAmzTargetGetStaticIpSchema: EnumSchema<XAmzTargetGetStaticIp> =
  s.enumOf<XAmzTargetGetStaticIp>(XAmzTargetGetStaticIp);
