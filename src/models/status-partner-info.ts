import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of the partner membership. The following statuses are possible: Active – The
 * membership is active, and the benefits of the current tier are available to the account.
 * Suspended – The membership is suspended, and the benefits of the tier are not available to the
 * account.
 */
export const StatusPartnerInfo = {
  Active: "Active",
  Suspended: "Suspended",
} as const;
export type StatusPartnerInfo = (typeof StatusPartnerInfo)[keyof typeof StatusPartnerInfo] | (string & {});

export const statusPartnerInfoSchema: EnumSchema<StatusPartnerInfo> =
  s.enumOf<StatusPartnerInfo>(StatusPartnerInfo);
