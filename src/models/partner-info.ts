import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusPartnerInfoSchema, type StatusPartnerInfo } from "./status-partner-info.js";
import { tierNameSchema, type TierName } from "./tier-name.js";

export type PartnerInfo = {
  /** The timestamp when the account was enrolled in the Lightsail partner program. */
  enrolledAt: Date;
  /** The tier of the partner membership. */
  tierName?: TierName;
  /**
   * The status of the partner membership. The following statuses are possible: Active – The
   * membership is active, and the benefits of the current tier are available to the account.
   * Suspended – The membership is suspended, and the benefits of the tier are not available to the
   * account.
   */
  status: StatusPartnerInfo;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const partnerInfoSchema: Schema<PartnerInfo> = s.object<PartnerInfo>(
  {
    enrolledAt: s.dateTime(),
    tierName: s.optional(s.lazy(() => tierNameSchema)),
    status: statusPartnerInfoSchema,
  },
  { additionalProperties: s.json() },
);
