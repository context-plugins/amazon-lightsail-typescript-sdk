import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonLightsailDomainsApi = {
  Lightsail20161128CreateDomain: "Lightsail_20161128.CreateDomain",
} as const;
export type XAmzTargetAmazonLightsailDomainsApi =
  | (typeof XAmzTargetAmazonLightsailDomainsApi)[keyof typeof XAmzTargetAmazonLightsailDomainsApi]
  | (string & {});

export const xAmzTargetAmazonLightsailDomainsApiSchema: EnumSchema<XAmzTargetAmazonLightsailDomainsApi> =
  s.enumOf<XAmzTargetAmazonLightsailDomainsApi>(XAmzTargetAmazonLightsailDomainsApi);
