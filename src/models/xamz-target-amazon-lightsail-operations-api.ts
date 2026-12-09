import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonLightsailOperationsApi = {
  Lightsail20161128AllocateStaticIp: "Lightsail_20161128.AllocateStaticIp",
} as const;
export type XAmzTargetAmazonLightsailOperationsApi =
  | (typeof XAmzTargetAmazonLightsailOperationsApi)[keyof typeof XAmzTargetAmazonLightsailOperationsApi]
  | (string & {});

export const xAmzTargetAmazonLightsailOperationsApiSchema: EnumSchema<XAmzTargetAmazonLightsailOperationsApi> =
  s.enumOf<XAmzTargetAmazonLightsailOperationsApi>(XAmzTargetAmazonLightsailOperationsApi);
