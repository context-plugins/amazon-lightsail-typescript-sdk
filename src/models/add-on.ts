import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AddOn = {
  /** The name of the add-on. */
  name?: string;
  /** The status of the add-on. */
  status?: string;
  /**
   * The daily time when an automatic snapshot is created. The time shown is in HH:00 format, and in
   * Coordinated Universal Time (UTC). The snapshot is automatically created between the time shown
   * and up to 45 minutes after.
   */
  snapshotTimeOfDay?: string;
  /**
   * The next daily time an automatic snapshot will be created. The time shown is in HH:00 format,
   * and in Coordinated Universal Time (UTC). The snapshot is automatically created between the time
   * shown and up to 45 minutes after.
   */
  nextSnapshotTimeOfDay?: string;
  /**
   * The trigger threshold of the action. This add-on only applies to Lightsail for Research
   * resources.
   */
  threshold?: string;
  /**
   * The amount of idle time in minutes after which your virtual computer will automatically stop.
   * This add-on only applies to Lightsail for Research resources.
   */
  duration?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const addOnSchema: Schema<AddOn> = s.object<AddOn>(
  {
    name: s.optional(s.string()),
    status: s.optional(s.string()),
    snapshotTimeOfDay: s.optional(s.string()),
    nextSnapshotTimeOfDay: s.optional(s.string()),
    threshold: s.optional(s.string()),
    duration: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
