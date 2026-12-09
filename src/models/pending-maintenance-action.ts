import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PendingMaintenanceAction = {
  /** The type of pending database maintenance action. */
  action?: string;
  /** Additional detail about the pending database maintenance action. */
  description?: string;
  /** The effective date of the pending database maintenance action. */
  currentApplyDate?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const pendingMaintenanceActionSchema: Schema<PendingMaintenanceAction> =
  s.object<PendingMaintenanceAction>(
    {
      action: s.optional(s.string()),
      description: s.optional(s.string()),
      currentApplyDate: s.optional(s.dateTime()),
    },
    { additionalProperties: s.json() },
  );
