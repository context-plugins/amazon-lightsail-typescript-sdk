import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DiskMap = {
  /** The original disk path exposed to the instance (for example, /dev/sdh). */
  originalDiskPath?: string;
  /** The new disk name (my-new-disk). */
  newDiskName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const diskMapSchema: Schema<DiskMap> = s.object<DiskMap>(
  {
    originalDiskPath: s.optional(s.string()),
    newDiskName: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
