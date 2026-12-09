import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDetachStaticIp = {
  Lightsail20161128DetachStaticIp: "Lightsail_20161128.DetachStaticIp",
} as const;
export type XAmzTargetDetachStaticIp =
  | (typeof XAmzTargetDetachStaticIp)[keyof typeof XAmzTargetDetachStaticIp]
  | (string & {});

export const xAmzTargetDetachStaticIpSchema: EnumSchema<XAmzTargetDetachStaticIp> =
  s.enumOf<XAmzTargetDetachStaticIp>(XAmzTargetDetachStaticIp);
