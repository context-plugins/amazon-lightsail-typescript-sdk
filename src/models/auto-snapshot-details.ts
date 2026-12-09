import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attachedDiskSchema, type AttachedDisk } from "./attached-disk.js";
import {
  statusAmazonLightsailSnapshotsApiSchema,
  type StatusAmazonLightsailSnapshotsApi,
} from "./status-amazon-lightsail-snapshots-api.js";

export type AutoSnapshotDetails = {
  /** The date of the automatic snapshot in YYYY-MM-DD format. */
  date?: string;
  /** The timestamp when the automatic snapshot was created. */
  createdAt?: Date;
  /** The status of the automatic snapshot. */
  status?: StatusAmazonLightsailSnapshotsApi;
  /**
   * An array of objects that describe the block storage disks attached to the instance when the
   * automatic snapshot was created.
   */
  fromAttachedDisks?: AttachedDisk[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const autoSnapshotDetailsSchema: Schema<AutoSnapshotDetails> = s.object<AutoSnapshotDetails>(
  {
    date: s.optional(s.string()),
    createdAt: s.optional(s.dateTime()),
    status: s.optional(s.lazy(() => statusAmazonLightsailSnapshotsApiSchema)),
    fromAttachedDisks: s.optional(s.array(s.lazy(() => attachedDiskSchema))),
  },
  { additionalProperties: s.json() },
);
