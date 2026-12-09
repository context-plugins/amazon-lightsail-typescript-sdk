import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DiskInfo = {
  /** The disk name. */
  name?: string;
  /** The disk path. */
  path?: string;
  /** The size of the disk in GB (32). */
  sizeInGb?: number;
  /**
   * A Boolean value indicating whether this disk is a system disk (has an operating system loaded
   * on it).
   */
  isSystemDisk?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const diskInfoSchema: Schema<DiskInfo> = s.object<DiskInfo>(
  {
    name: s.optional(s.string()),
    path: s.optional(s.string()),
    sizeInGb: s.optional(s.int()),
    isSystemDisk: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
