import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDetachCertificateFromDistribution = {
  Lightsail20161128DetachCertificateFromDistribution: "Lightsail_20161128.DetachCertificateFromDistribution",
} as const;
export type XAmzTargetDetachCertificateFromDistribution =
  | (typeof XAmzTargetDetachCertificateFromDistribution)[keyof typeof XAmzTargetDetachCertificateFromDistribution]
  | (string & {});

export const xAmzTargetDetachCertificateFromDistributionSchema: EnumSchema<XAmzTargetDetachCertificateFromDistribution> =
  s.enumOf<XAmzTargetDetachCertificateFromDistribution>(XAmzTargetDetachCertificateFromDistribution);
