import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonLightsailContactMethodsApi = {
  Lightsail20161128CreateContactMethod: "Lightsail_20161128.CreateContactMethod",
} as const;
export type XAmzTargetAmazonLightsailContactMethodsApi =
  | (typeof XAmzTargetAmazonLightsailContactMethodsApi)[keyof typeof XAmzTargetAmazonLightsailContactMethodsApi]
  | (string & {});

export const xAmzTargetAmazonLightsailContactMethodsApiSchema: EnumSchema<XAmzTargetAmazonLightsailContactMethodsApi> =
  s.enumOf<XAmzTargetAmazonLightsailContactMethodsApi>(XAmzTargetAmazonLightsailContactMethodsApi);
