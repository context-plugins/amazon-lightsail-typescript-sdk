import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonLightsailCertificatesApi = {
  Lightsail20161128AttachCertificateToDistribution: "Lightsail_20161128.AttachCertificateToDistribution",
} as const;
export type XAmzTargetAmazonLightsailCertificatesApi =
  | (typeof XAmzTargetAmazonLightsailCertificatesApi)[keyof typeof XAmzTargetAmazonLightsailCertificatesApi]
  | (string & {});

export const xAmzTargetAmazonLightsailCertificatesApiSchema: EnumSchema<XAmzTargetAmazonLightsailCertificatesApi> =
  s.enumOf<XAmzTargetAmazonLightsailCertificatesApi>(XAmzTargetAmazonLightsailCertificatesApi);
