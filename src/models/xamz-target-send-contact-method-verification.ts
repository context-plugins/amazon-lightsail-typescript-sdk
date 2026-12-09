import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetSendContactMethodVerification = {
  Lightsail20161128SendContactMethodVerification: "Lightsail_20161128.SendContactMethodVerification",
} as const;
export type XAmzTargetSendContactMethodVerification =
  | (typeof XAmzTargetSendContactMethodVerification)[keyof typeof XAmzTargetSendContactMethodVerification]
  | (string & {});

export const xAmzTargetSendContactMethodVerificationSchema: EnumSchema<XAmzTargetSendContactMethodVerification> =
  s.enumOf<XAmzTargetSendContactMethodVerification>(XAmzTargetSendContactMethodVerification);
