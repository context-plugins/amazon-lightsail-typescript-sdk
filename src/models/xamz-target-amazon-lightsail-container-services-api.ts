import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonLightsailContainerServicesApi = {
  Lightsail20161128CreateContainerService: "Lightsail_20161128.CreateContainerService",
} as const;
export type XAmzTargetAmazonLightsailContainerServicesApi =
  | (typeof XAmzTargetAmazonLightsailContainerServicesApi)[keyof typeof XAmzTargetAmazonLightsailContainerServicesApi]
  | (string & {});

export const xAmzTargetAmazonLightsailContainerServicesApiSchema: EnumSchema<XAmzTargetAmazonLightsailContainerServicesApi> =
  s.enumOf<XAmzTargetAmazonLightsailContainerServicesApi>(XAmzTargetAmazonLightsailContainerServicesApi);
