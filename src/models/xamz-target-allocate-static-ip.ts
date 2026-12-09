import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAllocateStaticIp = {
  Lightsail20161128AllocateStaticIp: "Lightsail_20161128.AllocateStaticIp",
} as const;
export type XAmzTargetAllocateStaticIp =
  | (typeof XAmzTargetAllocateStaticIp)[keyof typeof XAmzTargetAllocateStaticIp]
  | (string & {});

export const xAmzTargetAllocateStaticIpSchema: EnumSchema<XAmzTargetAllocateStaticIp> =
  s.enumOf<XAmzTargetAllocateStaticIp>(XAmzTargetAllocateStaticIp);
