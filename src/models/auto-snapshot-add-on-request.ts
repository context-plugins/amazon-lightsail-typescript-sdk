import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AutoSnapshotAddOnRequest = {
  /**
   * The daily time when an automatic snapshot will be created. Constraints: Must be in HH:00
   * format, and in an hourly increment. Specified in Coordinated Universal Time (UTC). The snapshot
   * will be automatically created between the time specified and up to 45 minutes after.
   */
  snapshotTimeOfDay?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const autoSnapshotAddOnRequestSchema: Schema<AutoSnapshotAddOnRequest> =
  s.object<AutoSnapshotAddOnRequest>(
    {
      snapshotTimeOfDay: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
