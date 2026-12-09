import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AttachedDisk = {
  /** The path of the disk (/dev/xvdf). */
  path?: string;
  /** The size of the disk in GB. */
  sizeInGb?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const attachedDiskSchema: Schema<AttachedDisk> = s.object<AttachedDisk>(
  {
    path: s.optional(s.string()),
    sizeInGb: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
