import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonLightsailStaticIpsApi = {
  Lightsail20161128AttachStaticIp: "Lightsail_20161128.AttachStaticIp",
} as const;
export type XAmzTargetAmazonLightsailStaticIpsApi =
  | (typeof XAmzTargetAmazonLightsailStaticIpsApi)[keyof typeof XAmzTargetAmazonLightsailStaticIpsApi]
  | (string & {});

export const xAmzTargetAmazonLightsailStaticIpsApiSchema: EnumSchema<XAmzTargetAmazonLightsailStaticIpsApi> =
  s.enumOf<XAmzTargetAmazonLightsailStaticIpsApi>(XAmzTargetAmazonLightsailStaticIpsApi);
