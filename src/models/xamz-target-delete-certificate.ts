import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteCertificate = {
  Lightsail20161128DeleteCertificate: "Lightsail_20161128.DeleteCertificate",
} as const;
export type XAmzTargetDeleteCertificate =
  | (typeof XAmzTargetDeleteCertificate)[keyof typeof XAmzTargetDeleteCertificate]
  | (string & {});

export const xAmzTargetDeleteCertificateSchema: EnumSchema<XAmzTargetDeleteCertificate> =
  s.enumOf<XAmzTargetDeleteCertificate>(XAmzTargetDeleteCertificate);
