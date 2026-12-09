import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of the account-level BPA synchronization. The following statuses are possible: InSync
 * - Account-level BPA is synchronized. The Amazon S3 account-level BPA configuration applies to
 * your Lightsail buckets. NeverSynced - Synchronization has not yet happened. The Amazon S3
 * account-level BPA configuration does not apply to your Lightsail buckets. Failed -
 * Synchronization failed. The Amazon S3 account-level BPA configuration does not apply to your
 * Lightsail buckets. Defaulted - Synchronization failed and account-level BPA for your Lightsail
 * buckets is defaulted to active. You might need t
 */
export const StatusAccountLevelBpaSync = {
  InSync: "InSync",
  Failed: "Failed",
  NeverSynced: "NeverSynced",
  Defaulted: "Defaulted",
} as const;
export type StatusAccountLevelBpaSync =
  | (typeof StatusAccountLevelBpaSync)[keyof typeof StatusAccountLevelBpaSync]
  | (string & {});

export const statusAccountLevelBpaSyncSchema: EnumSchema<StatusAccountLevelBpaSync> =
  s.enumOf<StatusAccountLevelBpaSync>(StatusAccountLevelBpaSync);
