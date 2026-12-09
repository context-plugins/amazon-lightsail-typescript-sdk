import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetCreateCertificate = {
  Lightsail20161128CreateCertificate: "Lightsail_20161128.CreateCertificate",
} as const;
export type XAmzTargetCreateCertificate =
  | (typeof XAmzTargetCreateCertificate)[keyof typeof XAmzTargetCreateCertificate]
  | (string & {});

export const xAmzTargetCreateCertificateSchema: EnumSchema<XAmzTargetCreateCertificate> =
  s.enumOf<XAmzTargetCreateCertificate>(XAmzTargetCreateCertificate);
