import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAttachCertificateToDistribution = {
  Lightsail20161128AttachCertificateToDistribution: "Lightsail_20161128.AttachCertificateToDistribution",
} as const;
export type XAmzTargetAttachCertificateToDistribution =
  | (typeof XAmzTargetAttachCertificateToDistribution)[keyof typeof XAmzTargetAttachCertificateToDistribution]
  | (string & {});

export const xAmzTargetAttachCertificateToDistributionSchema: EnumSchema<XAmzTargetAttachCertificateToDistribution> =
  s.enumOf<XAmzTargetAttachCertificateToDistribution>(XAmzTargetAttachCertificateToDistribution);
