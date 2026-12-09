import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonLightsailInstancesApi = {
  Lightsail20161128AttachInstancesToLoadBalancer: "Lightsail_20161128.AttachInstancesToLoadBalancer",
} as const;
export type XAmzTargetAmazonLightsailInstancesApi =
  | (typeof XAmzTargetAmazonLightsailInstancesApi)[keyof typeof XAmzTargetAmazonLightsailInstancesApi]
  | (string & {});

export const xAmzTargetAmazonLightsailInstancesApiSchema: EnumSchema<XAmzTargetAmazonLightsailInstancesApi> =
  s.enumOf<XAmzTargetAmazonLightsailInstancesApi>(XAmzTargetAmazonLightsailInstancesApi);
