import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetReleaseStaticIp = {
  Lightsail20161128ReleaseStaticIp: "Lightsail_20161128.ReleaseStaticIp",
} as const;
export type XAmzTargetReleaseStaticIp =
  | (typeof XAmzTargetReleaseStaticIp)[keyof typeof XAmzTargetReleaseStaticIp]
  | (string & {});

export const xAmzTargetReleaseStaticIpSchema: EnumSchema<XAmzTargetReleaseStaticIp> =
  s.enumOf<XAmzTargetReleaseStaticIp>(XAmzTargetReleaseStaticIp);
