import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * A message that provides a reason for a Failed or Defaulted synchronization status. The following
 * messages are possible: SYNC_ON_HOLD - The synchronization has not yet happened. This status
 * message occurs immediately after you create your first Lightsail bucket. This status message
 * should change after the first synchronization happens, approximately 1 hour after the first
 * bucket is created. DEFAULTED_FOR_SLR_MISSING - The synchronization failed because the required
 * service-linked role is missing from your Amazon Web Services account. The account-level BPA
 * configuration for your Lightsail bucket
 */
export const Message = {
  DefaultedForSlrMissing: "DEFAULTED_FOR_SLR_MISSING",
  SyncOnHold: "SYNC_ON_HOLD",
  DefaultedForSlrMissingOnHold: "DEFAULTED_FOR_SLR_MISSING_ON_HOLD",
  Unknown: "Unknown",
} as const;
export type Message = (typeof Message)[keyof typeof Message] | (string & {});

export const messageSchema: EnumSchema<Message> = s.enumOf<Message>(Message);
