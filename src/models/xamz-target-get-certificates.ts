import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetCertificates = {
  Lightsail20161128GetCertificates: "Lightsail_20161128.GetCertificates",
} as const;
export type XAmzTargetGetCertificates =
  | (typeof XAmzTargetGetCertificates)[keyof typeof XAmzTargetGetCertificates]
  | (string & {});

export const xAmzTargetGetCertificatesSchema: EnumSchema<XAmzTargetGetCertificates> =
  s.enumOf<XAmzTargetGetCertificates>(XAmzTargetGetCertificates);
