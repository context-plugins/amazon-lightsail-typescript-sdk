import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { messageSchema, type Message } from "./message.js";
import {
  statusAccountLevelBpaSyncSchema,
  type StatusAccountLevelBpaSync,
} from "./status-account-level-bpa-sync.js";

export type AccountLevelBpaSync = {
  /**
   * The status of the account-level BPA synchronization. The following statuses are possible:
   * InSync - Account-level BPA is synchronized. The Amazon S3 account-level BPA configuration
   * applies to your Lightsail buckets. NeverSynced - Synchronization has not yet happened. The
   * Amazon S3 account-level BPA configuration does not apply to your Lightsail buckets. Failed -
   * Synchronization failed. The Amazon S3 account-level BPA configuration does not apply to your
   * Lightsail buckets. Defaulted - Synchronization failed and account-level BPA for your Lightsail
   * buckets is defaulted to active. You might need t
   */
  status?: StatusAccountLevelBpaSync;
  /**
   * The timestamp of when the account-level BPA configuration was last synchronized. This value is
   * null when the account-level BPA configuration has not been synchronized.
   */
  lastSyncedAt?: Date;
  /**
   * A message that provides a reason for a Failed or Defaulted synchronization status. The
   * following messages are possible: SYNC_ON_HOLD - The synchronization has not yet happened. This
   * status message occurs immediately after you create your first Lightsail bucket. This status
   * message should change after the first synchronization happens, approximately 1 hour after the
   * first bucket is created. DEFAULTED_FOR_SLR_MISSING - The synchronization failed because the
   * required service-linked role is missing from your Amazon Web Services account. The
   * account-level BPA configuration for your Lightsail bucket
   */
  message?: Message;
  /**
   * A Boolean value that indicates whether account-level block public access is affecting your
   * Lightsail buckets.
   */
  bpaImpactsLightsail?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const accountLevelBpaSyncSchema: Schema<AccountLevelBpaSync> = s.object<AccountLevelBpaSync>(
  {
    status: s.optional(s.lazy(() => statusAccountLevelBpaSyncSchema)),
    lastSyncedAt: s.optional(s.dateTime()),
    message: s.optional(s.lazy(() => messageSchema)),
    bpaImpactsLightsail: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
